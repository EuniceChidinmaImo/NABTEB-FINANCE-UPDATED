import { 
    Button, 
    FormControl, 
    FormLabel, 
    HStack, 
    Modal, 
    ModalBody, 
    ModalCloseButton, 
    ModalContent, 
    ModalOverlay, 
    Stack, 
    Text, 
    Textarea, 
    useToast
} from '@chakra-ui/react'
import * as Yup from "yup";
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { fetchRemittaPayment } from '../redux/slices/paymentSlice';
import { updateRevenueSourceName } from '../services/paymentService';

const ModifyRevenueSourceName = ({isOpen, onClose, selectedItem, pagePage, status}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
          remitaPaymentId: "",
          newRevenueSourceName: ""
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
          remitaPaymentId: Yup.string().required("Required"),
          newRevenueSourceName: Yup.string().required("Description is Required")
        }),
        onSubmit: async (values) => {
            try {
                setLoading(true);
                const res = await updateRevenueSourceName(values);
                if(res){
                    toast({
                        title: '',
                        description: res.message,
                        status: 'success',
                        duration: 2000,
                        position: "top"
                    })
                    dispatch(fetchRemittaPayment({
                        pageNumber: pagePage,
                        pageLimit: 10,
                        startDate: "",
                        endDate: "",
                        sourceName: '',
                        filterByRRR: '',
                        status: status
                    }))
                    setLoading(false);
                    onClose();
                }
            } catch (error) {
                setLoading(false);
                console.error(error);
            }
        }
    })

    useEffect(() => { 
        if(selectedItem){
            formik.setFieldValue("newRevenueSourceName", selectedItem?.revenueSource?.name);
        }
      }, [selectedItem])

    const handleModalClose = () => {
        formik.resetForm();
        onClose();
    }
  return (
    <Modal isCentered isOpen={isOpen} onClose={handleModalClose}>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <form onSubmit={formik.handleSubmit}>
                        <Text fontSize={"18px"} fontWeight={"600"}>Change Revenue Source Name</Text>
                        <Text fontSize={"14px"} color={"gray.600"}>The information entered here would appear on the reciept when generated</Text>
                        <FormControl mt={5}>
                            <FormLabel requiredIndicator>Revenue Source Name</FormLabel>
                            <Textarea 
                            fontSize={"14px"} 
                            color={"gray.600"}
                            name='newRevenueSourceName'
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            defaultValue={formik.values?.newRevenueSourceName} 
                            />
                            <p className='text-sm text-red-500 text-left mt-1'>{formik.handleBlur && formik.handleBlur && formik.errors.newRevenueSourceName}</p>
                        </FormControl>
                        <HStack mt={5} justify={"end"}>
                            <Button w={"100%"} onClick={handleModalClose}>Cancel</Button>
                            <Button isLoading={loading} loadingText={"Submitting..."} type='submit' bg={"green.700"} color={"white"} w={"100%"}>
                                Submit
                            </Button>
                        </HStack>
                    </form>
                </Stack>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default ModifyRevenueSourceName