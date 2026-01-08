import { useState } from "react";
import CustomModal from "./CustomModal";
import {
  Button,
  FormControl,
  FormLabel,
  HStack,
  Select,
  Text,
  useToast,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";

const FilterByDate = ({
  isOpen,
  onClose,
  userData,
  setFilterResult,
  reqFunc,
}) => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    userId: "",
  };
  const validationSchema = Yup.object({
    userId: Yup.string().required("Required"),
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    const response = await reqFunc(values.userId);
    if (response?.isSuccessful) {
      setFilterResult(response?.returnedObject);
      setLoading(false);
      onClose();
    } else {
      setLoading(false);
      toast({
        title: "Filter process failed.",
        description: response?.message,
        status: "error",
        duration: 2000,
        position: "top",
      });
    }
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
      <Text fontWeight={"bold"} mb={3}>
        FILTER BY USER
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
          values,
        }) => {
          return (
            <Form onSubmit={handleSubmit}>
              <FormControl mb={3} isInvalid={errors.name && touched.name}>
                <FormLabel>Select User</FormLabel>
                <Select
                  value={values.userId}
                  name="userId"
                  h={"50px"}
                  borderRadius={"1px"}
                  outline={"none"}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="--Select--"
                >
                  {userData?.map((user, index) => (
                    <option key={index} value={user?.id}>
                      {`${user?.firstName} ${user?.lastname}`}
                    </option>
                  ))}
                </Select>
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
    </CustomModal>
  );
};
export default FilterByDate;
