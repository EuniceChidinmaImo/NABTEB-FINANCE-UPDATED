import { useState } from "react";
import {
  Button,
  Flex,
  Text,
  FormControl,
  Image,
} from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import ImageComponent from "../../components/Image";
import logo from "../../Assets/logofin.png";
import CopyRight from "../../components/CopyRight";

const ChangePasswordScreen = () => {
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
                Check your email
              </Text>

              <Text
                fontSize={"15px"}
                color={"#8692A6"}
                fontWeight={"400"}
                p={"2px"}
              >
                We have sent a password reset link to you
              </Text>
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
              Open Email App
            </Button>

            <Flex justifyContent="center" gap={"100px"}>
              <Text fontSize={"14px"} textAlign={"right"} fontWeight={"400"}>
                <span style={{ color: "#0D204A" }}>
                  Didn't receive an email?
                </span>
              </Text>

              <Text fontSize={"14px"} textAlign={"left"} fontWeight={"400"}>
                <span style={{ color: "#0D204A", cursor: "pointer" }}>
                  Click here to resend
                </span>
              </Text>
            </Flex>

            <Button
              isLoading={isLoading}
              loadingText="Logging in ..."
              color={"#005E39"}
              bgColor={""}
              border={"1px solid #005E39"}
              borderRadius="3px"
              mt={"20px"}
              w={"full"}
              h={"40px"}
              type="submit"
              _hover={{ bgColor: "" }}
            >
              Back to Login
            </Button>

            <Formik
              enableReinitialize
              initialValues={initialValues}
              // validationSchema={signInSchema}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ errors, touched, handleBlur, handleChange }) => (
                <Form mt={4}>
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
                </Form>
              )}
            </Formik>
          </Flex>

          <CopyRight />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default ChangePasswordScreen;
