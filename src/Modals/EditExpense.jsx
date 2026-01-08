import { useFormik } from 'formik';
import * as Yup from 'yup';
import Select from "react-select";
import { Button, FormControl, FormLabel, HStack, Input, Text, useToast } from '@chakra-ui/react';
import CustomModal from './CustomModal'
import { useDispatch } from 'react-redux';
import { editExpense } from '../services/expenseService';
import { fetchExpenseAmount } from '../redux/slices/expenseSlice';
import { useEffect, useState } from 'react';

const EditExpense = ({isOpen, onClose, data, expenditures}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const initialValues = {
        id: "",
        amount: "",
        expenditureId: "",
    };
    const validationSchema =  Yup.object({
        id: Yup.string().required("Required"),
        amount: Yup.string().required("Required"),
        expenditureId: Yup.string().required("Required"),
    })

    const handleSubmit = async (values) => {
        setLoading(true);
        const res = await editExpense(values);
        if (res?.isSuccessful) {
            setLoading(false);
            toast({
                title: 'Updated Successfully.',
                description: res?.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchExpenseAmount());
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
            formik.setFieldValue("amount", data?.amount);
            formik.setFieldValue("expenditureId", data?.expenditureId);
        }
    },[data]);

    const defaultExpense = expenditures?.filter((e) => e.value === data?.expenditureId)

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontWeight={"bold"} mb={3}>EDIT EXPENSE</Text>
        <form onSubmit={formik.handleSubmit}>
            <FormControl mb={3} isInvalid={formik.errors.amount && formik.touched.amount}>
                <FormLabel>Amount</FormLabel>
                <Input
                    name="amount" 
                    type="number" 
                    placeholder="Enter here" 
                    h={"50px"} 
                    borderRadius={"1px"} 
                    outline={"none"}
                    defaultValue={formik.values.amount}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.expenditureId && formik.touched.expenditureId}>
                <FormLabel>Expenditure</FormLabel>
                <Select 
                classNamePrefix="select"
                isClearable={true}
                isSearchable={true}
                name="expenditureId"
                defaultValue={defaultExpense}
                // value={values.expenditureId}
                onBlur={formik.handleBlur}
                onChange={(newValue) => {
                    formik.setFieldValue("expenditureId", newValue.value)
                }}
                options={expenditures} 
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

export default EditExpense