import React, { useState } from "react";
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

const SubExpensePopup = ({ isOpen, onClose, exlist, setExlist }) => {

  const [loading, setLoading] = useState(false);

  const initialValues = {
    accountName: "",
    accountNumber: "",
  };
  const validationSchema = Yup.object({
    accountName: Yup.string().required("Required"),
    accountNumber: Yup.string()
      .matches(/^[0-9]{8}$/, "Account number must be exactly 8 digits")
      .min(5, "Must be exactly 8 digits")
      .required("Account number is required"),
  });

  const handleSubmit = async (values) => {
    setExlist([...exlist, values]);
    onClose();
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
          values,
        }) => {
          return (
            <Form onSubmit={handleSubmit}>
              <FormControl mb={3} isInvalid={errors.accountName && touched.accountName}>
                <FormLabel>Sub Heads</FormLabel>
                <Input
        
                  name="accountName"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  value={values.accountName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <p>
                  {errors.accountName}
                </p>
              </FormControl>
              <FormControl mb={3} isInvalid={errors.accountNumber && touched.accountNumber}>
                <FormLabel>Sub Account Code</FormLabel>
                <Input
                  name="accountNumber"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  value={values.accountNumber}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <p>
                  {errors.accountNumber}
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
                  Submit
                </Button>
              </HStack>
            </Form>
          );
        }}
      </Formik>
    </CustomModal>
  );
};

export default SubExpensePopup;
