import { useEffect, useMemo, useState } from 'react'
import { 
    Box, 
    Text, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Th, 
    Thead, 
    Tr, 
    Icon, 
    Select, 
    Button, 
    Flex,
    Card,
    CardHeader,
    CardBody,
    Heading,
    FormControl,
    FormLabel,
    Tooltip,
} from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux';
import { FiLoader, FiDownload, FiCalendar } from 'react-icons/fi';
import EmptyComponent from '../../components/EmptyComponent';
import {  monthList } from '../../utils/formatdate';
import { fetchExpenditureCashbook } from '../../redux/slices/expenditureSlice';
import BudgetLayout from '../../Layout/BudgetLayout';
import { expenditureBudgetDownload } from '../../services/expenditureBudgetDownload';
import { parseNumericValue } from '../../utils';

const BGExpenditureCashbook = () => {
    
    const dispatch = useDispatch();
    const currentDate = new Date();
    const [downloadloading, setDownloadLoading] = useState(false);
    const currentYear = currentDate.getFullYear();
    const [selectedMonth, setSelectedMonth] = useState("");
    const res = useSelector((state) => state.expenditure);

    useEffect(() => {
        dispatch(fetchExpenditureCashbook(currentYear));
    },[dispatch])

    const data = res?.expenditureCashbook?.returnedObject;

     const totals = useMemo(() => {
        if (!data || data.length === 0) return { totalDr: 0, totalCr: 0 };
        
        return data.reduce((acc, item) => {
            const dr = parseNumericValue(item.dr);
            const cr = parseNumericValue(item.cr);
            return {
                totalDr: acc.totalDr + dr,
                totalCr: acc.totalCr + cr
            };
        }, { totalDr: 0, totalCr: 0 });
    }, [data]);

    const handleDownload = async () => {
        setDownloadLoading(true);
        const response = await expenditureBudgetDownload('ExpenditureBudgetCashbook');
        const url = window.URL.createObjectURL(new Blob([response])) 
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', "ExpenditureBudgetCashbook.csv")
        document.body.appendChild(link)
        link.click()
        link.remove()
        setDownloadLoading(false);
    }

    const handleMonthChange = (value) => {
        setSelectedMonth(value);
        // Here you can add filter logic based on the selected month
    };
  

  return (
    <BudgetLayout>
        <Card boxShadow="sm" borderRadius="lg" overflow="hidden">
            <CardHeader 
                bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                borderBottom="1px solid"
                borderColor="gray.100"
                p={4}
            >
                <Heading size="md" color="gray.700">Expenditure Cashbook</Heading>
            </CardHeader>
            <CardBody p={5}>
                <Flex 
                    direction={{ base: "column", md: "row" }}
                    justify="space-between" 
                    align={{ base: "stretch", md: "flex-end" }}
                    wrap="wrap"
                    gap={4}
                >
                    <Box w={{ base: "100%", md: "300px" }}>
                        <FormControl>
                            <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                                Month <Text as="span" color="red.500">*</Text>
                            </FormLabel>
                            <Select
                                value={selectedMonth}
                                onChange={(e) => handleMonthChange(e.target.value)}
                                bg="white"
                                borderRadius="md"
                                boxShadow="sm"
                                icon={<FiCalendar />}
                                placeholder="Select month"
                                _hover={{ borderColor: "green.300" }}
                                _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                            >
                                {monthList?.map((month, index) => (
                                    <option key={index} value={month}>
                                        {month}
                                    </option>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                    
                    <Flex gap={3} alignItems="flex-end">
                        <Tooltip label="Download CSV">
                            <Button
                                leftIcon={<Icon as={FiDownload} />}
                                onClick={handleDownload}
                                isLoading={downloadloading}
                                bg="#98FFC3"
                                color="#0C1F4B"
                                _hover={{ bg: "#7deea9" }}
                                size="md"
                            >
                                Download CSV
                            </Button>
                        </Tooltip>
                    </Flex>
                </Flex>
            </CardBody>
        </Card>
        <Box mt={5}>
            {
                res?.loading ? 
                <Box display="flex" justifyContent="center" alignItems="center" height="300px" bg="white" borderRadius="md" boxShadow="sm">
                    <Flex direction="column" align="center">
                        <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" mb={3} />
                        <Text color="gray.500">Loading expenditure data...</Text>
                    </Flex>
                </Box>
                : data?.length === 0 ? 
                <Box bg="white" p={8} borderRadius="lg" boxShadow="sm">
                    <EmptyComponent />
                    <Text mt={4} textAlign="center" color="gray.500">
                        No expenditures found for the selected criteria.
                    </Text>
                </Box>
                : (
                    <TableContainer 
                        mt={1} 
                        minH={"500px"}
                        borderRadius="lg"
                        boxShadow="sm"
                        bg="white"
                        sx={{
                            '&::-webkit-scrollbar': {
                                display: "none",
                            },
                        }}
                    >
                        <Table variant='simple' colorScheme="green">
                            <Thead bg="linear-gradient(to right, #f0fdf4, #CAFFE099)" boxShadow="0 1px 2px rgba(0,0,0,0.05)">
                                <Tr>
                                    <Th py={4} color="gray.700" fontWeight="semibold">S/N</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Expense/Assets/Liability Head</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Voucher No</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Beneficiary</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Cr</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Dr</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Payment Date</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Status</Th>
                                </Tr>
                            </Thead>
                            <Tbody bg={'white'}>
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
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{index + 1}</Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                                                {e?.expenseHead}
                                            </Td>
                                            <Td py={3} fontSize="14px" fontWeight="semibold" color="blue.600" textAlign={"center"}>
                                                {e?.pvNumber}
                                            </Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700" >{e?.beneficiary}</Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{e?.cr}</Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">{e?.dr}</Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                                                {e?.paymentDate} 
                                            </Td>
                                            <Td textAlign="center">
                                                <Box
                                                    display="inline-block"
                                                    px={2}
                                                    py={1}
                                                    borderRadius="full"
                                                    fontSize="xs"
                                                    fontWeight="medium"
                                                    bg={e?.isStamped ? "green.100" : "orange.100"}
                                                    color={e?.isStamped ? "green.700" : "orange.700"}
                                                >
                                                    {e?.isStamped ? "Stamped" : "Not stamped"}
                                                </Box>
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

        {/* Summary Section */}
        {data && data.length > 0 && (
            <Box 
                mt={4} 
                p={4} 
                bg="white" 
                borderRadius="md" 
                boxShadow="sm"
                borderTop="2px solid"
                borderColor="green.500"
            >
                <Text fontWeight="bold" mb={3} color="green.700">Transaction Summary</Text>
                <Flex justifyContent="space-between" alignItems="center">
                    <Box 
                        p={4} 
                        borderRadius="md" 
                        bg="gray.50" 
                        flex="1" 
                        mr={2}
                        borderLeft="4px solid"
                        borderColor="blue.500"
                    >
                        <Text color="gray.500" fontSize="sm">Total Debit (DR)</Text>
                        <Text fontWeight="bold" fontSize="xl" color="blue.600">
                            ₦{totals.totalDr.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </Text>
                    </Box>
                    <Box 
                        p={4} 
                        borderRadius="md" 
                        bg="gray.50" 
                        flex="1" 
                        ml={2}
                        borderLeft="4px solid"
                        borderColor="green.500"
                    >
                        <Text color="gray.500" fontSize="sm">Total Credit (CR)</Text>
                        <Text fontWeight="bold" fontSize="xl" color="green.600">
                            ₦{totals.totalCr.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </Text>
                    </Box>
                </Flex>
            </Box>
        )}
    </BudgetLayout>
  )
}

export default BGExpenditureCashbook;