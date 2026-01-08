import { useFormik } from 'formik'
import * as Yup from 'yup';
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
    FormLabel,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react';
import { verifyRevenueCashbook } from '../services/revenueService';
import { useDispatch } from 'react-redux';
import { fetchRevenueCashbook } from '../redux/slices/cashbookSlice';
import { convertCurrencyStringToNumber } from '../utils/formatdate';

const EditCashBook = ({isOpen, onClose, data, startDate, endDate, pagePage, pageLimit, filterByRRR }) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
            id: "",
            beneficiaryName: "",
            amount: "",
            rrr: "",
            revenueSourceId: "",
            revenueSourceName: "",
            revenueSourceCode: "",
            startDate: "",
            endDate: ""
        },
        validationSchema: Yup.object({
            id: Yup.string().required("Required"),
            beneficiaryName: Yup.string().required("Required"),
            amount: Yup.string().required("Required"),
            rrr: Yup.string().required("Required"),
            revenueSourceId: Yup.string().required("Required"),
            revenueSourceName: Yup.string().required("Required"),
            revenueSourceCode: Yup.string().required("Required"),
            // startDate: Yup.string().required("Required"),
            // endDate: Yup.string().required("Required"),
        }),
        // enableReinitialize: true,
        onSubmit: async (values) => {
            const amount = convertCurrencyStringToNumber(values?.amount);
            const formData = {
                "id": values?.id,
                "beneficiaryName": values?.beneficiaryName,
                "amount": amount,
                "revenueSourceId": values?.revenueSourceId,
                "revenueSourceName": values?.revenueSourceName,
                "revenueSourceCode": values?.revenueSourceCode,
            }
            setLoading(true);
            const res = await verifyRevenueCashbook(formData);
            console.log(res)
            if (res?.isSuccessful) {
                setLoading(false);
                toast({
                    title: res?.message,
                    description: res?.returnedObject,
                    status: 'success',
                    duration: 2000,
                    position: "top"
                })
                dispatch(fetchRevenueCashbook({
                    pageNumber: pagePage,
                    pageLimit: pageLimit,
                    startDate: startDate,
                    endDate: endDate,
                    filterByRRR: filterByRRR
                }));
                onClose();
            } else {
                setLoading(false);
                toast({
                    description: res?.Message,
                    status: 'error',
                    duration: 2000,
                    position: "top"
                })
            }
        } 
    })

    useEffect(() => {
        if(data){
            formik.setFieldValue("id", data?.id);
            formik.setFieldValue("beneficiaryName", data?.beneficiaryName);
            formik.setFieldValue("amount", data?.amount);
            formik.setFieldValue("rrr", data?.rrr);
            formik.setFieldValue("revenueSourceId", data?.revenueSourceId);
            formik.setFieldValue("revenueSourceName", data?.revenueSource?.name);
            formik.setFieldValue("revenueSourceCode", data?.revenueSource?.code);
            // formik.setFieldValue("startDate", startDate);
            // formik.setFieldValue("endDate", endDate);
        }
    }, [data])

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
    <ModalOverlay />
    <ModalContent>
      <ModalHeader>Edit Cash Lodgement</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        <form onSubmit={formik.handleSubmit} className='mb-5'>
            <Stack gap={4}>
                <Stack>
                    <label className='text-gray-500 font-semibold'>Beneficiary Name</label>
                    <input 
                    disabled
                    type="text" 
                    name='beneficiaryName'
                    defaultValue={formik.values.beneficiaryName}
                    placeholder='enter here' 
                    className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                </Stack>
                <Stack>
                    <label className='text-gray-500 font-semibold'>Amount</label>
                    <input 
                    type="text" 
                    name='amount'
                    defaultValue={formik.values.amount}
                    placeholder='enter here' 
                    className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                </Stack>
                <Stack>
                    <label className='text-gray-500 font-semibold'>RRR</label>
                    <input 
                    type="text" 
                    disabled
                    name='rrr'
                    defaultValue={formik.values.rrr}
                    placeholder='enter here' 
                    className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                </Stack>
                <Stack>
                    <FormLabel fontWeight={"semibold"}>Code of Rev. Name</FormLabel>
                    <input 
                    type="text" 
                    disabled
                    name='revenueSourceName'
                    defaultValue={formik.values.revenueSourceName}
                    placeholder='enter here' 
                    className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />

                </Stack>
                <Stack>
                    <label className='text-gray-500 font-semibold'>Code of Rev. Source</label>
                    <input 
                    type="text" 
                    disabled
                    name='revenueSourceCode'
                    defaultValue={formik.values.revenueSourceCode}
                    placeholder='enter here' 
                    className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                </Stack>
                {/* <HStack>
                    <FormControl flex={1} color={"black"} isInvalid={formik.errors.startDate && formik.touched.startDate}>
                        <FormLabel fontWeight={"semibold"}>Start Date</FormLabel>
                        <input 
                        type="date" 
                        name='startDate'
                        defaultValue={formik.values.startDate}
                        placeholder='enter here' 
                        className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        />
                    </FormControl>
                    <FormControl color={"black"} isInvalid={formik.errors.endDate && formik.touched.endDate} flex={1}>
                        <FormLabel fontWeight={"semibold"}>End Date</FormLabel>
                        <input 
                        type="date" 
                        name='endDate'
                        defaultValue={formik.values.endDate}
                        placeholder='enter here' 
                        className='text-gray-700 placeholder:text-gray-400 p-3 border outline-none' 
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        />
                    </FormControl>
                </HStack> */}
                <Button isLoading={loading} type='submit' w={"100%"} bg={'#005E39'} color={"white"} mt={6}>Submit</Button>
            </Stack>
        </form>
      </ModalBody>
    </ModalContent>
    </Modal>
  )
}

export default EditCashBook;