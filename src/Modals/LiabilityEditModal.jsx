import React, { useEffect, useState } from 'react'
import CustomModal from './CustomModal'
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button, FormControl, FormLabel, HStack, Input, Text, useToast } from '@chakra-ui/react';
import { editExpenditure } from '../services/expenditureService';
import { useDispatch } from 'react-redux';
import { fetchAllExpenditures } from '../redux/slices/expenditureSlice';

const LiabilityEditModal = ({isOpen, onClose, data}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const initialValues = {
        id: "",
        name: "",
        code: "",
        accountNumber: "",
    };
    const validationSchema =  Yup.object({
        id: Yup.string().required("Required"),
        name: Yup.string().required("Required"),
        code: Yup.string().required("Required"),
        accountNumber: Yup.string().required("Required"),
    })

    const handleSubmit = async (values) => {
        setLoading(true);
        const res = await editExpenditure(values);
        if (res?.isSuccessful) {
            setLoading(false);
            toast({
                title: 'Updated Successfully.',
                description: res?.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchAllExpenditures());
            onClose();
        } else {
            setLoading(false);
            toast({
                title: 'Failed.',
                description: res?.message,
                status: 'error',
                duration: 2000,
                position: "top"
            })
        }
    };

    const formik = useFormik({
        initialValues: initialValues,
        validationSchema: validationSchema,
        enableReinitialize: true,
        onSubmit: handleSubmit
    });

    useEffect(() => {
        if(data){
            formik.setFieldValue("id", data?.id);
            formik.setFieldValue("name", data?.name);
            formik.setFieldValue("code", data?.code);
            formik.setFieldValue("accountNumber", data?.accountNumber);
        }
    },[data]);

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontWeight={"bold"} mb={3}>EDIT LIABILITY</Text>
        <form onSubmit={formik.handleSubmit}>
        <FormControl mb={3} isInvalid={formik.errors.name && formik.touched.name}>
            <FormLabel>Liability Name</FormLabel>
            <Input
                name="name" 
                type="text" 
                placeholder="Enter here" 
                h={"50px"} 
                borderRadius={"1px"} 
                outline={"none"}
                defaultValue={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
            />
        </FormControl>
        <FormControl mb={3} isInvalid={formik.errors.code && formik.touched.code}>
            <FormLabel>Liability Code</FormLabel>
            <Input
                name="code" 
                type="text" 
                placeholder="Enter here" 
                h={"50px"} 
                defaultValue={formik.values.code}
                borderRadius={"1px"} 
                outline={"none"}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
            />
        </FormControl>
        <FormControl mb={3} isInvalid={formik.errors.accountNumber && formik.touched.accountNumber}>
            <FormLabel>Account Number</FormLabel>
            <Input
                name="accountNumber" 
                type="text" 
                defaultValue={formik.values.accountNumber}
                placeholder="Enter here" 
                h={"50px"} 
                borderRadius={"1px"} 
                outline={"none"}
                onChange={formik.handleChange}
                onBlur={formik.formikhandleBlur}
            />
        </FormControl>
        <HStack mt={10}>
            <Button 
            type='submit'
            isLoading={loading}
            bg={"green.400"} 
            color={"white"} 
            flex={1}>
                Submit
            </Button>
            <Button 
            bg={"transparent"} 
            border={"1px solid red"} 
            color={"red.500"} 
            width={"140px"} 
            onClick={onClose}>
                Cancel
            </Button>
        </HStack>
        </form>
    </CustomModal>
  )
}

export default LiabilityEditModal