import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { 
    Box, 
    Button, 
    Text, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Th, 
    Thead, 
    Tr, 
    Icon, 
    Circle, 
    Flex,
    Textarea,
    FormControl,
    FormLabel
} from '@chakra-ui/react'
import { BiArrowBack } from 'react-icons/bi';
import { useLocation, useNavigate } from 'react-router';
import { parseNumericValue } from '../../utils';
import { useMemo, useState } from 'react';

const JournalVoucherView = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const data = location.state;
    const [summary, setSummary] = useState('');

    const totals = useMemo(() => {
        if (!data || data.length === 0) return { totalDr: 0, totalCr: 0 };
        
        return data.reduce((acc, item) => {
            const dr = parseNumericValue(item.debit);
            const cr = parseNumericValue(item.credit);
            return {
                totalDr: acc.totalDr + dr,
                totalCr: acc.totalCr + cr
            };
        }, { totalDr: 0, totalCr: 0 });
    }, [data]);

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Circle 
            onClick={() => navigate(-1)} 
            cursor={"pointer"} 
            bg={"green.200"} 
            mb={2} 
            borderRadius={"50%"} 
            p={2} 
            maxW={"max-content"}>
                <Icon as={BiArrowBack} w={5} h={5}/>
            </Circle>
            <Text fontWeight={"semibold"} fontSize={"large"} color={"green.700"} mb={5}>Journal Voucher</Text>
        </Box>
        <Box mt={5}>
            <TableContainer mt={1}>
                <Table variant='simple'>
                    <Thead bg={"gray.50"}>
                        <Tr>
                            <Th>S/N</Th>
                            <Th>Month</Th>
                            <Th>Expense Head</Th>
                            <Th>Expense Code</Th>
                            <Th>DR</Th>
                            <Th>CR</Th>
                        </Tr>
                    </Thead>
                    <Tbody bg={'white'}>
                        {
                            data?.map((e, index) => (
                                <Tr key={index}>
                                    <Td fontSize={"14px"} color={"gray.600"}>{index + 1}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.date}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.expenseHead}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.expenseCode}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.debit}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.credit}</Td>
                                </Tr>
                            ))
                        } 
                    </Tbody>
                </Table>
            </TableContainer>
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
                    <Text fontWeight="bold" mb={3} color="green.700">Journal Summary</Text>
                    <Flex gap={4} alignItems="center">
                        <Box 
                            p={4} 
                            borderRadius="md" 
                            bg="gray.50" 
                            flex="1" 
                            borderLeft="4px solid"
                            borderColor="green.500"
                        >
                            <Text color="gray.500" fontSize="sm">Total Credit (CR)</Text>
                            <Text fontWeight="bold" fontSize="xl" color="green.600">
                                ₦{totals.totalCr.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </Text>
                        </Box>
                        <Box 
                            p={4} 
                            borderRadius="md" 
                            bg="gray.50" 
                            flex="1" 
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
                            borderLeft="4px solid"
                            borderColor="gray.500"
                        >
                            <Text color="gray.500" fontSize="sm">Total Balance</Text>
                            <Text fontWeight="bold" fontSize="xl" color="green.600">
                                ₦{(totals.totalCr - totals.totalDr).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </Text>
                        </Box>
                    </Flex>
                </Box>
            )}
        </Box>
        <Box mt={5} mb={5}>
            <Box 
                p={4} 
                bg="white" 
                borderRadius="md" 
                boxShadow="sm"
                borderLeft="4px solid"
                borderColor="green.500"
            >
                <FormControl>
                    <FormLabel fontWeight="semibold" color="gray.700">Journal Summary/Notes</FormLabel>
                    <Textarea
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Enter any additional notes or summary for this journal voucher..."
                        size="md"
                        rows={4}
                        bg="white"
                        borderColor="gray.300"
                        _hover={{ borderColor: "green.300" }}
                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                        resize="vertical"
                    />
                </FormControl>
                <Flex justify="flex-end" mt={3}>
                    <Button 
                        colorScheme="green" 
                        size="sm" 
                        onClick={() => console.log('Summary saved:', summary)}
                    >
                        Save Notes
                    </Button>
                </Flex>
            </Box>
        </Box>
    </ExpenditureLayout>
  )
}

export default JournalVoucherView