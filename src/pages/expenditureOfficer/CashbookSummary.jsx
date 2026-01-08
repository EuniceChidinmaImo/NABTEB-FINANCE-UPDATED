import { useEffect, useState } from 'react'
import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { 
    Box, 
    Button, 
    Flex, 
    Icon, 
    Stack, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Text, 
    Th, 
    Thead, 
    Tr,
    Drawer,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    useDisclosure,
    Divider,
    Badge,
    Select
} from '@chakra-ui/react';
import { fetchCashbookSummary } from '../../redux/slices/cashbookSlice';
import { useDispatch, useSelector } from 'react-redux';
import { FiEye, FiLoader, FiCalendar } from 'react-icons/fi';
import EmptyComponent from '../../components/EmptyComponent';
import { BiRefresh } from 'react-icons/bi';
import { getPayableCashbookSummaryTransactions } from '../../services/payableService';
import { formatCurrency } from '../../utils/formatCurrency';

const CashbookSummary = () => {

    const dispatch = useDispatch();
    const [endDate, setEndDate] = useState("");
    const [startDate, setStartDate] = useState("");
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [selectedExpense, setSelectedExpense] = useState(null);
    const [transactionDetails, setTransactionDetails] = useState(null);
    
    // Get current month and year for default values
    const currentDate = new Date();
    const currentMonthStr = String(currentDate.getMonth() + 1).padStart(2, '0'); // +1 because months are 0-indexed
    const currentYearStr = String(currentDate.getFullYear());
    
    // Set default values to current month and year
    const [selectedMonth, setSelectedMonth] = useState(currentMonthStr);
    const [selectedYear, setSelectedYear] = useState(currentYearStr);
    const [filterType, setFilterType] = useState("dateRange");
    
    const res = useSelector((state) => state.cashbook);
    const data = res?.cashbookSummary?.returnedObject;
    
    // Create arrays for month and year options
    const months = [
        { value: "01", label: "January" },
        { value: "02", label: "February" },
        { value: "03", label: "March" },
        { value: "04", label: "April" },
        { value: "05", label: "May" },
        { value: "06", label: "June" },
        { value: "07", label: "July" },
        { value: "08", label: "August" },
        { value: "09", label: "September" },
        { value: "10", label: "October" },
        { value: "11", label: "November" },
        { value: "12", label: "December" }
    ];
    
    // Generate years (current year and 5 years back)
    const currentYear = new Date().getFullYear();
    const years = Array.from({length: 6}, (_, i) => currentYear - i);
    
    useEffect(() => {
        // If using month/year filter
        if (filterType === "monthYear" && selectedMonth && selectedYear) {
            const daysInMonth = new Date(selectedYear, parseInt(selectedMonth), 0).getDate();
            const calculatedStartDate = `${selectedYear}-${selectedMonth}-01`;
            const calculatedEndDate = `${selectedYear}-${selectedMonth}-${daysInMonth}`;
            
            dispatch(fetchCashbookSummary({
                startDate: calculatedStartDate, 
                endDate: calculatedEndDate
            }));
        } 
        // If using date range filter
        else if (filterType === "dateRange") {
            dispatch(fetchCashbookSummary({
                startDate: startDate, 
                endDate: endDate
            }));
        }
        
        // When component mounts and filterType is monthYear but no API call has been made yet
        if (filterType === "monthYear" && !res?.cashbookSummary && selectedMonth && selectedYear) {
            const daysInMonth = new Date(selectedYear, parseInt(selectedMonth), 0).getDate();
            const calculatedStartDate = `${selectedYear}-${selectedMonth}-01`;
            const calculatedEndDate = `${selectedYear}-${selectedMonth}-${daysInMonth}`;
            
            dispatch(fetchCashbookSummary({
                startDate: calculatedStartDate, 
                endDate: calculatedEndDate
            }));
        }
    }, [dispatch, startDate, endDate, selectedMonth, selectedYear, filterType]);

    const handleViewExpense = async(expense) => {
       try {
            setSelectedExpense(expense)
           const response = await getPayableCashbookSummaryTransactions({expenseCode: expense.expenseCode, month: selectedMonth, year: selectedYear});
           if(response.isSuccessful){
               setTransactionDetails(response.returnedObject);
               onOpen();
           }
       } catch (error) {
        console.error("Error fetching expense details:", error);
        
       }
    };

    const refreshData = () => {
        if (filterType === "monthYear" && selectedMonth && selectedYear) {
            const daysInMonth = new Date(selectedYear, parseInt(selectedMonth), 0).getDate();
            const calculatedStartDate = `${selectedYear}-${selectedMonth}-01`;
            const calculatedEndDate = `${selectedYear}-${selectedMonth}-${daysInMonth}`;
            
            dispatch(fetchCashbookSummary({
                startDate: calculatedStartDate, 
                endDate: calculatedEndDate
            }));
        } else {
            dispatch(fetchCashbookSummary({
                startDate: startDate, 
                endDate: endDate
            }));
        }
    };

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Text color={"green.700"} fontWeight={"semibold"} fontSize={"large"} mb={5}>Expenditure Summary</Text>
            <Box 
                p={5} 
                borderRadius="md" 
                boxShadow="sm"
                background="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                borderLeft="4px solid"
                borderColor="green.400"
            >
                {/* <HStack mb={4} spacing={4}>
                    <Menu>
                        <Tooltip label="Change filter type">
                            <MenuButton 
                                as={Button} 
                                rightIcon={<FiChevronDown />} 
                                leftIcon={<FiFilter />} 
                                variant="outline" 
                                colorScheme="green"
                                size="sm"
                            >
                                {filterType === "dateRange" ? "Date Range" : "Month & Year"}
                            </MenuButton>
                        </Tooltip>
                        <MenuList>
                            <MenuItem onClick={() => handleFilterTypeChange("dateRange")}>
                                Date Range Filter
                            </MenuItem>
                            <MenuItem onClick={() => handleFilterTypeChange("monthYear")}>
                                Month & Year Filter
                            </MenuItem>
                        </MenuList>
                    </Menu>
                </HStack> */}
                
                <Flex 
                    direction={{ base: "column", md: "row" }} 
                    justify="space-between" 
                    wrap="wrap" 
                    gap={4}
                >
                    <Flex direction={{ base: "column", md: "row" }} gap={4} flex="2">
                        <Stack width={{ base: "100%", md: "250px" }}>
                            <Text 
                                fontSize="sm" 
                                fontWeight="medium" 
                                color="gray.700"
                            >
                                Start Date
                            </Text>
                            <Box 
                                position="relative" 
                                borderRadius="md" 
                                overflow="hidden"
                                boxShadow="sm"
                            >
                                <input
                                    type="date"
                                    value={startDate}
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    onChange={(e) => {
                                        setStartDate(e.target.value);
                                    }}
                                />
                            </Box>
                        </Stack>
                        
                        <Stack width={{ base: "100%", md: "250px" }}>
                            <Text 
                                fontSize="sm" 
                                fontWeight="medium" 
                                color="gray.700"
                            >
                                End Date
                            </Text>
                            <Box 
                                position="relative" 
                                borderRadius="md" 
                                overflow="hidden"
                                boxShadow="sm"
                            >
                                <input
                                    type="date"
                                    value={endDate}
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </Box>
                        </Stack>
                    </Flex>
                    
                    <Flex gap={3} alignItems="flex-end" flex="1" justifyContent={{ base: "flex-start", md: "flex-end" }}>
                        <Button 
                            onClick={refreshData} 
                            bg="#98FFC3"
                            color="#0C1F4B"
                            _hover={{ bg: "#7deea9" }}
                            size="md"
                            px={6}
                            isLoading={res?.loading}
                            leftIcon={<Icon as={BiRefresh} />}
                        >
                            Refresh
                        </Button>
                    </Flex>
                </Flex>
            
            </Box>
        </Box>
        <Box mt={5}>
            {
                res?.loading ? 
                <div className="w-full h-[300px] flex flex-col items-center justify-center">
                    <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
                </div>
                : data?.length === 0 ? 
                    <EmptyComponent />
                : (
                    <TableContainer 
                        mt={1} 
                        minH={"500px"}
                        borderRadius="lg"
                        boxShadow="sm"
                        bg="white"
                        overflow="scroll"
                        sx={{
                            '&::-webkit-scrollbar': {
                                display: "none",
                            },
                        }}
                    >
                        <Table variant='simple' colorScheme="green">
                            <Thead>
                                <Tr 
                                    bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                                    boxShadow="0 1px 2px rgba(0,0,0,0.05)"
                                >
                                    <Th py={4} color="gray.700" fontWeight="semibold">Expense Head</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Expense Code</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Total Incured</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Action</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                {
                                    data?.map((e, index) => {
                                        return(
                                        <Tr 
                                            key={e.id}
                                            _hover={{ bg: "gray.50" }}
                                            transition="background 0.2s"
                                            borderBottom="1px solid"
                                            borderColor="gray.100"
                                            bg={index % 2 === 0 ? "white" : "gray.50"}
                                        >
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e.expenseHead || "-"} 
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e?.expenseCode || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {formatCurrency(e?.totalIncurred) || "-"}
                                            </Td>
                                            <Td py={3}>
                                                <Button
                                                    size="sm"
                                                    colorScheme="blue"
                                                    variant="ghost"
                                                    onClick={() => handleViewExpense(e)}
                                                    _hover={{ bg: "blue.50" }}
                                                    leftIcon={<Icon as={FiEye} />}
                                                >
                                                    View
                                                </Button>
                                            </Td>
                                        </Tr>
                                    )})
                                } 
                            </Tbody>
                        </Table>
                    </TableContainer>
                )
            }
        </Box>

        {/* Expense Details Drawer */}
        <Drawer
            isOpen={isOpen}
            placement="right"
            onClose={onClose}
            size="lg"
        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton />
                <DrawerHeader 
                    borderBottomWidth="1px"
                    bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                    color="gray.700"
                >
                    {selectedExpense?.expenseHead || "Expense Details"}
                </DrawerHeader>
                <DrawerBody>
                    <Flex 
                        direction={{ base: "column", md: "row" }} 
                        justify="space-between" 
                        wrap="wrap" 
                        gap={4}
                    >
                        <Flex direction={{ base: "column", md: "row" }} gap={4} flex="2">
                            <Stack width={{ base: "100%"}}>
                                <Text 
                                    fontSize="sm" 
                                    fontWeight="medium" 
                                    color="gray.700"
                                >
                                    Month
                                </Text>
                                <Select
                                    value={selectedMonth}
                                    onChange={(e) => setSelectedMonth(e.target.value)}
                                    bg="white"
                                    borderRadius="md"
                                    boxShadow="sm"
                                    icon={<FiCalendar />}
                                    placeholder="Select month"
                                    defaultValue={currentMonthStr}
                                >
                                    {months.map((month) => (
                                        <option key={month.value} value={month.value}>
                                            {month.label}
                                        </option>
                                    ))}
                                </Select>
                            </Stack>
                            
                            <Stack width={{ base: "100%" }}>
                                <Text 
                                    fontSize="sm" 
                                    fontWeight="medium" 
                                    color="gray.700"
                                >
                                    Year
                                </Text>
                                <Select
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(e.target.value)}
                                    bg="white"
                                    borderRadius="md"
                                    boxShadow="sm"
                                    icon={<FiCalendar />}
                                    placeholder="Select year"
                                    defaultValue={currentYearStr}
                                >
                                    {years.map((year) => (
                                        <option key={year} value={year}>
                                            {year}
                                        </option>
                                    ))}
                                </Select>
                            </Stack>
                        </Flex>
                    </Flex>
                    {selectedExpense && (
                        <Stack spacing={6} py={4}>
                            <Box>
                                <Text fontSize="sm" color="gray.500">Expense Head</Text>
                                <Text fontSize="lg" fontWeight="bold" color="gray.700">
                                    {selectedExpense.expenseHead || "-"}
                                </Text>
                            </Box>
                            
                            <Divider />
                            
                            <Box>
                                <Text fontSize="sm" color="gray.500">Expense Code</Text>
                                <Badge 
                                    colorScheme="blue" 
                                    fontSize="md" 
                                    px={2} 
                                    py={1}
                                >
                                    {selectedExpense.expenseCode || "-"}
                                </Badge>
                            </Box>
                            
                            <Divider />
                            
                            <Box>
                                <Text fontSize="sm" color="gray.500">Total Incurred</Text>
                                <Text 
                                    fontSize="xl" 
                                    fontWeight="bold" 
                                    color={selectedExpense.totalIncurred < 0 ? "red.600" : "green.600"}
                                >
                                    {formatCurrency(selectedExpense.totalIncurred)}
                                </Text>
                            </Box>
                            <Divider />

                            {transactionDetails && transactionDetails.length > 0 ? (
                                <Box>
                                    <Text fontSize="md" fontWeight="bold" color="gray.700" mb={3}>
                                        Related Transactions
                                    </Text>
                                    <TableContainer
                                        overflow="scroll"
                                        sx={{
                                            '&::-webkit-scrollbar': {
                                                display: "none",
                                            },
                                        }}
                                    >
                                        <Table variant="simple" colorScheme="green">
                                            <Thead bg="gray.50">
                                                <Tr>
                                                    <Th>Date</Th>
                                                    <Th>Amount</Th>
                                                    <Th>Particular</Th>
                                                    <Th>Voucher Number</Th>
                                                </Tr>
                                            </Thead>
                                            <Tbody>
                                                {transactionDetails?.map((transaction, index) => (
                                                    <Tr 
                                                    key={index}
                                                    _hover={{ bg: "gray.50" }}
                                                    transition="background 0.2s"
                                                    borderBottom="1px solid"
                                                    borderColor="gray.100"
                                                    bg={index % 2 === 0 ? "white" : "gray.50"}
                                                    >
                                                    <Td
                                                        py={3} 
                                                        fontSize="14px" 
                                                        fontWeight="medium"
                                                        color="gray.700"
                                                    >{transaction.entryDate}</Td>
                                                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{(transaction.payment)}</Td>
                                                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{transaction.particulars}</Td>
                                                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{transaction.voucherNumber}</Td>
                                                </Tr>
                                                ))}
                                            </Tbody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            ) : (
                                <Box 
                                    p={4} 
                                    bg="gray.50" 
                                    borderRadius="md" 
                                    textAlign="center"
                                >
                                    <Text color="gray.500">
                                        No transaction details available for this expense
                                    </Text>
                                </Box>
                            )}
                        </Stack>
                    )}
                </DrawerBody>

                <DrawerFooter borderTopWidth="1px">
                    <Button variant="outline" mr={3} onClick={onClose}>
                        Close
                    </Button>
                    {/* <Button 
                        bg="#98FFC3"
                        color="#0C1F4B"
                        _hover={{ bg: "#7deea9" }}
                    >
                        Export Details
                    </Button> */}
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    </ExpenditureLayout>
  )
}

export default CashbookSummary