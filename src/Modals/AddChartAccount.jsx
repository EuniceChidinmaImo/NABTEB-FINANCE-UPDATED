import { useState } from 'react'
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
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import { addAccountChart } from '../services/accountChartService';
import { useDispatch } from 'react-redux';
import { fetchAllChartAccounts } from '../redux/slices/chartofAccountSlice';

const AddChartAccount = ({ isOpen, onClose, types}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const initialValues = {
        name: "",
        accountNumber: "",
        type: "",
    };
    const validationSchema =  Yup.object({
        name: Yup.string().required("Name is Required"),
        type: Yup.string().required("Type is Required"),
        accountNumber:Yup.string()
            .matches(/^[0-9]{8}$/, 'Must be exactly 8 digits long')        
            .required('Account code is required'),
             
    }) 

    const handleSubmit = async (values) => {
        setLoading(true);
        const response = await addAccountChart(values);
        if(response?.isSuccessful){
            toast({
                title: 'Account created successfully.',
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
                title: 'Account creation failed.',
                description: response?.message,
                status: 'error',
                duration: 2000,
                position: "top"
            })
        }
    };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontWeight={"bold"} mb={3}>ADD ACCOUNT</Text>
        <Formik
            enableReinitialize={true}
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => handleSubmit(values)}
        >
        {({ errors, touched, handleBlur, handleChange, handleSubmit, values }) => {
            return(
                <Form onSubmit={handleSubmit}>
                    <FormControl mb={3} isInvalid={errors.name && touched.name}>
                        <FormLabel>Heads</FormLabel>
                        <Input
                            name="name" 
                            type="text" 
                            placeholder="Enter account name" 
                            h={"50px"} 
                            borderRadius={"1px"} 
                            outline={"none"}
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        {
                          (touched.name && errors.name) ? 
                             <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                            : null
                        }
                    </FormControl>
                    <FormControl mb={3} isInvalid={errors.accountNumber && touched.accountNumber}>
                        <FormLabel>Account Number</FormLabel>
                        <Input
                            name="accountNumber" 
                            type="text" 
                            placeholder="Enter account number" 
                            h={"50px"} 
                            borderRadius={"1px"} 
                            outline={"none"}
                            value={values.accountNumber}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                        {
                          (touched.accountNumber && errors.accountNumber) ? 
                             <p className="text-sm text-red-600 mt-1">{errors.accountNumber}</p>
                            : null
                        }
                    </FormControl>
                    <FormControl mb={3} isInvalid={errors.type && touched.type}>
                        <FormLabel>Account Type</FormLabel>
                        <Select
                        value={values.type}
                        name="type"
                        h={"50px"} 
                        borderRadius={"1px"} 
                        outline={"none"}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder='--Select--'
                        >
                            {
                                types?.map((item, index) => (
                                    <option key={index} value={item?.value}>{item?.name}</option>
                                ))
                            }
                        </Select>
                        {
                          (touched.type && errors.type) ? 
                             <p className="text-sm text-red-600 mt-1">{errors.type}</p>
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
                </Form>
            )
        }}
        </Formik>
    </CustomModal>

  )
}
export default AddChartAccount;