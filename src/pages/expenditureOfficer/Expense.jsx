import React, { useEffect, useState } from "react";
import ExpenditureLayout from "../../Layout/ExpenditureLayout";
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Text,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { fetchExpenseAmount } from "../../redux/slices/expenseSlice";
import EmptyComponent from "../../components/EmptyComponent";
import AddExpense from "../../Modals/AddExpense";
import { fetchAllExpenditures } from "../../redux/slices/expenditureSlice";
import { convertArray } from "../../utils/SelectFormat";
import { FaSquarePlus } from "react-icons/fa6";

const ExpenseManagment = () => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [id, setid] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();

  const res = useSelector((state) => state.expense);
  const res2 = useSelector((state) => state.expenditure);

  useEffect(() => {
    dispatch(fetchAllExpenditures());
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchExpenseAmount(id));
  }, [dispatch]);

  const expenseData = res?.expense_amount?.returnedObject;
  console.log(expenseData)
  const expenditureData = res2?.expenditures?.returnedObject;
  const expenditureList = convertArray(expenditureData);

  const handleChange = (value) => {
    if(value !== ""){
      setid(value);
    }else{
      setid("");
      dispatch(fetchExpenseAmount(''));
    }
}

  const handleSearch = async () => {
    dispatch(fetchExpenseAmount(id))
}

  return (
    <ExpenditureLayout>
      <Box py={3} px={6} bg={"white"}>
        <Text
          fontSize={"18px"}
          color={"green.700"}
          fontWeight={"semibold"}
          mb={4}
        >
          Expense Amount
        </Text>
        <HStack justify={"space-between"}>
          {/* <Flex align={"center"} className="border p-2 rounded">
            <input
              type="search"
              placeholder="search expense"
              value={id}
              onChange={(e) => handleChange(e.target.value)}
              className="border-0 outline-none placeholder:text-gray-400 bg-transparent"
            />
            <IoSearchOutline className="cursor-pointer" w={4} h={4} onClick={() => handleSearch()}/>
          </Flex> */}
          <Flex gap={4} w="100%">
             <Button
              onClick={onOpen}
              bg={"#98FFC3"}
              className="flex items-center gap-2"
              ml="auto"
            >
              <Text fontSize={"14px"} color={"gray.700"}>
                Assign Expense Amount
              </Text>
              <Icon as={FaSquarePlus} w={5} h={5} />
            </Button>
            {/* <Button className="flex items-center gap-2">
              <Text fontSize={"14px"} color={"gray.700"}>
                Download CSV
              </Text>
              <Icon as={RiDownload2Line} w={5} h={5} />
            </Button> */}
          </Flex>
        </HStack>
      </Box>
      <Box mt={5}>
        {
          res?.loading ? 
            <div className="w-full h-[300px] flex flex-col items-center justify-center">
             <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
            </div>
            : expenseData?.length === 0 ? 
              <EmptyComponent />
            : (
              <TableContainer mt={1}>
                <Table variant="simple">
                  <Thead bg={"gray.50"}>
                    <Tr>
                      <Th>S/N</Th>
                      <Th>Expense Head</Th>
                      <Th>Expense Code</Th>
                      <Th>Account Number</Th>
                      <Th>Amount</Th>
                      {/* <Th isNumeric>Action</Th>  */}
                    </Tr>
                  </Thead>
                  <Tbody bg={"white"}>
                    {expenseData?.map((e, index) => (
                      <Tr key={e.id}>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {index + 1}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.expenditure?.name}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.expenditure?.code}
                        </Td>
                        <Td fontSize={"14px"} color={"green.600"}>
                          {e?.expenditure?.accountNumber}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.amount?.toLocaleString()}
                        </Td>
                        {/* <Td isNumeric>
                          <MenuLayout>
                            <Menu.Item>
                              <Flex
                                onClick={() => initiateEdit(e)}
                                align={"center"}
                                gap={2}
                                px={4}
                                py={1.5}
                                cursor={"pointer"}
                                _hover={{ background: "gray.100" }}
                              >
                                <Icon
                                  as={PiPencilSimpleLineLight}
                                  w={4}
                                  h={4}
                                  color={"gray.500"}
                                />
                                <Text color={"gray.500"} fontSize={"14px"}>
                                  Edit
                                </Text>
                              </Flex>
                            </Menu.Item>
                            <Menu.Item>
                              <Flex
                                onClick={() => initiateDelete(e?.id)}
                                align={"center"}
                                gap={2}
                                px={4}
                                py={1.5}
                                cursor={"pointer"}
                                _hover={{ background: "gray.100" }}
                              >
                                <Icon
                                  as={CiWarning}
                                  w={4}
                                  h={4}
                                  color={"orange.500"}
                                />
                                <Text color={"gray.500"} fontSize={"14px"}>
                                  Delete
                                </Text>
                              </Flex>
                            </Menu.Item>
                          </MenuLayout>
                        </Td> */}
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            )
        }
      </Box>
      <AddExpense 
      isOpen={isOpen} 
      onClose={onClose} 
      expenditures={expenditureList}
      />
      {/* <EditExpense 
      isOpen={isEditOpen} 
      onClose={onEditClose} 
      data={editObj}
      expenditures={expenditureList}
      />
      <AlertModal
        isOpen={isDeactiveOpen}
        onClose={onDeactiveClose}
        heading={"Deactive Expenditure"}
        content={"Are you sure you want to deactivate revenue?"}
        actionFn={HANDLE_DELETE}
      /> */}
    </ExpenditureLayout>
  );
};

export default ExpenseManagment;
