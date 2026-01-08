/* eslint-disable react-hooks/exhaustive-deps */
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Stack,
  Select,
  useToast,
} from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { fetchRevenueSource } from "../redux/slices/revenueSourceSlice";
import { editRevenueSource } from "../services/revenueService";

const EditRevenue = ({isOpen, onClose, data, accounts}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
        id: "",
        name: "",
        code: "",
        isActive: "",
        createdById: "",
        // accountId: "",
        },
        validationSchema: Yup.object({
        id: Yup.string().required("Required"),
        name: Yup.string().required("Required"),
        code: Yup.string().required("Required"),
        isActive: Yup.string().required("Required"),
        createdById: Yup.string().required("Required"),
        // accountId: Yup.string().required("Required"),
        }),
        onSubmit: async (values) => {
        setLoading(true);
        const formData = {
          id: values.id,
          name: values.name,
          code: values.code,
          isActive: values.isActive,
          createdById: values.createdById,
          // accountId: values.accountId
        }
        const res = await editRevenueSource(formData);
        if(res?.isSuccessful){
            toast({
            title: 'Created Successful.',
            description: res.message,
            status: 'success',
            duration: 2000,
            position: "top"
            })
            dispatch(fetchRevenueSource(''));
            formik.resetForm();
            setLoading(false);
            onClose();
        }else{
            setLoading(false)
            toast({
            title: 'Action Failed.',
            description: res.message,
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
        formik.setFieldValue("createdById", data?.createdById);
        // formik.setFieldValue("accountId", data?.accountId);
    },[data])

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Revenue Source</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Revenue Name
                </label>
                <input
                  type="text"
                  name="name"
                  defaultValue={formik.values.name}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Revenue Code
                </label>
                <input
                  type="text"
                  name="code"
                  defaultValue={formik.values.code}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Stack>
              {/* <Stack>
                <label className="text-gray-500 font-semibold">
                  Account Type
                </label>
                <Select 
                  name="accountId"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur} 
                  defaultValue={data?.accountId}
                  placeholder="--select account type--"
                  >
                   {
                    accounts?.map((e, index) => (
                      <option key={index} value={e.id}>{e?.name}</option>
                    ))
                   }
                </Select>
              </Stack> */}
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Status
                </label>
                <Select 
                name="isActive"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur} 
                defaultValue={data?.isActive}
                >
                  <option value={true}>Activate</option>
                  <option value={false}>Deactivate</option>
                </Select>
              </Stack>

              <Button isLoading={loading} type="submit" w={"100%"} bg={"#005E39"} color={"white"} mt={6}>
                Submit
              </Button>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default EditRevenue