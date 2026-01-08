import { useEffect, useState } from 'react';
import { 
    Button, 
    HStack,
    Text, 
    Flex,
    Box,
    Card,
    CardBody,
    CardHeader,
    Container,
    Grid,
    GridItem,
    Icon,
    Badge,
    Heading,
    useColorModeValue,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Skeleton,
    VStack,
    Divider,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { FaChevronDown, FaChartPie, FaChartBar, FaCalendarAlt, FaMoneyBillWave } from 'react-icons/fa';
import ExpenditureLayout from '../../Layout/ExpenditureLayout';
import { fetchExpenseCodeChart } from '../../redux/slices/payableSlice';
import { 
    fetchAllExpenditures, 
    fetchBudgetReport, 
    fetchExpenditureTypeSum, 
    fetchVoucherPerHead 
} from '../../redux/slices/expenditureSlice';
import ExpenditureBarChart from '../../components/Graphs/ExpeditureBarChart';
import BudgetAllocationChart from '../../components/Graphs/BudgetAllocationChart';
import AmountExpendedGraph from '../../components/Graphs/AmountExpendedGraph';
import { formatCurrency } from '../../utils/formatCurrency';

const COLORS = ["#A3D21A", "#00FC99", "#4DA54B"];

const ExpenditureDashboard = () => {
    const dispatch = useDispatch();
    const [timeFilter, setTimeFilter] = useState("month");
    
    // Get current date information
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();
    const monthNames = ["January", "February", "March", "April", "May", "June", 
                        "July", "August", "September", "October", "November", "December"];
    
    // Theme colors
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const headerColor = useColorModeValue('gray.700', 'white');
    const gradientStart = useColorModeValue('green.400', 'green.500');
    const gradientEnd = useColorModeValue('green.600', 'green.700');

    const res = useSelector((state) => state.payable);
    const resExpense = useSelector((state) => state.expenditure);
    const isLoading = resExpense?.loading || res?.loading;

    useEffect(() => {
        dispatch(fetchBudgetReport());
        dispatch(fetchVoucherPerHead());
        dispatch(fetchExpenditureTypeSum());
        dispatch(fetchAllExpenditures(0));
        dispatch(fetchExpenseCodeChart({year: currentYear, month: currentMonth}));
    }, [dispatch]);

    // Prepare summary data
    const budgetReportData = resExpense?.budgetReport?.returnedObject || [];
    const totalAllocated = budgetReportData.reduce((sum, item) => sum + (item.amountAllocated || 0), 0);
    const totalExpended = budgetReportData.reduce((sum, item) => sum + (item.expendedAmount || 0), 0);
    const utilizationRate = ((totalExpended / totalAllocated) * 100).toFixed(2) ?? 0;
    // Filter options
    const timeFilterOptions = [
        { label: "This Month", value: "month", icon: FaCalendarAlt },
        { label: "This Quarter", value: "quarter", icon: FaCalendarAlt },
        { label: "This Year", value: "year", icon: FaCalendarAlt },
        { label: "All Time", value: "all", icon: FaCalendarAlt },
    ];

  return (
    <ExpenditureLayout>
      <Container maxW="full" p={0}>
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
              <Heading size="md" color={headerColor}>
                Expenditure Dashboard
              </Heading>
              <Text fontWeight="medium" color="gray.600">
                {monthNames[currentDate.getMonth()]} {currentYear}
              </Text>
            </Flex>
          </CardHeader>
          <CardBody pt={0} px={6} pb={6}>
            <Grid 
              templateColumns={{base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)"}} 
              gap={6}
              mt={2}
            >
              {/* Summary Card 1: Total Budget Allocated */}
              <GridItem>
                <Box 
                  p={4} 
                  borderRadius="md" 
                  borderWidth="1px"
                  borderColor={borderColor}
                  bg={cardBg}
                  transition="transform 0.2s"
                  _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
                >
                  <HStack spacing={4}>
                    <Box 
                      borderRadius="full" 
                      bg="green.500" 
                      p={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Icon as={FaMoneyBillWave} boxSize={5} color="white" />
                    </Box>
                    <VStack alignItems="flex-start" spacing={0}>
                      <Text fontSize="sm" color="gray.500">Total Budget Allocated</Text>
                      <Text fontSize="xl" fontWeight="bold" color="green.600">
                        {isLoading ? <Skeleton height="24px" width="100px" /> : formatCurrency(totalAllocated)}
                      </Text>
                    </VStack>
                  </HStack>
                </Box>
              </GridItem>
              
              {/* Summary Card 2: Total Expended */}
              <GridItem>
                <Box 
                  p={4} 
                  borderRadius="md" 
                  borderWidth="1px"
                  borderColor={borderColor}
                  bg={cardBg}
                  transition="transform 0.2s"
                  _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
                >
                  <HStack spacing={4}>
                    <Box 
                      borderRadius="full" 
                      bg="blue.500" 
                      p={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Icon as={FaChartBar} boxSize={5} color="white" />
                    </Box>
                    <VStack alignItems="flex-start" spacing={0}>
                      <Text fontSize="sm" color="gray.500">Total Expended</Text>
                      <Text fontSize="xl" fontWeight="bold" color="blue.600">
                        {isLoading ? <Skeleton height="24px" width="100px" /> : formatCurrency(totalExpended)}
                      </Text>
                    </VStack>
                  </HStack>
                </Box>
              </GridItem>
              
              {/* Summary Card 3: Utilization Rate */}
              <GridItem>
                <Box 
                  p={4} 
                  borderRadius="md" 
                  borderWidth="1px"
                  borderColor={borderColor}
                  bg={cardBg}
                  transition="transform 0.2s"
                  _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
                >
                  <HStack spacing={4}>
                    <Box 
                      borderRadius="full" 
                      bg="orange.500" 
                      p={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Icon as={FaChartPie} boxSize={5} color="white" />
                    </Box>
                    <VStack alignItems="flex-start" spacing={0}>
                      <Text fontSize="sm" color="gray.500">Utilization Rate</Text>
                      <Text fontSize="xl" fontWeight="bold" color="orange.600">
                        {isLoading ? <Skeleton height="24px" width="50px" /> : `${utilizationRate}%`}
                      </Text>
                    </VStack>
                  </HStack>
                </Box>
              </GridItem>
              
              {/* Summary Card 4: Expense Types */}
              <GridItem>
                <Box 
                  p={4} 
                  borderRadius="md" 
                  borderWidth="1px"
                  borderColor={borderColor}
                  bg={cardBg}
                  transition="transform 0.2s"
                  _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
                >
                  <HStack spacing={4}>
                    <Box 
                      borderRadius="full" 
                      bg="purple.500" 
                      p={2}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Icon as={FaCalendarAlt} boxSize={5} color="white" />
                    </Box>
                    <VStack alignItems="flex-start" spacing={0}>
                      <Text fontSize="sm" color="gray.500">Expense Types</Text>
                      <Text fontSize="xl" fontWeight="bold" color="purple.600">
                        {isLoading ? <Skeleton height="24px" width="50px" /> : budgetReportData.length}
                      </Text>
                    </VStack>
                  </HStack>
                </Box>
              </GridItem>
            </Grid>
          </CardBody>
        </Card>

        {/* Vouchers Per Expense Head Chart */}
        <Card 
          mb={6} 
          boxShadow="sm" 
          borderRadius="lg" 
          bg={cardBg}
          overflow="hidden"
        >
          <CardHeader py={4} px={6} borderBottomWidth="1px" borderColor={borderColor}>
            <Flex justifyContent="space-between" alignItems="center">
              <HStack>
                <Icon as={FaChartBar} color="green.600" />
                <Heading size="md" color={headerColor}>
                  Vouchers Raised Per Expense Head
                </Heading>
              </HStack>
              
              <Menu>
                <MenuButton as={Button} rightIcon={<FaChevronDown />} colorScheme="green" variant="outline" size="sm">
                  {timeFilterOptions.find(option => option.value === timeFilter)?.label || 'This Month'}
                </MenuButton>
                <MenuList>
                  {timeFilterOptions.map(option => (
                    <MenuItem 
                      key={option.value}
                      icon={<Icon as={option.icon} />}
                      onClick={() => setTimeFilter(option.value)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </MenuList>
              </Menu>
            </Flex>
          </CardHeader>
          <CardBody py={6} px={6}>
            {isLoading ? (
              <Skeleton height="300px" />
            ) : (
              <Box height="300px">
                <ExpenditureBarChart data={resExpense?.voucherPerHead?.returnedObject} />
              </Box>
            )}
          </CardBody>
        </Card>
            
        {/* Budget Allocation and Expense Comparison */}
        <Grid templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }} gap={6}>
          {/* Budget Allocation Chart */}
          <GridItem>
            <Card 
              boxShadow="sm" 
              borderRadius="lg" 
              bg={cardBg}
              height="100%"
            >
              <CardHeader py={4} px={6} borderBottomWidth="1px" borderColor={borderColor}>
                <HStack>
                  <Icon as={FaChartPie} color="green.600" />
                  <Heading size="md" color={headerColor}>
                    Budget Allocated
                  </Heading>
                </HStack>
              </CardHeader>
              <CardBody py={6} px={6}>
                {isLoading ? (
                  <Skeleton height="300px" />
                ) : (
                  <Box height="300px">
                    <BudgetAllocationChart 
                    data={resExpense?.expenditureSumType?.returnedObject} 
                    type='totalAmount'
                    />
                  </Box>
                )}
              </CardBody>
            </Card>
          </GridItem>
                
          {/* Amount Allocated vs Expended */}
          <GridItem>
            <Card 
              boxShadow="sm" 
              borderRadius="lg" 
              bg={cardBg}
              height="100%"
            >
              <CardHeader py={4} px={6} borderBottomWidth="1px" borderColor={borderColor}>
                <Heading size="md" color={headerColor}>
                  Allocated vs Expended
                </Heading>
              </CardHeader>
              <CardBody py={6} px={6}>
                {isLoading ? (
                  <Skeleton height="300px" />
                ) : (
                  <>
                    <Flex justify="space-between" align="center" mb={4}>
                      <Text color="green.600" fontWeight="medium">Amount Allocated</Text>
                      <Text color="blue.600" fontWeight="medium">Amount Expended</Text>
                    </Flex>
                    <Box height="200px" mb={4}>
                      <AmountExpendedGraph data={resExpense?.budgetReport?.returnedObject}/>
                    </Box>
                    <Divider my={4} />
                    <VStack spacing={2} align="stretch">
                      {resExpense?.budgetReport?.returnedObject?.map((item, index) => (
                        <Flex key={index} justify="space-between" align="center">
                          <HStack>
                            <Box 
                              w="3" 
                              h="3" 
                              borderRadius="full" 
                              bg={COLORS[index % COLORS.length]} 
                            />
                            <Text fontSize="sm">{item?.expenditureType}</Text>
                          </HStack>
                          <Badge colorScheme={item.expendedAmount > item.amountAllocated ? "red" : "green"}>
                            {Math.round((item.expendedAmount / (item.amountAllocated || 1)) * 100)}%
                          </Badge>
                        </Flex>
                      ))}
                    </VStack>
                  </>
                )}
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </Container>
    </ExpenditureLayout>
  )
}

export default ExpenditureDashboard;