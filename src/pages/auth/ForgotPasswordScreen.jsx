import { useEffect, useState } from "react";
import {
  Button,
  Flex,
  FormLabel,
  Input,
  Text,
  FormControl,
  FormErrorMessage,
  Alert,
  Image,
} from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import ImageComponent from "../../components/Image";
import logo from "../../Assets/logofin.png";
import CopyRight from "../../components/CopyRight";

const ForgotPasswordScreen = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const initialValues = {
    email: "",
  };

  const handleSubmit = async (values) => {};

  return (
    <Flex w="100%" h="100vh">
      <ImageComponent />
      <Flex
        direction={"column"}
        justifyContent={"space-between"}
        alignItems={"center"}
        w={"100%"}
      >
        <Flex w="50%" direction={"column"}>
          <div
            style={{
              width: "100%",
              marginTop: "50px",
            }}
          >
            <Image src={logo} alt=" nabteb logo" />
          </div>
          <Flex
            direction={"column"}
            bg={"white"}
            width={"full"}
            marginTop={"100px"}
          >
            <Flex justify={"space-between"} direction={"column"} mb="1.5rem">
              <Text fontWeight={"700"} fontSize={"1.5rem"}>
                Reset Password
              </Text>
              <Text
                fontSize={"15px"}
                color={"#8692A6"}
                fontWeight={"400"}
                p={"2px"}
              >
                Enter email address below
              </Text>
            </Flex>

            <Formik
              enableReinitialize
              initialValues={initialValues}
              // validationSchema={signInSchema}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ errors, touched, handleBlur, handleChange }) => (
                <Form mt={4}>
                  <FormControl
                    isInvalid={errors.email && touched.email}
                    mb={5}
                    color="black"
                  >
                    <FormLabel>
                      <Text
                        fontWeight={"500"}
                        fontSize={"16px"}
                        color={"#67748E"}
                      >
                        Email Address
                      </Text>
                    </FormLabel>
                    <Input
                      w={"100%"}
                      h={"40px"}
                      placeholder="Enter email address"
                      _placeholder={{
                        color: "#7A7A7A",
                        fontSize: "15px",
                        fontWeight: "300",
                        p: "20px",
                      }}
                      bgColor={""}
                      borderRadius={"3px"}
                      border={"0.88px solid #8691A6"}
                      borderColor={"#8691A6"}
                      mb="1rem"
                      name="email"
                      onBlur={handleBlur}
                      onChange={handleChange}
                    />
                    {touched.email && errors.email && (
                      <FormErrorMessage>{errors.email}</FormErrorMessage>
                    )}
                  </FormControl>

                  <FormControl
                    isInvalid={errors.password && touched.password}
                    // mb={5}
                    color="black"
                  ></FormControl>
                  <Flex justify={"flex-end"}>
                    <Button
                      color={"#EC0000"}
                      variant={"ghost"}
                      alignItems={"center"}
                      fontSize={"sm"}
                      fontWeight={"normal"}
                      alignSelf={"start"}
                      p={0}
                      _hover={{ bg: "transparent" }}
                      onClick={() => navigate("/login")}
                    ></Button>
                  </Flex>

                  <Button
                    isLoading={isLoading}
                    loadingText="Logging in ..."
                    color={"white"}
                    bgColor={"#005E39"}
                    borderRadius="3px"
                    // mt={"4rem"}
                    mb={"1rem"}
                    w={"full"}
                    h={"40px"}
                    type="submit"
                    _hover={{ bgColor: "" }}
                  >
                    Submit
                  </Button>
                </Form>
              )}
            </Formik>
          </Flex>
          <Text
            pt={6}
            pb={10}
            fontSize={"18px"}
            textAlign={"right"}
            fontWeight={"500"}
          >
            <span style={{ color: "#0D204A", cursor: "pointer" }}>
              Back To Login
            </span>
          </Text>
          <CopyRight />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default ForgotPasswordScreen;
