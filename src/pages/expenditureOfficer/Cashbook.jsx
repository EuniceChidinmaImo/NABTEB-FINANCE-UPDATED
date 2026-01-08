import { useEffect, useState, useMemo } from 'react'
import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { 
    Box,
    HStack, 
    Stack, 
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
    Flex 
} from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux';
import { FiEye, FiLoader } from 'react-icons/fi';
import EmptyComponent from '../../components/EmptyComponent';
import { fetchExpenditureCashbook } from '../../redux/slices/expenditureSlice';
import { RiDownload2Line } from 'react-icons/ri';
import { expenditureBudgetDownload } from '../../services/expenditureBudgetDownload';
import { parseNumericValue } from '../../utils';
import { useNavigate } from 'react-router';

const ExpenditureCashbook = () => {
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const currentDate = new Date();
    const [endDate, setEndDate] = useState("");
    const [startDate, setStartDate] = useState("");
    const [downloadloading, setDownloadLoading] = useState(false);

    const currentYear = currentDate.getFullYear();
    const res = useSelector((state) => state.expenditure);

    useEffect(() => {
        dispatch(fetchExpenditureCashbook(currentYear));
    },[dispatch, startDate, endDate, currentYear]);

    const data = res?.expenditureCashbook?.returnedObject;

    // Calculate totals for CR and DR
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

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Text color={"green.700"} fontWeight={"semibold"} fontSize={"large"} mb={5}>Expenditure Cashbook</Text>
            <Box 
                p={5} 
                borderRadius="md" 
                boxShadow="sm"
                background="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                borderLeft="4px solid"
                borderColor="green.400"
            >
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
                            onClick={() => {
                               navigate("/cashbook-summary")
                            }} 
                            bg="#98FFC3"
                            color="#0C1F4B"
                            _hover={{ bg: "#7deea9" }}
                            size="md"
                            px={6}
                            isLoading={res?.loading}
                            leftIcon={<Icon as={FiEye} />}
                        >
                            View Summary
                        </Button>
                        
                        <Button 
                            isLoading={downloadloading} 
                            onClick={() => handleDownload()} 
                            variant="outline"
                            borderColor="#98FFC3"
                            color="#0C1F4B"
                            _hover={{ bg: "#f0fdf4" }}
                            size="md"
                            leftIcon={<Icon as={RiDownload2Line} />}
                        >
                            Export CSV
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
                                    <Th py={4} color="gray.700" fontWeight="semibold">Payment Date</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">PV No</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Beneficiary</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Expense/Assets/Liability Head</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">DR</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">CR</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Bal</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Code</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Status</Th>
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
                                                {e.paymentDate} 
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e?.pvNumber || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e?.beneficiary || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e?.expenseHead || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="semibold"
                                                color={e.dr && parseNumericValue(e.dr) > 0 ? "blue.600" : "gray.600"}
                                            >
                                                {e.dr || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="semibold"
                                                color={e.cr && parseNumericValue(e.cr) > 0 ? "green.600" : "gray.600"}
                                            >
                                                {e.cr || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="semibold"
                                                color={parseNumericValue(e.balance) >= 0 ? "blue.600" : "red.500"}
                                            >
                                                {e.balance || "-"}
                                            </Td>
                                            <Td 
                                                py={3} 
                                                fontSize="14px" 
                                                fontWeight="medium"
                                                color="gray.700"
                                            >
                                                {e.expenseCode || "-"}
                                            </Td>
                                            <Td py={3}>
                                                <Box 
                                                    px={3} 
                                                    py={1} 
                                                    borderRadius="full" 
                                                    display="inline-block"
                                                    fontSize="13px"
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
        </Box>
    </ExpenditureLayout>
  )
}

export default ExpenditureCashbook;