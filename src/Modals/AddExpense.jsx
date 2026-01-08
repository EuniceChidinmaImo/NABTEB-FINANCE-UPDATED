import React, { useEffect, useState } from 'react'
import CustomModal from './CustomModal'
import {
  Box, 
  Button, 
  Flex, 
  FormControl, 
  FormLabel, 
  HStack, 
  Icon, 
  Input, 
  Radio, 
  RadioGroup, 
  Stack, 
  Table, 
  TableContainer, 
  Tbody, 
  Td, 
  Text, 
  Th, 
  Thead, 
  Tr, 
  useDisclosure, 
  useToast 
} from '@chakra-ui/react'
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import Select from "react-select";
import { useDispatch, useSelector } from 'react-redux';
import { createExpense } from '../services/expenseService';
import { fetchExpenseAmount } from '../redux/slices/expenseSlice'; 
import { MdDelete, MdEditNote } from 'react-icons/md';
import { FaSquarePlus } from 'react-icons/fa6';
import MenuLayout from '../Layout/MenuLayout';
import { Menu } from '@headlessui/react';
import { convertExpenseTypeArray } from '../utils/SelectFormat';
import { fetchAllExpensesType } from '../redux/slices/expenseTypeSlice';
import SubExpensePopup from './SubExpensePopup';

const AddExpense = ({isOpen, onClose, expenditures}) => {
    const { isOpen: isSubOpen, onClose: onSubClose, onOpen } = useDisclosure();
    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [exlist, setExlist] = useState([]);

    const initialValues = {
      name: "",
      code: "",
      accountNumber: "",
      type: "",
      subAccounts: [
        {
          "name": "",
          "code": "",
        }
      ]
    };
    const validationSchema =  Yup.object({
        name: Yup.string().required("Required"),
        code: Yup.string().required("Required"),
        type: Yup.string().required("Required"),
        accountNumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Account number must be exactly 10 digits")
        .min(5, "Must be exactly 10 digits")
        .required("Account number is required"),
        subAccounts: Yup.array()
        .of(
            Yup.object().shape({
              name: Yup.string()
                  .required('SubAccount name is required')
                  .min(2, 'SubAccount name must be at least 2 characters long')
                  .max(50, 'SubAccount name cannot be longer than 50 characters'),
              code: Yup.string()
                  .required('SubAccount code is required')
                  .matches(/^[A-Z0-9]+$/, 'SubAccount code must be alphanumeric and uppercase'),
            })
        )
        .min(1, 'At least one subAccount is required'),
    })

    const handleSubmit = async (values) => {
        setLoading(true);
        const res = await createExpense(values);
        if (res?.isSuccessful) {
            setLoading(false);
            toast({
                title: 'Created Successfully.',
                description: res?.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchExpenseAmount());
            onClose();
        } else {
            setLoading(false);
            toast({
                title: 'Failed.',
                description: res?.message,
                status: 'error',
                duration: 2000,
                position: "top"
            })
        }
    };

    const res = useSelector((state) => state.expenseType);
    useEffect(() => {
      dispatch(fetchAllExpensesType());
    }, [dispatch]);
  

    const [value, setValue] = useState("1");
    const data = res?.expensesType?.returnedObject;
    const typeArray = convertExpenseTypeArray(data);
    

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontWeight={"bold"} mb={3}>Assign Expense Amount</Text>
        
        <RadioGroup onChange={setValue} value={value}>
      <Stack direction="row" spacing={4}>
        <Radio
          value="1"
          size="lg"
          colorScheme="green"
          borderRadius="full"
          borderColor="grey"
        >
          Expense
        </Radio>
        <Radio
          value="2"
          size="lg"
          colorScheme="green"
          borderRadius="full"
          borderColor="grey"
        >
          Assets
        </Radio>
        <Radio
          value="3"
          size="lg"
          colorScheme="green"
          borderRadius="full"
          borderColor="grey"
        >
          Liability 
        </Radio>
      </Stack>
    </RadioGroup>
        <Formik
            enableReinitialize={true}
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => handleSubmit(values)}
        >
        {({ errors, touched, handleBlur, handleChange, handleSubmit, values, setFieldValue }) => {
            return(
                <Form onSubmit={handleSubmit}>
                  <FormControl mb={3} isInvalid={errors.name && touched.name}>
                    <FormLabel>Expense Name</FormLabel>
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
                 { 
                  (touched.name && errors.name) ? 
                  <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                 : null
              }
                       
              </FormControl>
                <FormControl mb={3} isInvalid={errors.code && touched.code}>
                    <FormLabel>Expense Code</FormLabel>
                    <Input
                      name="code" 
                      type="number" 
                      placeholder="Enter here" 
                      h={"50px"} 
                      borderRadius={"1px"} 
                      outline={"none"}
                      value={values.code}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                      {
                (touched.code && errors.code) ?
                <p className="text-sm text-red-600 mt-1">{errors.code}</p>
                : null
                }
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
                {
                  ( touched.accountNumber && errors.accountNumber) ?
                  <p className="text-sm text-red-600 mt-1">{errors.accountNumber}</p>
                   : null
                }
               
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
                    {exlist.length > 0 &&
                      exlist.map((list, i) => (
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
                                  <Text color={"gray.500"} fontSize={"14px"} >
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
                                    exlist.splice(i, 1);
                                    setExlist([...exlist]);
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
            
              <FormControl
                mb={3}
                isInvalid={errors.type && touched.type}
              >
              <FormLabel>TYPE</FormLabel>
              <Select
              name="type"
              classNamePrefix="Select"
              isClearable={true}
              isSearchable={true}
              onBlur={handleBlur}
              onChange={(newValue) => {
              setFieldValue("type", newValue ? newValue.label : "");
              }}
              value={typeArray.find(option => option.label === values.type) || null}
              options={typeArray}
              />
              </FormControl>
                <HStack mt={10}>
                    <Button 
                    type='submit'
                    isLoading={loading}
                    bg={"green.400"} 
                    color={"white"} 
                    flex={1}>
                      Submit
                    </Button>
                    <Button 
                    bg={"transparent"} 
                    border={"1px solid red"} 
                    color={"red.500"} 
                    width={"140px"} 
                    onClick={onClose}>
                      Cancel
                    </Button>
                </HStack>
              </Form>
            )
        }}
        </Formik>
        <SubExpensePopup
        isOpen={isSubOpen}
        onClose={onSubClose}
        exlist={exlist}
        setExlist={setExlist}
      />
    </CustomModal>
  );
};

export default AddExpense;