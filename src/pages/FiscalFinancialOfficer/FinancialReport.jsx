import FiscialLayout from '../../Layout/FiscialLayout';
import {  
    Text, 
    Table, 
    TableContainer, 
    Tbody, 
    Th, 
    Thead, 
    Tr, 
    Icon, 
    SimpleGrid,
    Select,
    Td,
    Box,
    Card,
    CardBody,
    CardHeader,
    Flex,
    FormControl,
    FormLabel,
    Grid,
    GridItem,
    Heading,
    VStack,
    useColorModeValue
} from '@chakra-ui/react';
import { FiLoader } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFinanceReport } from '../../redux/slices/fiscalSlice';
import EmptyComponent from '../../components/EmptyComponent';
import { useEffect, useState } from 'react';
import { monthList } from '../../utils/formatdate';
import FiscalCard from '../../components/FiscalCard';

import icon from "../../Assets/Icon.svg";
import icon2 from "../../Assets/Icon2.png";
import icon3 from "../../Assets/Icon3.png";

const FinancialReport = () => {

    const dispatch = useDispatch();
    const today = new Date();
    const [month, setMonth] = useState(today.getMonth() + 1);
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const response = useSelector((state) => state.fiscal);

    // Visual theme settings
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.100', 'gray.700');
    const headingColor = useColorModeValue('gray.700', 'white');
    const textColor = useColorModeValue('gray.600', 'gray.400');
    const filterBg = useColorModeValue('gray.50', 'gray.700');
    const gradientStart = useColorModeValue('green.400', 'green.500'); // Purple gradient
    const gradientEnd = useColorModeValue('green.600', 'green.700');   // Purple gradient

    useEffect(() => {
        if(!month || !currentYear ) return;
        dispatch(fetchFinanceReport({month: parseInt(month), year: parseInt(currentYear)}));
    }, [dispatch, month, currentYear])

    const data = response?.finaceReport;

    const newYear = new Date().getFullYear();
    const years = [];
    for (let year = 2020; year <= newYear; year++) {
      years.push(year);
    }

    console.log("data", data);

    return (
    <FiscialLayout>
      <Card bg={cardBg} shadow="lg" borderRadius="lg">
        <CardHeader
          bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
          borderTopRadius="lg"
          py={4}
          px={6}
        >
          <Heading as="h2" size="lg" color="white">
            Financial Reports
          </Heading>
        </CardHeader>
        <CardBody p={6}>
          <Box bg={filterBg} p={6} borderRadius="md" shadow="sm" mb={6}>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6} alignItems="flex-end">
                <GridItem>
                    <FormControl>
                        <FormLabel htmlFor="month-select" color={textColor}>Select Month</FormLabel>
                        <Select 
                            id="month-select"
                            bg={useColorModeValue('white', 'gray.800')}
                            borderColor={borderColor}
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                            _hover={{ borderColor: 'gray.400' }}
                            _focus={{ borderColor: 'purple.500', boxShadow: `0 0 0 1px ${useColorModeValue('purple.500', 'purple.300')}` }}
                        >
                            {monthList?.map((m, index) => (
                              <option key={index} value={index + 1}>{m}</option>
                            ))}
                        </Select>
                    </FormControl>
                </GridItem>
                <GridItem>
                    <FormControl>
                        <FormLabel htmlFor="year-select" color={textColor}>Select Year</FormLabel>
                        <Select 
                            id="year-select"
                            bg={useColorModeValue('white', 'gray.800')}
                            borderColor={borderColor}
                            value={currentYear}
                            onChange={(e) => setCurrentYear(e.target.value)}
                            _hover={{ borderColor: 'gray.400' }}
                            _focus={{ borderColor: 'purple.500', boxShadow: `0 0 0 1px ${useColorModeValue('purple.500', 'purple.300')}` }}
                        >
                            {years.map((y) => (
                            <option key={y} value={y}>
                                {y}
                            </option>
                            ))}
                        </Select>
                    </FormControl>
                </GridItem>
            </Grid>
          </Box>

        <SimpleGrid mt={8} mb={8} gap={6} columns={{base: 1, md: 3}}>
            <FiscalCard 
            data={data?.totalRevenue}
            imageUrl={icon}
            title="Total Revenue"

            />
            <FiscalCard 
            data={data?.netProfitOrLoss}
            imageUrl={icon2}
            title="Net Profit/Loss"
            />
            <FiscalCard 
            data={data?.totalExpenses}
            imageUrl={icon3}
            title="Total Expenses"
            />
        </SimpleGrid>

        {response?.loading ? (
          <Flex justify="center" align="center" h="200px">
            <VStack spacing={4}>
              <Icon as={FiLoader} w={10} h={10} className="animate-spin" color={gradientStart} />
              <Text color={textColor}>Loading report details...</Text>
            </VStack>
          </Flex>
        ) : (!data?.expenseDetails || data?.expenseDetails?.length === 0) ? (
          <EmptyComponent message="No revenue details found for the selected period." />
        ) : (
          <TableContainer borderWidth="1px" borderColor={borderColor} borderRadius="md">
            <Table variant="simple">
              <Thead bg={tableHeadBg}>
                <Tr>
                  <Th color={headingColor}>S/N</Th>
                  <Th color={headingColor}>Category Name</Th>
                  <Th color={headingColor} isNumeric>Amount</Th>
                </Tr>
              </Thead>
              <Tbody>
                {data?.expenseDetails?.map((e, index) => {
                  return (
                    <Tr 
                        key={index} 
                        bg={tableRowBg} 
                        _hover={{ bg: tableRowHoverBg, cursor: 'pointer' }}
                        borderBottomWidth="1px"
                        borderColor={borderColor}
                    >
                      <Td fontSize={"sm"} color={textColor}>{index + 1}</Td>
                      <Td fontSize={"sm"} color={textColor}>{e?.categoryName}</Td>
                      <Td fontSize={"sm"} color={textColor} isNumeric>{e?.amount}</Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </TableContainer>
        )}
        </CardBody>
      </Card>
   </FiscialLayout>
  )
}

export default FinancialReport