import React, { useEffect, useState } from 'react'
import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { Box, Button, HStack, Stack, Text, Table, TableContainer, Tbody, Td, Th, Thead, Tr, Flex, Icon, Select, useToast } from '@chakra-ui/react'
import MenuLayout from '../../Layout/MenuLayout';
import { Menu } from '@headlessui/react';
import { PiPencilSimpleLineLight } from 'react-icons/pi';
import { useNavigate } from 'react-router-dom'; 
import { useDispatch, useSelector } from 'react-redux';
import { fetchPayable } from '../../redux/slices/payableSlice';
import { FiDownload, FiLoader } from 'react-icons/fi';
import EmptyComponent from '../../components/EmptyComponent';
import { monthList } from '../../utils/formatdate';
import { RiDownload2Line } from 'react-icons/ri';
import { generateProcessEndOfMonth } from '../../services/payableService';

const Payable = () => {
    
    const toast = useToast();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const res = useSelector((state) => state.payable);
    const [vouchingType, setVouchingType] = useState(0);

    useEffect(() => {
        dispatch(fetchPayable({year: currentYear, type: vouchingType }));
    },[dispatch, currentYear, vouchingType])

    const data = res?.payable?.returnedObject;

    const generatePayable = async () => {
       const response  = await generateProcessEndOfMonth();
       if(response.isSuccessful){
        toast({
            description: response.returnedObject,
            status: "success",
            duration: 2000,
            position: "top",
        });
       }else{
        toast({
            description: response.Message,
            status: "error",
            duration: 2000,
            position: "top",
        });
       }
    }

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Text color={"green.700"} fontWeight={"semibold"} fontSize={"large"} mb={5}>Payable</Text>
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
                    <Box width={{ base: "100%", md: "300px" }}>
                        <Text 
                            fontSize="sm" 
                            fontWeight="medium" 
                            color="gray.700"
                            mb={2}
                        >
                            Vouching Type <span className="text-red-500">*</span>
                        </Text>
                        <Select 
                            onChange={(e) => setVouchingType(e.target.value)}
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
                            <option value={0}>Contractor</option>
                            <option value={1}>Staff</option>
                        </Select>
                    </Box>
                    
                    <Flex justify="flex-end" align="flex-end" mt={{ base: 4, md: 0 }}>
                        <Button
                            // onClick={generatePayable}
                            bg="#98FFC3"
                            color="#0C1F4B"
                            _hover={{ bg: "#7deea9" }}
                            size="md"
                            px={6}
                            leftIcon={<Icon as={FiDownload} />}
                        >
                            Download CSV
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
                    <TableContainer mt={1} minH={"500px"}>
                        <Table variant='simple'>
                            <Thead bg={"gray.50"}>
                                <Tr>
                                    <Th>S/N</Th>
                                    <Th>Month</Th>
                                    <Th textAlign={"center"}>Expense/Assets/Liability Head</Th>
                                    <Th textAlign={"center"}>Opening Balance</Th>
                                    <Th textAlign={"center"}>DR</Th>
                                    <Th textAlign={"center"}>CR</Th>
                                    <Th textAlign={"center"}>Cumulative Balance</Th>
                                    <Th isNumeric>Action</Th>
                                </Tr>
                            </Thead>
                            <Tbody bg={'white'}>
                                {
                                    data?.map((e, index) => {
                                        const newDate = new Date(e?.createdDate);
                                        const month = newDate.getMonth();
                                        const renderDate = monthList[month];
                                        return(
                                        <Tr key={e.id}>
                                            <Td fontSize={"14px"} color={"gray.600"}>{index + 1}</Td>
                                            <Td fontSize={"14px"} color={"gray.600"}>{renderDate}</Td>
                                            <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>
                                                {e?.payables && e?.payables[0].vouching?.description?.detailedDescription}
                                            </Td>
                                            <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>
                                                {e?.openingBalance?.toLocaleString()}
                                            </Td>
                                            <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>{e?.debit?.toLocaleString()}</Td>
                                            <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>{e?.credit?.toLocaleString()}</Td>
                                            <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>
                                                {e?.comulativeBalance?.toLocaleString()} 
                                            </Td>
                                            <Td isNumeric>
                                                <MenuLayout>
                                                    <Menu.Item>
                                                        <Flex
                                                            onClick={() => {
                                                                navigate(`/payable/${e.id}`, {
                                                                    state : {e}
                                                                })
                                                            }}
                                                        to={`/payable/${e.id}`}
                                                        className='flex items-center gap-2 px-4 py-1.5 cursor-pointer hover:bg-gray-100'
                                                        >
                                                            <Icon as={PiPencilSimpleLineLight} w={4} h={4} color={"gray.500"}/>
                                                            <Text color={"gray.500"} fontSize={"14px"}>View</Text>
                                                        </Flex>
                                                    </Menu.Item>
                                                    {/* <Menu.Item>
                                                        <Flex align={"center"} gap={2} px={4} py={1.5} cursor={"pointer"} _hover={{background: "gray.100"}}>
                                                            <Icon as={CiWarning} w={4} h={4} color={"orange.500"}/>
                                                            <Text color={"gray.500"} fontSize={"14px"}>Deactivate</Text>
                                                        </Flex>
                                                    </Menu.Item> */}
                                                </MenuLayout>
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
    </ExpenditureLayout>
  )
}

export default Payable