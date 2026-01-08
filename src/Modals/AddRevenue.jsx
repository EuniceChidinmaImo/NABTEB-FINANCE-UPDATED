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
  useToast,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { createRevenueSource } from "../services/revenueService";
import { fetchActiveRevenueSource, fetchRevenueSource } from "../redux/slices/revenueSourceSlice";

const AddRevenue = ({ isOpen, onClose }) => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.auth.user);

  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      createdById: user?.id || "",
      isActive: true,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      code: Yup.string().required("Required"),
      createdById: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await createRevenueSource(values);
      if(res?.isSuccessful){
        toast({
          title: 'Created Successful.',
          description: res.message,
          status: 'success',
          duration: 2000,
          position: "top"
        })
        dispatch(fetchRevenueSource({
          pageNumber: 1,
          pageLimit: 100,
          searchTerms: ""
        }));
        dispatch(fetchActiveRevenueSource());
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
    formik.setFieldValue("createdById", user?.id);
  },[user])
  
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add New Revenue Source</ModalHeader>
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
                  value={formik.values.name}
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
                  value={formik.values.code}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Stack>
              <Button isLoading={loading} type="submit" w={"100%"} bg={"#005E39"} color={"white"} mt={6}>
                Submit
              </Button>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AddRevenue;
