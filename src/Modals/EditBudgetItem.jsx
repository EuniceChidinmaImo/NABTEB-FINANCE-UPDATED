import { useEffect, useState } from 'react'
import CustomModal from './CustomModal'
import { 
    Button, 
    FormControl, 
    FormLabel, 
    HStack,  
    Input,    
    Text,
    Select,
    useToast 
} from '@chakra-ui/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { updateBudgetItem } from '../services/budgetItemDownload';
import { fetchAllExpenditures } from '../redux/slices/expenditureSlice';
import { convertExpenditureArray, convertExpenseTypeArray } from '../utils/SelectFormat';

const EditBudgetItem = ({ isOpen, onClose, selectedItem, revenue, expenditure, accountTypes}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [selectOption, setSelectOption] = useState([]);
    const formattedRevenue = convertExpenditureArray(revenue?.data);
    const formattedExpenditure = convertExpenditureArray(expenditure);
    const formattedBudgetItems = convertExpenseTypeArray(accountTypes);

    const initialValues = {
        id: "",
        isActive: "true",
        category: "",
        budgetCode: "",
        budgetItemType: "",
        budgetTypeId: "",
    };
    const validationSchema =  Yup.object({
        id: Yup.string().required("Required"),
        category: Yup.string().required("category is Required"),
        budgetCode: Yup.string()
                        .matches(/^[0-9]{8}$/, 'Must be exactly 8 digits long')
                        .min(5, "Must be exactly 8 digits")
                        .required('budgetCode is required'),
        budgetItemType: Yup.string().required("Budget Type is Required"),
        budgetTypeId: Yup.string().required("Budget Name is Required"),
    })

     const handleSubmit = async (values) => {
        setLoading(true);
        const response = await updateBudgetItem(values);
        if(response?.isSuccessful){
            toast({
                title: 'Account Edited successfully.',
                description: response?.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchAllExpenditures({ type: 0, search: "" }));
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
        formik.setFieldValue("category", selectedItem?.category);
        formik.setFieldValue("budgetCode", selectedItem?.budgetCode);
        formik.setFieldValue("budgetItemType", selectedItem?.budgetType);
        formik.setFieldValue("budgetTypeId", selectedItem?.budgetName);
    }, [selectedItem]);

    useEffect(() => {
        if(selectedItem?.category === "Revenue"){
            setSelectOption(formattedRevenue);
        }else if (selectedItem?.category === "Expenditure") {
            setSelectOption(formattedExpenditure);
        }
    }, [selectedItem]);

    console.log("selectedItem", selectedItem);

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text fontWeight={"bold"} mb={3}>EDIT BUDGET ITEM</Text>
        <form onSubmit={formik.handleSubmit}>
            <FormControl mb={3} isInvalid={formik.errors.category && formik.touched.category}>
                <FormLabel>Budget Categories</FormLabel>
                <Input
                    name="category" 
                    type="text"
                    placeholder="Enter here" 
                    h={"50px"} 
                    borderRadius={"1px"} 
                    outline={"none"}
                    defaultValue={formik.values.category}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {
                    (formik.touched.category && formik.errors.category) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.category}</p>
                    : null
                }
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.budgetCode && formik.touched.budgetCode}>
                <FormLabel>Budget Code</FormLabel>
                <Input
                    name="budgetCode" 
                    type="text" 
                    placeholder="Enter here" 
                    h={"50px"} 
                    defaultValue={formik.values.budgetCode}
                    borderRadius={"1px"} 
                    outline={"none"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {
                    (formik.touched.budgetCode && formik.errors.budgetCode) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.budgetCode}</p>
                    : null
                }
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.budgetName && formik.touched.budgetName}>
                <FormLabel>Budget Name</FormLabel>
                <Select
                value={formik.values.budgetName}
                name="budgetName"
                h={"50px"} 
                borderRadius={"1px"} 
                outline={"none"}
                onChange={() => formik.setFieldValue("budgetName", event.target.value)}
                onBlur={formik.handleBlur}
                placeholder='--Select--'
                >
                    {
                        selectOption?.map((item, index) => (
                            <option key={index} value={item?.label}>{item?.label}</option>
                        ))
                    }
                </Select>
                {
                    (formik.touched.budgetName && formik.errors.budgetName) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.budgetName}</p>
                    : null
                }
            </FormControl>
            <FormControl mb={3} isInvalid={formik.errors.budgetItemType && formik.touched.budgetItemType}>
                <FormLabel>Budget Type</FormLabel>
                <Select
                value={formik.values.budgetItemType}
                name="budgetItemType"
                h={"50px"} 
                borderRadius={"1px"} 
                outline={"none"}
                onChange={() => formik.setFieldValue("budgetItemType", event.target.value)}
                onBlur={formik.handleBlur}
                placeholder='--Select--'
                >
                    {
                        formattedBudgetItems?.map((item, index) => (
                            <option key={index} value={item?.label}>{item?.label}</option>
                        ))
                    }
                </Select>
                {
                    (formik.touched.budgetItemType && formik.errors.budgetItemType) ? 
                        <p className="text-sm text-red-600 mt-1">{formik.errors.budgetItemType}</p>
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
export default EditBudgetItem;