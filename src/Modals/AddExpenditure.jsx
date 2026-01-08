import { useEffect, useState } from "react";
import CustomModal from "./CustomModal";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  Input,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  createExpenditure,
  editExpenditure,
} from "../services/expenditureService";
import { fetchAllExpenditures } from "../redux/slices/expenditureSlice";
import { fetchAllExpensesType } from "../redux/slices/expenseTypeSlice";
import { FaSquarePlus } from "react-icons/fa6";
import MenuLayout from "../Layout/MenuLayout";
import { MdDelete, MdEditNote } from "react-icons/md";
import { Menu } from "@headlessui/react";
import SubExpenditurePopup from "./SubExpenditurePopup";
import Select from "react-select";
import { convertExpenseTypeArray } from "../utils/SelectFormat";
import EditSubExpenditure from "./EditSubExpenditure";

const AddExpenditure = ({ isOpen, onClose, formData, id, accountTypes }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [explist, setExplist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const { isOpen: isSubOpen, onClose: onSubClose, onOpen } = useDisclosure();
  const {
    isOpen: isSubEditOpen,
    onClose: onSubEditClose,
    onOpen: onSubEditOpen,
  } = useDisclosure();

  const POP_EDIT = (item) => {
    console.log(item);
    setSelectedItem(item);
    onSubEditOpen();
  };
  const initialValues = {
    accountName: formData?.accountName || "",
    accountNumber: formData?.accountNumber || "",
    accountType: formData?.accountType || "",
    type: formData?.type || "",
  };

  const validationSchema = Yup.object({
    accountName: Yup.string().required("Account head is Required"),
    accountNumber: Yup.string()
      .matches(/^[0-9]{8}$/, "Account code must be exactly 8 digits")
      .min(5, "Must be exactly 8 digits")
      .required("Account code is required"),
    accountType: Yup.string().required("Account type is Required"),
    type: Yup.string().required("Expense type is Required"),
  });

  const res = useSelector((state) => state.expenseType);
  useEffect(() => {
    dispatch(fetchAllExpensesType());
  }, [dispatch]);

  useEffect(() => {
    if (Object.keys(formData).length) {
      setExplist(formData.subAccounts);
    }
  }, [formData]);

  const data = res?.expensesType?.returnedObject;
  const typeArray = convertExpenseTypeArray(data);
  const accountArray = convertExpenseTypeArray(accountTypes);

  const handleSubmit = async (values) => {
    setLoading(true);
    let type = 0;
    switch (values.type) {
      case "EXPENSE":
        type = 0;
        break;
      case "Assets":
        type = 1;
        break;
      case "LIABILITY":
        type = 2;
        break;
    }
    const reqPayload = {
      ...values,
      subAccounts: explist,
      type,
    };

    let res = null;
    if (Object.keys(formData).length) {
      res = await editExpenditure({
        id: formData.id,
        ...reqPayload,
      });
    } else {
      res = await createExpenditure(reqPayload);
    }
    if (res?.isSuccessful) {
      setLoading(false);
      toast({
        title: "Created Successfully.",
        description: res?.message,
        status: "success",
        duration: 2000,
        position: "top",
      });
      dispatch(fetchAllExpenditures({ type: id, search: "" }));
      onClose();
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
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
      <Text fontWeight={"bold"} mb={3}>
        ADD CHART OF ACCOUNT
      </Text>
      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
          setFieldValue,
          values,
        }) => {
          return (
            <Form onSubmit={handleSubmit}>
              <FormControl
                mb={3}
                isInvalid={errors.accountName && touched.accountName}
              >
                <FormLabel>Account Head</FormLabel>
                <Input
                  name="accountName"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  defaultValue={formData?.accountName || values.accountName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.accountName && errors.accountName ? (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.accountName}
                  </p>
                ) : null}
              </FormControl>

              <FormControl
                mb={3}
                isInvalid={errors.accountNumber && touched.accountNumber}
              >
                <FormLabel>Account Code</FormLabel>
                <Input
                  name="accountNumber"
                  type="text"
                  defaultValue={formData?.accountNumber || values.accountNumber}
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={(e) => {
                    const { value } = e.target;
                    if (/^\d*$/.test(value)) {
                      handleChange(e);
                    }
                  }}
                  onBlur={handleBlur}
                />
                {touched.accountNumber && errors.accountNumber ? (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.accountNumber}
                  </p>
                ) : null}
              </FormControl>

              <Box display="flex" justifyContent="flex-end" p={4}>
                <Button
                  onClick={onOpen}
                  bg={"#005E39"}
                  _hover={{ bg: "#00754A" }}
                  className="flex items-center gap-2"
                >
                  <Text fontSize={"14px"} color={"#FFFFFF"}>
                    Add Sub Account
                  </Text>
                  <Icon as={FaSquarePlus} w={5} h={5} color={"white"} />
                </Button>
              </Box>

              <TableContainer>
                <Table variant="simple">
                  <Thead bg={"gray.50"}>
                    <Tr>
                      <Th>Sub-Heads</Th>
                      <Th>Sub-Account Code</Th>
                      <Th isNumeric>Action</Th>
                    </Tr>
                  </Thead>
                  <Tbody bg={"white"}>
                    {explist.length > 0 &&
                      explist.map((list, i) => (
                        <Tr>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.accountName}
                          </Td>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.accountNumber}
                          </Td>
                          <Td isNumeric>
                            <MenuLayout>
                              <Menu.Item>
                                <Flex
                                  onClick={() =>
                                    POP_EDIT({ ...list, index: i })
                                  }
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
                                  onClick={() => {
                                    explist.splice(i, 1);
                                    setExplist([...explist]);
                                  }}
                                  color={"red.500"}
                                >
                                  <Icon as={MdDelete} w={4} h={4} />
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

              <FormControl my={3} isInvalid={errors.expense && touched.expense}>
                <FormLabel>Expense Type</FormLabel>
                <Select
                  classNamePrefix="Select"
                  isClearable={true}
                  isSearchable={true}
                  name="expense"
                  onBlur={handleBlur}
                  onChange={(newValue) => {
                    setFieldValue("type", newValue.label);
                  }}
                  defaultValue={{ label: formData?.type, value: 0 }}
                  options={typeArray}
                />
              </FormControl>
              <FormControl my={3} isInvalid={errors.accountType && touched.accountType}>
                <FormLabel>Account Type</FormLabel>
                <Select
                  classNamePrefix="Select"
                  isClearable={true}
                  isSearchable={true}
                  name="accountType"
                  onBlur={handleBlur}
                  onChange={(newValue) => {
                    setFieldValue("accountType", newValue.value);
                  }}
                  defaultValue={{ label: formData?.accountType, value: 0 }}
                  options={accountArray}
                />
              </FormControl>

              <HStack mt={10}>
                <Button
                  type="submit"
                  isLoading={loading}
                  bg={"green.400"}
                  color={"white"}
                  flex={1}
                >
                  Submit
                </Button>
                <Button
                  bg={"transparent"}
                  border={"1px solid red"}
                  color={"red.500"}
                  width={"140px"}
                  onClick={onClose}
                >
                  Cancel
                </Button>
              </HStack>
            </Form>
          );
        }}
      </Formik>
      <SubExpenditurePopup
        isOpen={isSubOpen}
        onClose={onSubClose}
        explist={explist}
        setExplist={setExplist}
      />
      <EditSubExpenditure
        isOpen={isSubEditOpen}
        onClose={onSubEditClose}
        selectedItem={selectedItem}
        setExplist={setExplist}
      />
    </CustomModal>
  );
};
export default AddExpenditure;
