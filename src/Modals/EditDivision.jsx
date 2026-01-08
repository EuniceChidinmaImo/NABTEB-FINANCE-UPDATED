import { Button, HStack, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, Stack, useToast } from '@chakra-ui/react'
import { useFormik } from 'formik';
import * as Yup from 'yup';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const EditDivision = ({isMainOpen, onMainClose, data}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const formik = useFormik({
        initialValues: {
        name: "",
        code: "",
        },
        validationSchema: Yup.object({
        name: Yup.string().required("Required"),
        code: Yup.string().required("Required"),
        }),
        onSubmit: async (values) => {
        const response = await createDivision(values);
        if(response?.isSuccessful){
            toast({
            title: 'Created Successful.',
            description: response.message,
            status: 'success',
            duration: 2000,
            position: "top"
            })
            dispatch(fetchDivisions());
            formik.resetForm();
            onClose();
        }else{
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

    console.log(data)
  return (
    <Modal isOpen={isMainOpen} onClose={onMainClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Division</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
        <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Division Name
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
                  Division Code Name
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
              <HStack gap={3}>
                <Button type="submit" flex={1} bg={"#98FFC3"} fontSize={"14px"} color={"#0C1F4B"} mt={6}>
                  Submit
                </Button>
                <Button type="button" fontWeight={"normal"} fontSize={"14px"} onClick={onMainClose} w={"120px"} border={"#EF212E"} color={"#EF212E"} mt={6}>
                  Close
                </Button>
              </HStack>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default EditDivision