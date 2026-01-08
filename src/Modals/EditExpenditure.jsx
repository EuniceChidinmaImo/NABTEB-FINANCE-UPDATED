import React, { useState } from "react";
import CustomModal from "./CustomModal";
import { Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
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
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { editExpenditure } from "../services/expenditureService";
import { useDispatch } from "react-redux";
import { fetchAllExpenditures } from "../redux/slices/expenditureSlice";
import SubExpenditurePopup from "./SubExpenditurePopup";
import { FaSquarePlus } from "react-icons/fa6";
import MenuLayout from "../Layout/MenuLayout";
import Select from "react-select";
import { convertExpenseTypeArray } from "../utils/SelectFormat";
import EditSubExpenditure from "./EditSubExpenditure";

const EditExpenditure = ({ isOpen, onClose, data }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { isOpen: isSubOpen, onClose: onSubClose, onOpen } = useDisclosure();
  const [explist, setExplist] = useState([]);

  const initialValues = {
    id: "",
    name: "",
    code: "",
    accountNumber: "",
  };
  const validationSchema = Yup.object({
    id: Yup.string().required("Required"),
    name: Yup.string().required("Required"),
    code: Yup.string().required("Required"),
    accountNumber: Yup.string().required("Required"),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      console.log(values);
      setLoading(true);
      const res = await editExpenditure(values);
      if (res?.isSuccessful) {
        setLoading(false);
        toast({
          title: "Updated Successfully.",
          description: res?.message,
          status: "success",
          duration: 2000,
          position: "top",
        });
        dispatch(fetchAllExpenditures());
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
    },
  });

  const typeArray = convertExpenseTypeArray(data);

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
      <Text fontWeight={"bold"} mb={3}>
        ADD EXPENDITURE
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
              <FormControl mb={3} isInvalid={errors.name && touched.name}>
                <FormLabel>Expenditure Name</FormLabel>
                <Input
                  name="name"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.name && errors.name ? (
                  <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                ) : null}
              </FormControl>
              <FormControl mb={3} isInvalid={errors.code && touched.code}>
                <FormLabel>Expenditure Code</FormLabel>
                <Input
                  name="code"
                  type="number"
                  placeholder="Enter here"
                  h={"50px"}
                  value={values.code}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.code && errors.code ? (
                  <p className="text-sm text-red-600 mt-1">{errors.code}</p>
                ) : null}
              </FormControl>
              <FormControl
                mb={3}
                isInvalid={errors.accountNumber && touched.accountNumber}
              >
                <FormLabel>Account Number</FormLabel>
                <Input
                  name="accountNumber"
                  type="text"
                  value={values.accountNumber}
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
                    Add Sub Expenditure
                  </Text>
                  <Icon as={FaSquarePlus} w={5} h={5} color={"white"} />
                </Button>
              </Box>

              <TableContainer>
                <Table variant="simple">
                  <Thead bg={"gray.50"}>
                    <Tr>
                      <Th>Sub-Expenditure Name</Th>
                      <Th>Sub-Expenditure Code</Th>
                      <Th isNumeric>Action</Th>
                    </Tr>
                  </Thead>
                  <Tbody bg={"white"}>
                    {explist.length > 0 &&
                      explist.map((list, i) => (
                        <Tr>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.name}
                          </Td>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.code}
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
                    {/* ))} */}
                  </Tbody>
                </Table>
              </TableContainer>

              <FormControl mb={3} isInvalid={errors.expense && touched.expense}>
                <FormLabel>Select Type</FormLabel>
                <Select
                  classNamePrefix="Select"
                  isClearable={true}
                  isSearchable={true}
                  name="expense"
                  onBlur={handleBlur}
                  onChange={(newValue) => {
                    setFieldValue("expense", newValue.value);
                  }}
                  options={typeArray}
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
    </CustomModal>
  );
};

export default EditExpenditure;
