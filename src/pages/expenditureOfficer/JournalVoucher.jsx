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
    Flex, 
    Select 
} from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJournalVoucher } from '../../redux/slices/journalSlice';
import EmptyComponent from '../../components/EmptyComponent';
import { FiLoader } from 'react-icons/fi';
import { monthList } from '../../utils/formatdate';
import { RiDownload2Line } from 'react-icons/ri';

const JournalVoucher = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const res = useSelector((state) => state.journal);
    useEffect(() => {
        dispatch(fetchJournalVoucher())
    }, [dispatch])

    const data = res?.journalVoucher?.returnedObject;

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Text fontWeight={"semibold"} fontSize={"large"} color={"green.700"} mb={5}>Journal Voucher</Text>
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
                    align="center"
                    wrap="wrap" 
                    gap={4}
                >
                    <Box width={{ base: "100%", md: "250px" }}>
                        <Text 
                            fontSize="sm" 
                            fontWeight="medium" 
                            color="gray.700"
                            mb={2}
                        >
                            Month <span className="text-red-500">*</span>
                        </Text>
                        <Select 
                            bg="white"
                            borderRadius="md"
                            boxShadow="sm"
                            border="none"
                            _focus={{ 
                                boxShadow: "0 0 0 1px #98FFC3",
                                borderColor: "green.300" 
                            }}
                            _hover={{
                                borderColor: "green.300"
                            }}
                            size="md"
                        >
                            {monthList?.map((e, index) => (
                                <option key={index} value={e}>{e}</option>
                            ))}
                        </Select>
                    </Box>
                    
                    <Button 
                        variant="outline"
                        borderColor="#98FFC3"
                        color="#0C1F4B"
                        _hover={{ bg: "#f0fdf4" }}
                        size="md"
                        leftIcon={<Icon as={RiDownload2Line} />}
                        alignSelf={{ base: "flex-start", md: "center" }}
                    >
                        Export CSV
                    </Button>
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
            <TableContainer mt={1}>
                <Table variant='simple'>
                    <Thead bg={"gray.50"}>
                        <Tr>
                            <Th>S/N</Th>
                            <Th>Month</Th>
                            <Th>Prepared by</Th>
                            <Th>View</Th>
                        </Tr>
                    </Thead>
                    <Tbody bg={'white'}>
                        {
                            data?.map((e, index) => (
                                <Tr key={e.id}>
                                    <Td fontSize={"14px"} color={"gray.600"}>{index + 1}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.month}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.preparedBy}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                        <Text
                                            onClick={() => navigate("/journal-voucher/view", {
                                                state: e?.journalDetails
                                            })}
                                            px={6}
                                            py={2}
                                            cursor={"pointer"}
                                            borderRadius={"5px"}
                                            bg={"green.700"}
                                            color={"white"}
                                            maxW={"max-content"}
                                        >
                                            View
                                        </Text>
                                    </Td>
                                </Tr>
                            ))
                        } 
                    </Tbody>
                </Table>
            </TableContainer>
          )
        }
        </Box>
    </ExpenditureLayout>
  )
}

export default JournalVoucher