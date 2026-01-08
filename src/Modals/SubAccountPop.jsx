import React, { useState } from "react";
import Select from "react-select";
import CustomModal from "./CustomModal";
import {
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { convertExpenditureArrayNew } from "../utils/SelectFormat";
import { calculateNetAmount } from "../services/voucherService";

const enumOrder = [
  "withHoldings",
  "vat",
  "retentionFee",
  "stampDuty",
  "postageStamp"
];

const SubAccountPopup = ({ 
  isOpen, onClose, explist, setExplist, subAccount, formikRef 
}) => {


  const [loading, setLoading] = useState(false);
  const [netAmount, setNetAmount] = useState([]);
  const subAccountOptions = convertExpenditureArrayNew(subAccount);
  const initialValues = {
    accountNumber: "",
    accountName: "",
    amount: "",
    isChargeAccount: false,
  };
  const validationSchema = Yup.object({
    accountNumber: Yup.string().required("Account Number is required"),
    accountName: Yup.string().required("Account Name is required"),
    amount: Yup.number().required("Amount is required"),
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    const isContract = formikRef.current.values.type === 0 ? true : false;
    const voucherCharges = formikRef.current.values.charges;
    const selectedDeductions = enumOrder
    .map((key, index) => voucherCharges[key] ? index : null)
    .filter(value => value !== null);
    const payload = [...netAmount, {...values, isContract: isContract, selectedDeductions: selectedDeductions}];
    setNetAmount(payload);
    try {
      const response = await calculateNetAmount(payload);
      if(formikRef.current) {
        response.map((items, index) => {
        formikRef.current.setFieldValue(`accounts[${index}].accountNumber`, items.accountNumber);
        formikRef.current.setFieldValue(`accounts[${index}].amount`, items.amount);
        formikRef.current.setFieldValue(`accounts[${index}].netAmount`, items.netAmount);
        formikRef.current.setFieldValue(`accounts[${index}].isChargeAccount`, items.isChargeAccount);
      })
      }
      setExplist(response);
      setLoading(false);
      onClose();
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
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
                  <FormLabel>Sub Account Code</FormLabel>
                  <Select
                  classNamePrefix="select"
                  isClearable={true}
                  isSearchable={true}
                  name="accountNumber"
                  onBlur={handleBlur}
                  onChange={(newValue) => {
                      setFieldValue("accountNumber", newValue.value);
                      setFieldValue("accountName", newValue.name);
                  }}
                  options={subAccountOptions}
                  />
                </FormControl>
                <FormControl mb={3} isInvalid={errors.amount && touched.amount}>
                    <FormLabel>Amount</FormLabel>
                    <Input
                    name="amount"
                    type="number"
                    placeholder="Enter here"
                    h={"50px"}
                    value={values.amount}
                    borderRadius={"1px"}
                    outline={"none"}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    />
                    <p className="text-red-500 text-sm mt-1">
                    {errors.amount}
                    </p>
                </FormControl>
                <HStack mt={10}>
                <Button
                  type="submit"
                  isLoading={loading}
                  bg={"green.400"}
                  color={"white"}
                  flex={1}
                >
                  Add Account
                </Button>
              </HStack>
            </Form>
          );
        }}
      </Formik>
    </CustomModal>
  );
};

export default SubAccountPopup;
