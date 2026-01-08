import { 
    Button, 
    FormControl, 
    FormLabel, 
    HStack, 
    Input, 
    Modal, 
    ModalBody, 
    ModalCloseButton, 
    ModalContent, 
    ModalOverlay, 
    Stack, 
    Text, 
    useToast
} from '@chakra-ui/react';
import * as Yup from "yup";
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchRemittaPayment } from '../redux/slices/paymentSlice';
import { updateTellerNumber } from '../services/paymentService';

const ModifyTellerNo = ({isOpen, onClose, pagePage, selectedItem, status}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
          id: "",
          tellerNumber: ""
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
          id: Yup.string().required("Required"),
          tellerNumber: Yup.string().required("Teller Number is Required")
        }),
        onSubmit: async (values) => {
            try {
                setLoading(true);
                const res = await updateTellerNumber(values);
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
        formik.setFieldValue("id", selectedItem?.id);
        formik.setFieldValue("tellerNumber", selectedItem?.tellerNumber);
    }, [selectedItem]);

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <form onSubmit={formik.handleSubmit}>
                        <Text fontSize={"18px"} fontWeight={"600"}>Modify Teller Number </Text>
                        <Text fontSize={"14px"} color={"gray.600"}>The information entered here would appear on the reciept when generated</Text>
                        <FormControl mt={4}>
                            <FormLabel requiredIndicator>Enter Teller Number</FormLabel>
                            <Input
                                fontSize={"14px"}
                                color={"gray.600"}
                                name='tellerNumber'
                                type='text'
                                placeholder='Enter Teller Number'
                                size='md'
                                onBlur={formik.handleBlur}
                                onChange={formik.handleChange}
                                defaultValue={formik.values?.tellerNumber}
                            />
                            <p className='text-sm text-red-500 text-left mt-1'>
                                {formik.handleBlur && formik.handleBlur && formik.errors.tellerNumber}
                            </p>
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

export default ModifyTellerNo