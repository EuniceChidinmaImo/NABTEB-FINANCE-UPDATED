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
    ModalHeader, 
    ModalOverlay, 
    useToast
} from '@chakra-ui/react'
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as Yup from "yup";
import { fetchAllBugdets } from '../redux/slices/budgetSlice';
import { updateBudgetAmount } from '../services/budgetService';

const UpdateBudgetAmount = ({ isOpen, onClose, selectedItem }) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
          budgetItemId: selectedItem?.id || "",
          budgetItem: selectedItem?.budgetType || "",
          newAllocatedAmount: "",
        },
        validationSchema: Yup.object({
          budgetItemId: Yup.string().required("Required"),
          newAllocatedAmount: Yup.string().required("Amount is Required"),
        }),

        onSubmit: async (values) => {
          setLoading(true);
          const payload = {
            budgetItemId: values.budgetItemId,
            newAllocatedAmount: values.newAllocatedAmount,
          }
          const response = await updateBudgetAmount(payload);
          console.log(response);
          if (response) {
            toast({
              title: "Updated Successful.",
              description: response?.message,
              status: "success",
              duration: 2000,
              position: "top",
            });
            dispatch(
                fetchAllBugdets({
                pageNumber: 1,
                pageLimit: 10, 
                searchTerm: ""
                })
            );
            formik.resetForm();
            setLoading(false);
            onClose();
          } else {
            setLoading(false);
            toast({
              title: "Failed.",
              description: response.message,
              status: "error",
              duration: 2000,
              position: "top",
            });
          }
        },
    });

    useEffect(() => {
        if (selectedItem) {
            formik.setFieldValue("budgetItemId", selectedItem.id);
            formik.setFieldValue("budgetItem", selectedItem.budgetType);
            formik.setFieldValue("newAllocatedAmount", selectedItem.allocatedAmount);
        } 
    }, [selectedItem]);
    
  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create Budget Item</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
            <form onSubmit={formik.handleSubmit} className="mb-5 space-y-3">
                <FormControl>
                    <FormLabel fontWeight={"semibold"}>Budget Item</FormLabel>
                    <Input
                    type="text"
                    name="budgetItem"
                    disabled
                    value={formik.values.budgetItem}
                    _disabled={{
                        color: "gray.500",
                    }}
                    placeholder="Enter Here"
                    className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                </FormControl>
                <FormControl>
                    <FormLabel fontWeight={"semibold"}>New Allocated Amount</FormLabel>
                    <Input
                    type="text"
                    name="newAllocatedAmount"
                    value={formik.values.newAllocatedAmount}
                    placeholder="Enter Here"
                    className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    />
                    {
                        (formik.touched.newAllocatedAmount && formik.errors.newAllocatedAmount) ? 
                            <p className="text-sm text-red-600 mt-1">{formik.errors.newAllocatedAmount}</p>
                        : null
                    }
                </FormControl>    
                <HStack>
                    <Button
                    w={"70%"}
                    bg={"#98FFC3"}
                    color={"#0C1F4B"}
                    mt={6}
                    type="submit"
                    isLoading={loading}
                    >
                    Save
                    </Button>
                    <Button
                    onClick={onClose}
                    w={"30%"}
                    border={"#EF212E"}
                    color={"#EF212E"}
                    mt={6}
                    >
                    Cancel
                    </Button>
                </HStack>
            </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default UpdateBudgetAmount