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

const EditSubExpenditure = ({ isOpen, onClose, selectedItem, setExplist }) => {
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object({
    accountName: Yup.string().required("Required"),
    accountNumber: Yup.string()
      .matches(/^[0-9]{8}$/, "code must be exactly 8 digits")
      .min(5, "Must be exactly 8 digits")
      .required("code is required"),
  });

  const initialValues = {
    accountName: selectedItem.accountName,
    accountNumber: selectedItem.accountNumber,
  };

  const handleSubmit = async (values) => {
    setExplist((prev) =>
      prev.map((item, i) => (i === selectedItem.index ? values : item))
    );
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
              <FormControl
                mb={3}
                isInvalid={errors.accountName && touched.accountName}
              >
                <FormLabel> Edit Sub Heads</FormLabel>
                <Input
                  name="accountName"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  value={values.accountName}
                  //   defaultValue={selectedItem.accountName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <p className="text-red-500 text-sm mt-1">
                  {errors.accountName}
                </p>
              </FormControl>
              <FormControl
                mb={3}
                isInvalid={errors.accountNumber && touched.accountNumber}
              >
                <FormLabel> Edit Sub Account Code</FormLabel>
                <Input
                  name="accountNumber"
                  type="text"
                  placeholder="Enter here"
                  h={"50px"}
                  value={values.accountNumber}
                  //   defaultValue={selectedItem.accountNumber}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <p className="text-red-500 text-sm mt-1">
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

export default EditSubExpenditure;
