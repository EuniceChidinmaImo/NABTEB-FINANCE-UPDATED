import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { Box, Button, HStack, Stack, Text, useDisclosure, Table, TableContainer, Tbody, Td, Th, Thead, Tr, Textarea } from '@chakra-ui/react'
import {  useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJournalVoucher } from '../../redux/slices/journalSlice';

const JournalVoucherNarr = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isOpen, onClose, onOpen } = useDisclosure();

    const res = useSelector((state) => state.journal);
    useEffect(() => {
        dispatch(fetchJournalVoucher())
    }, [dispatch])

    const data = res?.journalVoucher?.returnedObject;

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Text fontWeight={"semibold"} fontSize={"large"} color={"green.700"} mb={5}>Journal Voucher</Text>
            <HStack justify={"space-between"} bg={'#CAFFE099'} p={5}>
                <HStack gap={10}>
                <Stack>
                        <label htmlFor="" className='text-gray-600'>
                            Date
                            <span className='text-red-700 text-lg ml-1'>*</span>
                        </label>
                        <input type="date" className='border p-3 bg-white placeholder:text-gray-400 w-[300px] outline-none'/>
                    </Stack>
                  
                    
                    <Stack>
                        <label htmlFor="" className='text-gray-600'>
                            Expense Head
                            <span className='text-red-700 text-lg ml-1'>*</span>
                        </label>
                        <input type="text" className='border p-3 bg-white placeholder:text-gray-500 w-[300px] outline-none'/>
                    </Stack> 
                </HStack>
                <HStack>
                    <Button 
                    onClick={onOpen} 
                    fontSize={"14px"} 
                    mt={10} 
                    color={"white"} 
                    bg={"green.500"} 
                    borderRadius={2} 
                    fontWeight={"semibold"}>
                        Generate Journal Report
                    </Button> 
                </HStack>
            </HStack>
        </Box>
       
        {/* {
          res?.loading ? 
          <div className="w-full h-[300px] flex flex-col items-center justify-center">
           <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
          </div>
          : data?.length === 0 ? 
            <EmptyComponent />
          : ( */}
            <TableContainer mt={1}>
                <Table variant='simple'>
                    <Thead bg={"gray.50"}>
                        <Tr>
                            <Th>S/N</Th>
                            <Th>Date</Th>
                            <Th>Expenditure Head</Th>
                            <Th>Expense Code</Th>
                            <Th>DR</Th>
                            <Th>CR</Th>
                            {/* <Th isNumeric>Action</Th> */}
                        </Tr>
                    </Thead>
                    <Tbody bg={'white'}>
                        {
                            data?.map((e, index) => (
                                <Tr key={e.id}>
                                    <Td fontSize={"14px"} color={"gray.600"}>{index + 1}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.Date}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.ExpenditureHead}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.ExpenseCode}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.DR}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.CR}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                        {/* <Text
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
                                        </Text> */}
                                    </Td>
                                    {/* <Td isNumeric> */}
                                        {/* <MenuLayout>
                                            <Menu.Item>
                                                <Flex
                                                onClick={() => navigate("/journal-voucher/view", {
                                                    state: e?.journalDetails
                                                })}
                                                gap={2}
                                                px={4}
                                                py={1.5}
                                                cursor={"pointer"}
                                                >
                                                    <Icon as={PiPencilSimpleLineLight} w={4} h={4} color={"gray.500"}/>
                                                    <Text color={"gray.500"} fontSize={"14px"}>View</Text>
                                                </Flex>
                                            </Menu.Item>
                                            <Menu.Item>
                                                <Flex align={"center"} gap={2} px={4} py={1.5} cursor={"pointer"} _hover={{background: "gray.100"}}>
                                                    <Icon as={CiWarning} w={4} h={4} color={"orange.500"}/>
                                                    <Text color={"gray.500"} fontSize={"14px"}>Deactive</Text>
                                                </Flex>
                                            </Menu.Item>
                                        </MenuLayout> */}
                                    {/* </Td> */}
                                </Tr>
                            ))
                        } 
                    </Tbody>
                </Table>
            </TableContainer>
            <Stack>
        <Text mt={10} fontSize="lg" fontWeight="bold" color="gray.600">
          Narration
        </Text>
        <Textarea placeholder="Enter here" w="40%"/>
        <Button mt={3} bgColor="green.600" w="20%" color="white"> Save </Button>
        </Stack>
    </ExpenditureLayout>
    
  )
}

export default JournalVoucherNarr