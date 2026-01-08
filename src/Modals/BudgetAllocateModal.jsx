import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  HStack,
  Button,
  Stack,
  Thead,
  Tr,
  Th,
  Table,
  Tbody,
  Td,
  TableContainer,
  Text,
  FormControl,
  FormLabel,
  Input,
  useToast,
  Icon,
  Flex,
} from "@chakra-ui/react";
import Select from "react-select";
import { FaArrowRight } from "react-icons/fa6";
import { MdDelete, MdEditNote } from "react-icons/md";
import { allocateAmount } from "../services/budgetService";
import { useState } from "react";
import { useDispatch } from "react-redux";
import MenuLayout from "../Layout/MenuLayout";
import { Menu } from "@headlessui/react";
import { fetchBudgetAllocation } from "../redux/slices/budgetAllocationSlice";

const BudgetAllocateModal = ({ isMainOpen, onMainClose, data }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [budgetList, setBudgetList] = useState([]);
  console.log(budgetList);

  const formik = useFormik({
    initialValues: {
      budgetItemId: "",
      amount: "",
      name: "",
    },
    validationSchema: Yup.object({
      budgetItemId: Yup.string().required("Required"),
      amount: Yup.string().required("Required"),
      name: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await allocateAmount(budgetList);
      if (res?.isSuccessful) {
        setLoading(false);
        toast({
          title: "Created Successfully.",
          description: res?.returnedObject,
          status: "success",
          duration: 2000,
          position: "top",
        });
        dispatch(fetchBudgetAllocation());
        onMainClose();
      } else {
        setLoading(false);
        toast({
          title: "Failed.",
          description: res?.message,
          status: "error",
          duration: 2000,
          position: "top",
        });
      }
    },
  });

  return (
    <Modal isOpen={isMainOpen} onClose={onMainClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Allocate Amount</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <FormControl>
                <FormLabel fontWeight={"semibold"}>Budget Item</FormLabel>
                <Select
                  classNamePrefix="select"
                  isClearable={true}
                  isSearchable={true}
                  name="budgetItemId"
                  placeholder="Select"
                  onBlur={formik.handleBlur}
                  onChange={(newValue) => {
                    formik.setFieldValue("budgetItemId", newValue.value);
                    formik.setFieldValue("name", newValue.label);
                  }}
                  options={data}
                />
              </FormControl>
              <FormControl>
                <FormLabel fontWeight={"semibold"}>Total Amount</FormLabel>
                <Input
                  type="text"
                  name="amount"
                  value={formik.values.amount}
                  placeholder="Input Amount"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </FormControl>
              <Stack direction="row" marginLeft={60} spacing={4}>
                <Button
                  onClick={() => {
                    const alreadyExist = budgetList.filter((e) =>
                      e.budgetItemId?.includes(formik.values.budgetItemId)
                    );
                    if (alreadyExist?.length > 0) {
                      return toast({
                        title: "Budget allocation already exist",
                        status: "warning",
                        duration: 2000,
                        position: "bottom-right",
                      });
                    }
                    setBudgetList([...budgetList, formik.values]);
                  }}
                  rightIcon={<FaArrowRight />}
                  colorScheme="teal"
                  variant="outline"
                >
                  Add Item
                </Button>
              </Stack>
              {budgetList.length > 0 && (
                <TableContainer>
                  <Table variant="simple">
                    <Thead bg={"gray.50"}>
                      <Tr>
                        <Th>Budget Item</Th>
                        <Th>Amount</Th>
                        <Th isNumeric>Action</Th>
                      </Tr>
                    </Thead>
                    <Tbody bg={"white"}>
                      {budgetList?.map((e, index) => (
                        <Tr key={index}>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {e.name}
                          </Td>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {e.amount.toLocaleString()}
                          </Td>
                          <Td isNumeric>
                            <MenuLayout>
                              <Menu.Item>
                                <Flex
                                  align={"center"}
                                  gap={2}
                                  px={4}
                                  py={1.5}
                                  cursor={"pointer"}
                                  _hover={{ background: "gray.100" }}
                                >
                                  <Icon
                                    as={MdEditNote}
                                    w={4}
                                    h={4}
                                    color={"orange.500"}
                                  />
                                  <Text color={"gray.500"} fontSize={"14px"}>
                                    Edit
                                  </Text>
                                </Flex>
                              </Menu.Item>
                              <Menu.Item>
                                <Flex
                                  align={"center"}
                                  gap={2}
                                  px={4}
                                  py={1.5}
                                  cursor={"pointer"}
                                  _hover={{ background: "gray.100" }}
                                >
                                  <Icon
                                    as={MdDelete}
                                    w={4}
                                    h={4}
                                    color={"red.500"}
                                  />
                                  <Text color={"gray.500"} fontSize={"14px"}>
                                    Delete
                                  </Text>
                                </Flex>
                              </Menu.Item>
                            </MenuLayout>
                          </Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </TableContainer>
              )}
              <HStack>
                <Button
                  isLoading={loading}
                  isDisabled={loading || budgetList.length === 0}
                  type="submit"
                  w={"70%"}
                  bg={"#98FFC3"}
                  color={"#0C1F4B"}
                  mt={6}
                >
                  Save
                </Button>
                <Button w={"30%"} border={"#EF212E"} color={"#EF212E"} mt={6}>
                  Cancel
                </Button>
              </HStack>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default BudgetAllocateModal;
