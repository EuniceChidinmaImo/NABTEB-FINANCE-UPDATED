import { useState } from "react";
import {
  Button,
  Flex,
  FormLabel,
  Input,
  Text,
  FormControl,
  Image,
  Stack,
  useToast,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import ImageComponent from "../../components/Image";
import logo from "../../Assets/logofin.png";
import CopyRight from "../../components/CopyRight";
import { persistAuth } from "../../redux/slices/authSlice";
import { SignIn } from "../../services/authService";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

const Login = () => {
  const toast = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);

  const initialValues = {
    ippis: "",
    password: "",
  };
  const validationSchema = Yup.object({
    ippis: Yup.string().required("Required"),
    password: Yup.string().required("Required"),
  });

  const handleSubmit = async (values) => {
    setIsLoading(true);
    const res = await SignIn(values);
    if (res?.isSuccessful) {
      setIsLoading(false);
      dispatch(persistAuth(res?.returnedObject));
      // if(res?.returnedObject?.isITAdmin){
      //   return navigate("/admin");
      // } else if(res?.returnedObject?.isREVENUE_COLLECTION_OFFICER){
      //   return navigate("/revenue-officer"); 
      // } else if(res?.returnedObject?.isBUDGET_OFFICER){
      //   return navigate("/budget-officer");
      // } else if(res?.returnedObject?.isFISCAL_AND_FINANCIAL_REPORTING){
      //   return navigate("/fiscal-dashboard");
      // } else if(res?.returnedObject?.isEXPENDITURE_OFFICER){
      //   return navigate("/isEXPENDITURE_OFFICER");
      // } else {
      //   return navigate("/success-page");
      // }
      if (res?.returnedObject?.roles.includes("ADM")) {
        return navigate("/dashboard");
      } else if (res?.returnedObject?.roleString.includes("RCO")) {
        return navigate("/revenue-officer");
      } else if (res?.returnedObject?.roleString.includes("EO")) {
        return navigate("/expenditure");
      } else if (res?.returnedObject?.roleString.includes("BO")) {
        return navigate("/budget-officer");
      } else if (res?.returnedObject?.roleString.includes("FFR")) {
        return navigate("/fiscal-dashboard");
      } else {
        return navigate("/success-page");
      }
    } else {
      setIsLoading(false);
      toast({
        title: "Login Failed.",
        description: "Invalid login credential",
        status: "error",
        duration: 2000,
        position: "top",
      });
    }
  };

  return (
    <Flex w="100%" h="100vh">
      <ImageComponent />
      <Flex
        direction={"column"}
        justifyContent={"space-between"}
        alignItems={"center"}
        w={"100%"}
      >
        <Flex w="50%" mt={"80px"} direction={"column"}>
          <Image src={logo} alt=" nabteb logo" objectFit={"cover"} />
          <Flex direction={"column"} width={"full"} marginTop={"50px"}>
            <Stack mb="1.5rem">
              <Text fontWeight={"700"} fontSize={"1.5rem"}>
                Login
              </Text>
              <Text
                fontSize={"15px"}
                color={"#8692A6"}
                fontWeight={"400"}
                p={"2px"}
              >
                Login to access your account
              </Text>
            </Stack>
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ errors, touched, handleBlur, handleChange }) => {
                return (
                  <Form mt={4}>
                    <FormControl
                      isInvalid={errors.ippis && touched.ippis}
                      color="black"
                      mb={3}
                    >
                      <FormLabel>IPPIS Number</FormLabel>
                      <Input
                        name="ippis"
                        type="text"
                        placeholder="Enter IPPIS number"
                        h={"50px"}
                        borderRadius={"1px"}
                        outline={"none"}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                    </FormControl>
                    <FormControl
                      isInvalid={errors.password && touched.password}
                      color="black"
                      mb={4}
                    >
                      <FormLabel>Password</FormLabel>
                      <Flex align={"center"} border={"1px solid #e2e8f0"}>
                        <Input
                          name="password"
                          type={show ? "text" : "password"}
                          placeholder="Enter Password"
                          h={"50px"}
                          flex={1}
                          background={"transparent"}
                          borderRadius={"1px"}
                          outline={"none"}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          border={"none"}
                        />
                        <div
                          onClick={handleClick}
                          className="cursor-pointer mr-3"
                        >
                          {show ? (
                            <IoEyeOutline className="w-6 h-6 text-gray-400" />
                          ) : (
                            <IoEyeOffOutline className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                      </Flex>
                    </FormControl>
                    <Button
                      type="submit"
                      isLoading={isLoading}
                      width={"100%"}
                      bg={"#005E39"}
                      color={"white"}
                      variant={"ghost"}
                      alignItems={"center"}
                      fontSize={"sm"}
                      alignSelf={"start"}
                      p={4}
                      mt={"30px"}
                      h={"50px"}
                      border={"1px"}
                      _hover={{ bg: "green.600" }}
                    >
                      Login
                    </Button>
                  </Form>
                );
              }}
            </Formik>
          </Flex>
          <CopyRight />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Login;
