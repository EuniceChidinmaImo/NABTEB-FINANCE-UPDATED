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
import { updateNarration } from '../services/paymentService';
import { useFormik } from 'formik';
import * as Yup from "yup";
import { useDispatch } from 'react-redux';
import { fetchRemittaPayment } from '../redux/slices/paymentSlice';
import { useEffect, useState } from 'react';

const ModifyNarration = ({isOpen, onClose, selectedItem, pagePage, status}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
          id: "",
          paymentDescription: ""
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
          id: Yup.string().required("Required"),
          paymentDescription: Yup.string().required("Description is Required")
        }),
        onSubmit: async (values) => {
            try {
                setLoading(true);
                const res = await updateNarration(values);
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
        formik.setFieldValue("id", selectedItem.id);
        formik.setFieldValue("paymentDescription", selectedItem.paymentDescription);
    }, [selectedItem]);

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <form onSubmit={formik.handleSubmit}>
                        <Text fontSize={"18px"} fontWeight={"600"}>Modify Narration </Text>
                        <Text fontSize={"14px"} color={"gray.600"}>The information entered here would appear on the reciept when generated</Text>
                        <FormControl>
                            <FormLabel requiredIndicator>Enter Narration</FormLabel>
                            <Textarea 
                            fontSize={"14px"} 
                            color={"gray.600"}
                            name='paymentDescription'
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            defaultValue={formik.values?.paymentDescription} 
                            />
                            <p className='text-sm text-red-500 text-left mt-1'>{formik.handleBlur && formik.handleBlur && formik.errors.paymentDescription}</p>
                        </FormControl>
                        <HStack mt={5} justify={"end"}>
                            <Button w={"100%"}>Cancel</Button>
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

export default ModifyNarration