import { useEffect, useState } from 'react'
import CustomModal from './CustomModal'
import { 
    Button, 
    FormControl, 
    FormLabel, 
    HStack,  
    Input,  
    Select,  
    Text,
    useToast 
} from '@chakra-ui/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { editAccountChart } from '../services/accountChartService';
import { useDispatch } from 'react-redux';
import { fetchAllChartAccounts } from '../redux/slices/chartofAccountSlice';

const EditChartAccount = ({ isOpen, onClose, selectedItem , types}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const initialValues = {
        id: "",
        name: "",
        accountNumber: "",
        type: 0,
    };
    const validationSchema =  Yup.object({
        id: Yup.string().required("Required"),
        name: Yup.string().required("Name is Required"),
        accountNumber: Yup.string()
                        .matches(/^[0-9]{8}$/, 'Must be exactly 8 digits long')
                        .min(5, "Must be exactly 8 digits")
                        .required('Account number is required'),
        type: Yup.string().required("Type is Required"),
    })

    const handleSubmit = async (values) => {
        setLoading(true);
        const response = await editAccountChart(values);
        if(response?.isSuccessful){
            toast({
                title: 'Account Edited successfully.',
                description: response?.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchAllChartAccounts());
            setLoading(false);
            onClose();
        }else{
            setLoading(false);
            toast({
                title: 'Account Edit Failed.',
                description: response?.message,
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
        formik.setFieldValue("id", selectedItem?.id);
        formik.setFieldValue("name", selectedItem?.name);
        formik.setFieldValue("accountNumber", selectedItem?.accountNumber);
        formik.setFieldValue("type", selectedItem?.type);
    }, [selectedItem])

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
        <Text fontWeight={"bold"} mb={3}>EDIT ACCOUNT</Text>
        <form onSubmit={formik.handleSubmit}>
            <FormControl mb={3} isInvalid={formik.errors.name && formik.touched.name}>
                <FormLabel>Heads</FormLabel>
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
                {
                    (formik.touched.name && formik.errors.name) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.name}</p>
                    : null
                }
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.accountNumber && formik.touched.accountNumber}>
                <FormLabel>Account Number</FormLabel>
                <Input
                    name="accountCode" 
                    type="text" 
                    placeholder="Enter here" 
                    h={"50px"} 
                    defaultValue={formik.values.accountNumber}
                    borderRadius={"1px"} 
                    outline={"none"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {
                    (formik.touched.accountNumber && formik.errors.accountNumber) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.accountNumber}</p>
                    : null
                }
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.type && formik.touched.type}>
                <FormLabel>Account Type</FormLabel>
                <Select
                value={formik.values.type}
                name="type"
                h={"50px"} 
                borderRadius={"1px"} 
                outline={"none"}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder='--Select--'
                >
                    {
                        types?.map((item, index) => (
                            <option key={index} value={item?.value}>{item?.name}</option>
                        ))
                    }
                </Select>
                {
                    (formik.touched.type && formik.errors.type) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.type}</p>
                    : null
                }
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
export default EditChartAccount;