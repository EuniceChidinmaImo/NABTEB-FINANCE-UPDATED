import { useEffect, useRef, useState } from "react";
import CustomModal from "./CustomModal";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Icon,
  Input,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Textarea,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { createVoucher } from "../services/voucherService";
import { 
  convertExpenditureVoucherArray, 
  convertExpenseTypeArray 
} from "../utils/SelectFormat";
import { fetchAllVouchers } from "../redux/slices/voucherSlice";
import Select from "react-select";
import { FaSquarePlus } from "react-icons/fa6";
import SubAccountPopup from "./SubAccountPop";
import { number2text } from "../utils";
import { fetchSubExpenditureById } from "../redux/slices/expenditureSlice";

const CreateVoucher = ({ isOpen, onClose, expenseList, voucherTypes, voucherTypesForStaffs, accountTypes }) => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const [explist, setExplist] = useState([]);
  const [expId, setExpId] = useState("");
  const [expenseHead, setExpenseHead] = useState(expenseList);
  const [subAccount, setSubAccount] = useState([]);
  const { 
    isOpen: isOpenSub, 
    onClose: onCloseSub, 
    onOpen: onOpenSub 
  } = useDisclosure();

  const accountTypeOptions = convertExpenseTypeArray(accountTypes);
  const voucherTypeOptions = convertExpenseTypeArray(voucherTypes);
  const voucherTypeStaffOptions = convertExpenseTypeArray(voucherTypesForStaffs);
  const subAccountOptions = convertExpenditureVoucherArray(expenseHead);

  // const res = useSelector((state) => state.expenditure.SubExpenditure);

  const formikRef = useRef();

  const initialValues = {
    payee: "",
    address: "",
    vouchingUnitNumber: "",
    description: "",
    amountInWords: "",
    type: "",
    accountType: "",
    expenditureId: "",
    charges: {
      withHoldings: false,
      vat: false,
      retentionFee: false,
      stampDuty: false,
      postageStamp: false
    },
    accounts: [
      {
        "accountNumber": "",
        "amount": "",
        "netAmount": "",
      }
    ],
    specificDetailsForStaffType: {
      additionalInfo: "",
      loanOrAdvanceOrClaimType: "",
    },
    contractorDetails: {
      contactDetails: "",
      tinNumber: "",
      otherDetails: "",
      ncoa: ""
    }
  };
  const validationSchema = Yup.object({
    payee: Yup.string().required("Required"),
    address: Yup.string().required("Required"),
    vouchingUnitNumber: Yup.string().required("Required"),
    description: Yup.string().required("Description is Required"),
    amountInWords: Yup.string().required("Amount in words is Required"),
    type: Yup.number().required("Type is required"),
    accountType: Yup.number().required("Account Type is required"),
    charges: Yup.object().shape({
      withHoldings: Yup.boolean(),
      vat: Yup.boolean(),
      retentionFee: Yup.boolean(),
      stampDuty: Yup.boolean(),
      postageStamp: Yup.boolean()
    }).test({
      name: 'at-least-one-charge',
      message: 'At least one charge type must be selected',
      test: (value) => value.withHoldings || value.vat || value.retentionFee || value.stampDuty || value.postageStamp
    }),
    accounts: Yup.array()
    .of(
      Yup.object().shape({
        accountNumber: Yup.string()
          .required('Account number is required')
          .min(2, 'Account number must be at least 2 characters long')
          .max(50, 'Account number cannot be longer than 50 characters'),
        amount: Yup.number()
          .required('Amount is required'),
      })
    )
    .min(1, 'At least one account is required'),
    specificDetailsForStaffType: Yup.object().shape({
      additionalInfo: Yup.string()
        .test({
          name: "addInfo",
          test: (value, ctx) => {
            const type = ctx?.from?.[1]?.value?.type;
            if(type === 1 && !value){
              return ctx.createError({ message: "Additional information is required" });
            }
            return true;
          }
        }),
      loanOrAdvanceOrClaimType: Yup.string()
        .test({
          name: "loanOrAdvance",
          test: (value, ctx) => {
            const type = ctx?.from?.[1]?.value?.type;
            if(type === 1 && !value){
              return ctx.createError({ message: "Loan/Advance/Claim type is required" });
            }
            return true;
          }
        }),
    }),
    contractorDetails: Yup.object().shape({
      contactDetails: Yup.string()
        .test({
        name: "contactDetails",
        test: (value, ctx) => {
          const type = ctx?.from?.[1]?.value?.type;
          if(type === 0 && !value){
            return ctx.createError({ message: "Contact Detail is required" });
          }
          return true;
        }
      }),
      tinNumber: Yup.string()
        .test({
        name: "tinNumber",
        test: (value, ctx) => {
          const type = ctx?.from?.[1]?.value?.type;
          if(type === 0 && !value){
            return ctx.createError({ message: "Tin Number is required" });
          }
          return true;
        }
      }),
      ncoa: Yup.string()
        .test({
        name: "ncoa",
        test: (value, ctx) => {
          const type = ctx?.from?.[1]?.value?.type;
          if(type === 0 && !value){
            return ctx.createError({ message: "Ncoa is required" });
          }
          return true;
        }
      }),
      otherDetails: Yup.string().notRequired()
    }),
    expenditureId: Yup.string().required("Required"),
  });

  useEffect(() => {
    if (explist?.length > 0) {
      explist.map((items, index) => {
        formikRef.current.setFieldValue(`accounts[${index}].accountNumber`, items.accountNumber);
        formikRef.current.setFieldValue(`accounts[${index}].amount`, items.amount);
      })
      const totalAmount = explist?.reduce((sum, item) => sum + item.amount, 0);
      const text2words = number2text(totalAmount);
      formikRef.current.setFieldValue("amountInWords", text2words)
    }
  },[explist]);

  useEffect(() => {
    if(expId !== ""){
      dispatch(fetchSubExpenditureById(expId));
    }
  },[expId]);

  const handleSubmit = async (values) => {
    setIsLoading(true);
    let voucherType = "" 
    if(values.type === 0){
      voucherType = {
        contractorDetails: {
          ...values.contractorDetails
        }
      }
    }else{
      voucherType = {
        specificDetailsForStaffType: {
          ...values.specificDetailsForStaffType
        }
      }
    }
    const modifiedData = {
      accounts: values.accounts,
      address: values.address,
      amountInWords: values.amountInWords,
      description: values.description,
      expenditureId: values.expenditureId,
      payee: values.payee,
      type: values.type,
      accountType: values.accountType,
      vouchingUnitNumber: values.vouchingUnitNumber, 
      preparedBy: `${user?.firstName} ${user.lastname}`,
      ...voucherType
    };
    const res = await createVoucher(modifiedData);
    if (res?.isSuccessful) {
      setIsLoading(false);
      toast({
        description: res?.returnedObject,
        status: "success",
        duration: 2000,
        position: "top",
      });
      dispatch(fetchAllVouchers());
      onClose();
    } else {
      setIsLoading(false);
      toast({
        description: res?.Message,
        status: "error",
        duration: 2000,
        position: "top",
      });
    }
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} size="2xl">
      <Text fontWeight={"bold"} mb={3}>
        Raise New Voucher
      </Text>
      <Formik
        enableReinitialize
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({
          errors,
          touched,
          handleBlur,
          handleChange,
          values,
          setFieldValue,
        }) => {
          // console.log(values);
          return (
            <Form>
              <HStack gap={4}>
                <FormControl
                  mb={3}
                  isInvalid={errors.payee && touched.payee}
                >
                  <FormLabel>Payee Name</FormLabel>
                  <Input
                    name="payee"
                    type="text"
                    placeholder="Enter here"
                    h={"50px"}
                    borderRadius={"1px"}
                    outline={"none"}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </FormControl>
                <FormControl
                mb={3}
                isInvalid={errors.vouchingUnitNumber && touched.vouchingUnitNumber}
                >
                  <FormLabel>Vouching Unit Number</FormLabel>
                  <Input
                    name="vouchingUnitNumber"
                    type="text"
                    placeholder="Enter here"
                    h={"50px"}
                    borderRadius={"1px"}
                    outline={"none"}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </FormControl>
              </HStack>
              <FormControl
                mb={3}
                isInvalid={errors.address && touched.address}
              >
                <FormLabel>Address</FormLabel>
                <Textarea
                  name="address"
                  placeholder="Enter here"
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </FormControl>
              <FormControl
                mb={3}
                isInvalid={errors.description && touched.description}
              >
                <FormLabel>Description</FormLabel>
                <Input
                  name="description"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </FormControl>
              <Flex gap={4}>
                <FormControl
                  mb={3}
                  isInvalid={errors.type && touched.type}
                >
                  <FormLabel>Voucher Type</FormLabel>
                  <Select
                    classNamePrefix="Select"
                    isClearable={true}
                    isSearchable={true}
                    name="type"
                    onBlur={handleBlur}
                    onChange={(newValue) => {
                      setFieldValue("type", newValue.value);
                    }}
                    options={voucherTypeOptions}
                  />
                  <p className="text-sm text-red-600 mt-1">
                    {errors?.type}
                  </p>
                </FormControl>
                <FormControl
                  mb={3}
                  isInvalid={errors.accountType && touched.accountType}
                >
                  <FormLabel>Account Type</FormLabel>
                  <Select
                    classNamePrefix="Select"
                    isClearable={true}
                    isSearchable={true}
                    name="accountType"
                    onBlur={handleBlur}
                    onChange={(newValue) => {
                      setFieldValue("accountType", newValue.value);
                      const filterExpenses = expenseList?.filter((e) => e.accountType === newValue.label);
                      setExpenseHead(filterExpenses);
                    }}
                    options={accountTypeOptions}
                  />
                  <p className="text-sm text-red-600 mt-1">
                    {errors?.accountType}
                  </p>
                </FormControl>
              </Flex>
              <FormControl
                mb={3}
                isInvalid={errors.expenditureId && touched.expenditureId}
              >
                <FormLabel>Expense Head</FormLabel>
                <Select
                  classNamePrefix="Select"
                  isClearable={true}
                  isSearchable={true}
                  name="expenditureId"
                  onBlur={handleBlur}
                  onChange={(newValue) => {
                    setFieldValue("expenditureId", newValue.value);
                    setExpId(newValue.value);
                    setSubAccount(newValue.subAccount);
                  }}
                  options={subAccountOptions}
                />
              </FormControl>
              {
                (values?.type === 0)  &&
                <FormControl mb={3}>
                  <FormLabel mb={3}>Select Charges</FormLabel>
                  <Stack rowGap={4} columnGap={10} spacing direction="row" wrap="wrap">
                    <Checkbox 
                      name="charges.withHoldings"
                      isChecked={values.charges?.withHoldings}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      WithHoldings
                    </Checkbox>
                    <Checkbox 
                      name="charges.vat"
                      isChecked={values.charges?.vat}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      VAT
                    </Checkbox>
                    <Checkbox 
                      name="charges.stampDuty"
                      isChecked={values.charges?.stampDuty}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      Stamp Duty
                    </Checkbox>
                    <Checkbox 
                      name="charges.postageStamp"
                      isChecked={values.charges.postageStamp}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      Postage Stamp
                    </Checkbox>
                    <Checkbox 
                      name="charges.retentionFee"
                      isChecked={values.charges.retentionFee}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      Retention Fee
                    </Checkbox>
                  </Stack>
                </FormControl>
              }
              <Box display="flex" justifyContent="flex-end" p={4}>
                <Button
                  onClick={() => {
                    if(values.type === "") {
                      return toast({
                        description: "Please select voucher type.",
                        status: "error",
                        duration: 2000,
                        position: "bottom",
                      });
                    };
                    onOpenSub()
                  }}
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
              {/* -------------- Table ---------- */}
              <TableContainer mb={5}>
                <Table variant="simple">
                  <Thead bg={"gray.50"}>
                    <Tr>
                      <Th>Account Name</Th>
                      <Th>Account Number</Th>
                      <Th>Amount</Th>
                      <Th>Ischargeable</Th>
                      <Th isNumeric>NetAmount</Th>
                    </Tr>
                  </Thead>
                  <Tbody bg={"white"}>
                    {explist.length > 0 &&
                      explist.map((list, i) => (
                        <Tr key={i}>
                          <Td fontSize={"14px"} textTransform={"uppercase"} color={"gray.600"}>
                            {list.accountName}
                          </Td>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.accountNumber}
                          </Td>
                          <Td fontSize={"14px"} color={"gray.600"}>
                            {list.amount?.toLocaleString()}
                          </Td>
                          <Td fontSize={"14px"} color={list.isChargeAccount ? "yellow.600" : "gray.600"}>
                            {list.isChargeAccount ? "Yes" : "No"}
                          </Td>
                          <Td isNumeric>{list?.netAmount?.toLocaleString()}</Td>
                          {/* <Td isNumeric>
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
                          </Td> */}
                        </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
              <FormControl
                mb={3}
              >
                <FormLabel>Amount in Words</FormLabel>
                <Text 
                p={2} 
                height={"45px"} 
                color={"gray.600"}
                border={"1px solid #cccccc"} 
                borderRadius={"5px"}>
                  {values.amountInWords}
                </Text>
              </FormControl>
              {
                values?.type === 1 ? 
                <Stack>
                  <FormControl 
                    mb={3}
                    isInvalid={errors?.specificDetailsForStaffType?.loanOrAdvanceOrClaimType && touched?.specificDetailsForStaffType?.loanOrAdvanceOrClaimType}
                  >
                    <FormLabel>Voucher Type</FormLabel>
                    <Select
                      classNamePrefix="Select"
                      isClearable={true}
                      isSearchable={true}
                      name="specificDetailsForStaffType.loanOrAdvanceOrClaimType"
                      onBlur={handleBlur}
                      onChange={(newValue) => {
                        setFieldValue("specificDetailsForStaffType.loanOrAdvanceOrClaimType", newValue.value);
                      }}
                      options={voucherTypeStaffOptions}
                    />
                    <p className="text-sm text-red-600">
                      {errors?.specificDetailsForStaffType?.loanOrAdvanceOrClaimType}
                    </p>
                  </FormControl>
                  <FormControl 
                    mb={3}
                    isInvalid={errors?.specificDetailsForStaffType?.additionalInfo && touched?.specificDetailsForStaffType?.additionalInfo}
                  >
                    <FormLabel>Additional Info</FormLabel>
                    <Input 
                    type="text" 
                    name="specificDetailsForStaffType.additionalInfo" 
                    value={values?.specificDetailsForStaffType?.additionalInfo} 
                    onChange={handleChange}
                    onBlur={handleBlur}
                    />
                  </FormControl>
                  <p className="text-sm text-red-600">
                    {errors?.specificDetailsForStaffType?.additionalInfo}
                  </p>
                </Stack>
                : (values?.type === 0) ?
                <Stack>
                  <FormControl 
                    mb={3}
                    isInvalid={errors?.contractorDetails?.contactDetails && touched?.contractorDetails?.contactDetails}
                  >
                    <FormLabel>Contact Details</FormLabel>
                    <Input 
                    type="text"
                    name="contractorDetails.contactDetails" 
                    value={values?.contractorDetails?.contactDetails} 
                    onChange={handleChange}
                    onBlur={handleBlur}
                    />
                    <p className="text-sm text-red-600">
                    {errors?.contractorDetails?.contactDetails}
                    </p>
                  </FormControl>
                  <Flex gap={4}>
                    <FormControl 
                      mb={3}
                      isInvalid={errors?.contractorDetails?.tinNumber && touched?.contractorDetails?.tinNumber}
                    >
                      <FormLabel>Tin Number</FormLabel>
                      <Input 
                      type="text"
                      name="contractorDetails.tinNumber" 
                      value={values?.contractorDetails?.tinNumber} 
                      onChange={handleChange}
                      onBlur={handleBlur}
                      />
                      <p className="text-sm text-red-600">
                      {errors?.contractorDetails?.tinNumber}
                      </p>
                    </FormControl>
                    <FormControl 
                      mb={3}
                      isInvalid={errors?.contractorDetails?.ncoa && touched?.contractorDetails?.ncoa}
                    >
                      <FormLabel>ncoa</FormLabel>
                      <Input 
                      type="text"
                      name="contractorDetails.ncoa" 
                      value={values?.contractorDetails?.ncoa} 
                      onChange={handleChange}
                      onBlur={handleBlur}
                      />
                      <p className="text-sm text-red-600">
                      {errors?.contractorDetails?.ncoa}
                      </p>
                    </FormControl>
                  </Flex>
                  <FormControl 
                    mb={3}
                    isInvalid={errors?.contractorDetails?.otherDetails && touched?.contractorDetails?.otherDetails}
                  >
                    <FormLabel>Other Details</FormLabel>
                    <Input 
                    type="text"
                    name="contractorDetails.otherDetails" 
                    value={values?.contractorDetails?.otherDetails} 
                    onChange={handleChange}
                    onBlur={handleBlur}
                    />
                  </FormControl>
                </Stack>
                : <></>
              }
              <HStack mt={10}>
                <Button
                  type="submit"
                  isLoading={isLoading}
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
      <SubAccountPopup 
      isOpen={isOpenSub}
      onClose={onCloseSub}
      subAccount={subAccount}
      explist={explist}
      setExplist={setExplist}
      formikRef={formikRef}
      />
    </CustomModal>
  );  
};

export default CreateVoucher;
