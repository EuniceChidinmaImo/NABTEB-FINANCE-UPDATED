import { useEffect, useState } from "react";
import DashboardLayout from "../../Layout/DashboardLayout";
import { FiArrowLeftCircle } from "react-icons/fi";
import {
  VStack,
  HStack,
  Box,
  Input,
  Image,
  Select,
  Text,
  Icon,
  Stack,
  Divider,
  useToast,
  Spinner,
} from "@chakra-ui/react";
import image from '../../Assets/Vector.svg'
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchDivisions, fetchSingleDivisions } from "../../redux/slices/divisionSlice";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { editDivision } from "../../services/divisionService";

const EditDivision = () => {

  const { id } = useParams();
  const toast = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const res = useSelector((state) => state.divisions)
  
  useEffect(() => {
    dispatch(fetchSingleDivisions(id));
  },[dispatch, id])
  
  const data = res?.singleDivison?.returnedObject;

  const formik = useFormik({
    initialValues: {
    name: "",
    code: "",
    isActive: "",
    },
    validationSchema: Yup.object({
    name: Yup.string().required("Required"),
    code: Yup.string().required("Required"),
    isActive: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      const formdata = {
        id: data?.id,
        name: values?.name,
        code: values?.code,
        isActive: values?.isActive,
      }
      setLoading(true);
      const response = await editDivision(formdata);
      if(response?.isSuccessful){
        toast({
        title: 'Edited Successful.',
        description: response.message,
        status: 'success',
        duration: 2000,
        position: "top"
        })
        dispatch(fetchDivisions(''));
        setLoading(false);
        formik.resetForm();
      }else{
        setLoading(false);
        toast({
        title: 'Action Failed.',
        description: response.message,
        status: 'error',
        duration: 2000,
        position: "top"
        })
      }
    }
  });

  useEffect(() => {
    formik.setFieldValue("id", data?.id);
    formik.setFieldValue("name", data?.name);
    formik.setFieldValue("code", data?.code);
    formik.setFieldValue("isActive", data?.isActive);
  },[data])

  return (
    <DashboardLayout>
      <form onSubmit={formik.handleSubmit}>
        <div className="p-4 bg-white mb-6">
          <Icon cursor={"pointer"} onClick={() => navigate(-1)} as={FiArrowLeftCircle} color="green" w={6}/>
          <HStack justify={"space-between"} align={"center"} gap={4}>
            <Text className="text-xl text-gray-500 font-semibold mt-[20px]">Manage Role</Text>
            <HStack>
              <button
                type="submit"
                disabled={loading}
                className="bg-green-300  mr-5 p-2 rounded-sm flex items-center text-[#0C1F4B] text-sm"
              >
                {
                  loading && (
                    <Spinner className="w-3 h-3 text-white mr-2"/>
                  )
                }
                Save Changes
              </button>
              <button
                className="bg-white border-solid border border-[#E3E6EB solid] text-[#FF0000] px-5 py-1 rounded-sm flex items-center text-sm"
              >
                Cancel
              </button>
            </HStack>
          </HStack>
        </div>
        <Box
          p={8}
          W="100%"
          overflow=""
          background={"#FFFFFF"}
          h={"600px"}
        >
          <Stack spacing={4}>
            <HStack spacing={24} >
              <VStack justify={"center"} bg={"#F3F3F3"} w="200px" h={"350px"}>
                <Image
                backgroundColor={"#F3F3F3"}
                src={image}
                alt=""
                />
              </VStack>
              <Stack flex={1}>
                <HStack justify={"space-between"} width="100%">
                  <Stack width={"350px"}>
                    <Text>
                      Role Name
                    </Text>
                    <Input name="name" onChange={formik.handleChange} onBlur={formik.handleBlur} defaultValue={data?.name} placeholder="Finance" bg={"#F0F0F0"}/>
                  </Stack>
                </HStack>
                <Divider my={10}/>
                <HStack justifyContent={"space-between"} width="100%">
                  <Stack width={"350px"}>
                    <Text>
                      Role Code
                    </Text>
                    <Input name="code" onChange={formik.handleChange} onBlur={formik.handleBlur} defaultValue={data?.code} placeholder="474995" bg={"#F0F0F0"} />
                  </Stack>
                  <Stack width={"350px"}>
                    <Text>
                      Status
                    </Text>
                    <Select name="isActive" onChange={formik.handleChange} onBlur={formik.handleBlur} defaultValue={data?.isActive} bg={"#F0F0F0"}>
                      <option value="true">Activate</option>
                      <option value="false">Deactivate</option>
                    </Select>
                  </Stack>
                </HStack>
              </Stack>
            </HStack>
          </Stack>
        </Box>
      </form>
    </DashboardLayout>
  );
};
export default EditDivision;
