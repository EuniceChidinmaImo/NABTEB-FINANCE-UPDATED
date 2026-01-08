import { 
  Box, 
  Button, 
  HStack, 
  Icon, 
  Stack, 
  Text, 
  Card, 
  CardHeader, 
  CardBody, 
  Heading, 
  Flex, 
  Grid, 
  GridItem,
  Badge,
  useColorModeValue,
  Menu,
  MenuButton,
  MenuList,
  MenuItem
} from "@chakra-ui/react";
import RevenueLayout from "../../Layout/RevenueLayout";
import RevenueChart from "../../components/Graphs/RevenueChart";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
} from "@chakra-ui/react";
import { BsThreeDots } from "react-icons/bs";
import RevenueLineChart from "../../components/Graphs/RevenueLineChart";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { 
  fetchRecieptPerRevenueCode, 
  fetchRevenueHeadAndCode, 
  fetchRevenuePerPeriod 
} from "../../redux/slices/dashboard";
import { FiLoader, FiBarChart2, FiFileText } from "react-icons/fi";
import { FaChartLine, FaChevronDown } from "react-icons/fa";
import EmptyComponent from "../../components/EmptyComponent";
import { Link } from "react-router-dom";
import FiscalCard from "../../components/FiscalCard";

const Home = () => {
  const dispatch = useDispatch();
  let today = new Date();
  let startDate = new Date(today.getFullYear(), today.getMonth(), 1);

  // Formatting the dates
  const startDateFormatted = startDate.toISOString().split('T')[0];
  const endDateFormatted = today.toISOString().split('T')[0]; 
  
  // Visual colors
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
  const headingColor = useColorModeValue('gray.700', 'white');
  
  // Gradient colors
  const gradientStart = useColorModeValue('green.400', 'green.500');
  const gradientEnd = useColorModeValue('green.600', 'green.700');

  const res = useSelector((state) => state.dashboard);
  const revenueHeadCode = res?.revenue_head_code?.returnedObject;
  const recieptGenerated = res?.reciept_per_revenue_code?.returnedObject;
  const revenuePerPeriod = res?.revenue_per_period?.returnedObject;
  const isLoading = res?.loading;

  // Period filter options
  const periodFilterOptions = [
    { label: "This Month", value: "month" },
    { label: "This Quarter", value: "quarter" },
    { label: "This Year", value: "year" },
    { label: "All Time", value: "all" },
  ];

  // Calculate summary metrics
  const summaryMetrics = useMemo(() => {
    if (!revenuePerPeriod || revenuePerPeriod.length === 0) {
      return { totalRevenue: 0, averageRevenue: 0, highestCode: { code: 'N/A', amount: 0 } };
    }
    
    const totalRevenue = revenuePerPeriod.reduce((sum, item) => sum + (Number(item.totalAmount) || 0), 0);
    const averageRevenue = totalRevenue / revenuePerPeriod.length;
    const highestCode = revenuePerPeriod.reduce((highest, current) => {
      return (current.totalAmount > highest.amount) 
        ? { code: current.revenueCode, amount: current.totalAmount } 
        : highest;
    }, { code: 'N/A', amount: 0 });
    
    return { totalRevenue, averageRevenue, highestCode };
  }, [revenuePerPeriod]);

  useEffect(() => {
    dispatch(fetchRevenuePerPeriod({startDate: startDateFormatted, endDate: endDateFormatted}));
    dispatch(fetchRevenueHeadAndCode());
    dispatch(fetchRecieptPerRevenueCode());
  },[dispatch]);

  const currentMonth = today.toLocaleString('default', { month: 'long' });
  const currentYear = today.getFullYear();

  return (
    <RevenueLayout>
      {/* Dashboard Header with Summary Cards */}
      <Card 
        mb={6} 
        boxShadow="sm" 
        borderRadius="lg" 
        bg={cardBg}
        borderColor={borderColor}
        overflow="hidden"
      >
        <Box bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`} p={1} />
        <CardHeader py={4} px={6}>
          <Flex justifyContent="space-between" alignItems="center">
            <Heading size="md" color={headingColor}>
              Revenue Dashboard
            </Heading>
            <Text fontWeight="medium" color="gray.600">
              {currentMonth} {currentYear}
            </Text>
          </Flex>
        </CardHeader>
        <CardBody pt={0} px={6} pb={6}>
          <Grid 
            templateColumns={{base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)"}} 
            gap={6}
            mt={2}
          >
            {/* Fiscal Card 1: Total Revenue */}
            <GridItem>
              <FiscalCard 
                title="Total Revenue" 
                data={summaryMetrics.totalRevenue}
                imageUrl="https://img.icons8.com/material-outlined/24/000000/money.png"
                color={{
                  bg: 'white',
                  accent: '#A3D21A',
                  text: '#1A365D',
                  iconBg: 'rgba(163, 210, 26, 0.1)'
                }}
              />
            </GridItem>
            
            {/* Fiscal Card 2: Average Revenue Per Code */}
            <GridItem>
              <FiscalCard 
                title="Average Per Code" 
                data={summaryMetrics.averageRevenue}
                imageUrl="https://img.icons8.com/material-outlined/24/000000/combo-chart.png"
                color={{
                  bg: 'white',
                  accent: '#00FC99',
                  text: '#1A365D',
                  iconBg: 'rgba(0, 252, 153, 0.1)'
                }}
              />
            </GridItem>
            
            {/* Fiscal Card 3: Highest Revenue Code */}
            <GridItem>
              <FiscalCard 
                title="Highest Revenue Code" 
                data={summaryMetrics.highestCode.amount}
                subtitle={`Code: ${summaryMetrics.highestCode.code}`}
                imageUrl="https://img.icons8.com/material-outlined/24/000000/crown.png"
                color={{
                  bg: 'white',
                  accent: '#4DA54B',
                  text: '#1A365D',
                  iconBg: 'rgba(77, 165, 75, 0.1)'
                }}
              />
            </GridItem>
          </Grid>
        </CardBody>
      </Card>
      
      {/* Revenue Chart Card */}
      <Card 
        mb={6} 
        boxShadow="sm" 
        borderRadius="lg" 
        bg={cardBg}
        overflow="hidden"
      >
        <CardHeader 
          bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`} 
          py={4} 
          px={6}
        >
          <Flex justifyContent="space-between" alignItems="center">
            <HStack spacing={3}>
              <Icon as={FiBarChart2} boxSize={5} color="white" />
              <Heading size="md" color="white" fontWeight="semibold">
                Summary of Revenue
              </Heading>
            </HStack>
            
            <Menu>
              <MenuButton as={Button} 
                rightIcon={<FaChevronDown />} 
                bg="white" 
                color="green.600"
                _hover={{ bg: "green.50" }}
                size="sm"
              >
                This Month
              </MenuButton>
              <MenuList>
                {periodFilterOptions.map(option => (
                  <MenuItem key={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </Flex>
        </CardHeader>
        <CardBody py={6} px={6}>
          {isLoading ? (
            <Flex justify="center" align="center" minH="300px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading revenue data...</Text>
            </Flex>
          ) : revenuePerPeriod?.length === 0 ? (
            <EmptyComponent />
          ) : (
            <Box>
              <Text fontSize="md" fontWeight="medium" color="green.700" mb={4}>
                Revenue (₦)
              </Text>
              <Box h="300px">
                <RevenueChart data={revenuePerPeriod} xLabel="revenueCode" />
              </Box>
              <Text fontSize="sm" textAlign="center" color="gray.600" mt={4}>
                Revenue Code
              </Text>
            </Box>
          )}
        </CardBody>
      </Card>
      
      {/* Revenue Head And Codes Table Card */}
      <Card 
        mb={6} 
        boxShadow="sm" 
        borderRadius="lg" 
        bg={cardBg}
        overflow="hidden"
      >
        <CardHeader py={4} px={6} borderBottomWidth="1px" borderColor={borderColor}>
          <Flex justifyContent="space-between" alignItems="center">
            <HStack spacing={3}>
              <Icon as={FiFileText} color="green.500" />
              <Heading size="sm" color={headingColor}>
                Revenue Head And Their Codes
              </Heading>
            </HStack>
            
            <Link
              to={'/revenue-source-management'}
              className="text-sm text-green-700 hover:underline"
            >
              <Button 
                variant="ghost" 
                size="sm" 
                colorScheme="green"
              >
                See more
              </Button>
            </Link>
          </Flex>
        </CardHeader>
        <CardBody p={0}>
          {isLoading ? (
            <Flex justify="center" align="center" minH="300px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading revenue heads...</Text>
            </Flex>
          ) : revenueHeadCode?.length === 0 ? (
            <EmptyComponent />
          ) : (
            <Box overflow="auto" m={4}>
              <TableContainer>
                <Table variant="simple">
                  <Thead bg={tableHeadBg}>
                    <Tr>
                      <Th fontSize="sm" color="gray.600">S/N</Th>
                      <Th fontSize="sm" color="gray.600">Revenue Head</Th>
                      <Th fontSize="sm" color="gray.600">Code</Th>
                      <Th fontSize="sm" color="gray.600">Status</Th>
                      <Th isNumeric fontSize="sm" color="gray.600">Action</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {revenueHeadCode?.slice(0, 5)?.map((e, index) => (
                      <Tr 
                        key={index}
                        bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                        _hover={{ bg: tableRowHoverBg }}
                        transition="background-color 0.2s"
                      >
                        <Td fontSize="sm">{index + 1}</Td>
                        <Td fontSize="sm" fontWeight="medium">{e?.revenueHead}</Td>
                        <Td fontSize="sm">
                          <Badge colorScheme="purple" variant="outline">
                            {e?.code}
                          </Badge>
                        </Td>
                        <Td>
                          <Badge colorScheme="green">
                            Active
                          </Badge>
                        </Td>
                        <Td isNumeric>
                          <Button
                            variant="ghost"
                            size="sm"
                            colorScheme="gray"
                            borderRadius="full"
                          >
                            <Icon as={BsThreeDots} w={5} h={5} />
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </CardBody>
      </Card>
      
      {/* Receipts Generated Chart Card */}
      <Card 
        mb={6} 
        boxShadow="sm" 
        borderRadius="lg" 
        bg={cardBg}
        overflow="hidden"
      >
        <CardHeader 
          bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`} 
          py={4} 
          px={6}
        >
          <Flex justifyContent="space-between" alignItems="center">
            <HStack spacing={3}>
              <Icon as={FaChartLine} boxSize={5} color="white" />
              <Heading size="md" color="white" fontWeight="semibold">
                Receipts Generated Per Revenue Code
              </Heading>
            </HStack>
            
            <Menu>
              <MenuButton as={Button} 
                rightIcon={<FaChevronDown />} 
                bg="white" 
                color="green.600"
                _hover={{ bg: "green.50" }}
                size="sm"
              >
                This Month
              </MenuButton>
              <MenuList>
                {periodFilterOptions.map(option => (
                  <MenuItem key={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </Flex>
        </CardHeader>
        <CardBody py={6} px={6}>
          {isLoading ? (
            <Flex justify="center" align="center" minH="300px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading receipt data...</Text>
            </Flex>
          ) : recieptGenerated?.length === 0 ? (
            <EmptyComponent />
          ) : (
            <Box>
              <Text fontSize="md" fontWeight="medium" color="green.700" mb={4}>
                Receipts Generated
              </Text>
              <Box h="300px">
                <RevenueLineChart data={recieptGenerated} />
              </Box>
              <Text fontSize="sm" textAlign="center" color="gray.600" mt={4}>
                Revenue Code
              </Text>
            </Box>
          )}
        </CardBody>
      </Card>
    </RevenueLayout>
  );
};

export default Home;
