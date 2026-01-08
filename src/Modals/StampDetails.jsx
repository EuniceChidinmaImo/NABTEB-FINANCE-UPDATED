import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  HStack,
  Button,
  Stack,
  Flex,
  Input,
  Checkbox,
  FormControl,
  FormLabel,
  Textarea,
  useToast,
} from "@chakra-ui/react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import { payableMarkedAsPay } from "../services/payableService";
import { fetchPayable } from "../redux/slices/payableSlice";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";

const parseNumericValue = (value) => {
    if (!value) return 0;
    // If already a number, return it
    if (typeof value === 'number') return value;
    // If string, remove currency symbol, commas and convert to number
    return Number(String(value).replace(/[^\d.-]/g, ''));
};

const StampDetails = ({isOpen, onClose, accounts, currentYear, selectedRow}) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const toast = useToast();
    const [loading, setLoading] = useState(false);
    
    const formik = useFormik({
        initialValues: {
            accounts: accounts?.map(account => ({
                id: account.id,
                accountNumber: account.accountNumber,
                amount: account.remainingBalance,
                partialAmount: "",
                comment: account.comment,
                isPartial: true
            }))
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
            accounts: Yup.array().of(
            Yup.object().shape({
                partialAmount: Yup.string()
                .test('conditional-validation', 'Required for partial payment', function(value) {
                    const { isPartial, amount } = this.parent;
                    if (!isPartial) return true;
                    // Check if value exists when isPartial is true
                    if (!value) return this.createError({ message: 'Required for partial payment' });
                    // Convert to number for comparison
                    const numValue = Number(value);
                    const numAmount = Number(amount);
                    // Check if positive
                    if (numValue <= 0) return this.createError({ message: 'Amount must be positive' });
                    // Check if not exceeding original amount
                    if (numValue > numAmount) return this.createError({ message: 'Cannot exceed original amount' });
                    return true;
                })
            })
            )
        }),
        onSubmit: async (values) => {
            const payments = values?.accounts?.map(account => ({
                "amountPaid": account.isPartial ? parseNumericValue(account.partialAmount) : parseNumericValue(account.amount),
                "remainingBalance": account.isPartial ? parseNumericValue(account.amount) - parseNumericValue(account.partialAmount) : 0,
                "comment": account.comment,
                "accountNumber": account.accountNumber,
                "isPartialPayment": account.isPartial,
            }));

            const payload = {
                "payableId": selectedRow?.id,
                "payments": payments
            }
            setLoading(true);
            try {
                const response = await payableMarkedAsPay(payload);
                if(response.isSuccessful){
                    toast({
                        description: response.returnedObject,
                        status: "success",
                        duration: 2000,
                        position: "top",
                    });
                    dispatch(fetchPayable(currentYear));
                    navigate(-1);
                    onClose();
                    }else{
                    toast({
                        description: response.Message,
                        status: "error",
                        duration: 2000,
                        position: "top",
                    });
                }
            } catch (error) {
                console.error("Error submitting form:", error);
            } finally {
            setLoading(false);
            }
        }
    });
  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false} size={"2xl"}>
        <ModalOverlay />
        <ModalContent>
        <ModalHeader>Stamp Payable</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
            <form onSubmit={formik.handleSubmit} className="mb-5">
                <Stack gap={4}>
                    {formik.values?.accounts?.map((account, index) => (
                        <Stack key={index} p={4} borderWidth="1px" borderRadius="md" spacing={3}>
                            <Stack>
                                <label className="text-gray-500 font-semibold">Account Details</label>
                                <Flex gap={2}>
                                    <FormControl>
                                        <FormLabel fontSize="sm">Account Number</FormLabel>
                                        <Input 
                                            value={account.accountNumber} 
                                            isReadOnly 
                                            bg="gray.50"
                                            name={`accounts[${index}].accountNumber`}
                                        />
                                    </FormControl>
                                    <FormControl>
                                        <FormLabel fontSize="sm">Remaining Balance</FormLabel>
                                        <Input 
                                            value={account.amount} 
                                            isReadOnly 
                                            bg="gray.50"
                                            name={`accounts[${index}].amount`}
                                        />
                                    </FormControl>
                                </Flex>
                            </Stack>
                            
                            <Checkbox 
                                colorScheme="green" 
                                name={`accounts[${index}].isPartial`}
                                isChecked={account.isPartial}
                                onChange={(e) => {
                                    formik.setFieldValue(`accounts[${index}].isPartial`, e.target.checked);
                                }}
                            >
                                Partial Payment
                            </Checkbox>
                            
                            {account.isPartial && (
                                <FormControl>
                                    <FormLabel fontSize="sm">Partial Payment Amount</FormLabel>
                                    <Input 
                                        name={`accounts[${index}].partialAmount`}
                                        value={account.partialAmount}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        type="number"
                                        max={account.amount}
                                        placeholder="Enter amount for partial payment"
                                    />
                                    {formik.touched.accounts?.[index]?.partialAmount && 
                                    formik.errors.accounts?.[index]?.partialAmount && (
                                        <div className="text-red-500 text-sm mt-1">
                                            {formik.errors.accounts[index].partialAmount}
                                        </div>
                                    )}
                                </FormControl>
                            )}

                             <Stack>
                                <label className="text-gray-500 font-semibold">Comment</label>
                                <Textarea 
                                    onChange={formik.handleChange} 
                                    onBlur={formik.handleBlur} 
                                    name={`accounts[${index}].comment`} 
                                    value={account.comment} 
                                />
                                {formik.touched.accounts?.[index]?.comment && formik.errors.accounts?.[index]?.comment && (
                                    <div className="text-red-500 text-sm mt-1">
                                        {formik.errors.accounts[index].comment}
                                    </div>
                                )}
                            </Stack>
                        </Stack>
                    ))}
                    <HStack>
                    <Button
                        isLoading={loading}
                        type="submit"
                        flex={1}
                        bg={"#98FFC3"}
                        color={"#0C1F4B"}
                        mt={6}
                    >
                        Submit
                    </Button>
                    <Button 
                    onClick={onClose}
                    w={"150px"} 
                    border={"#EF212E"} 
                    color={"#EF212E"} 
                    mt={6}>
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

export default StampDetails