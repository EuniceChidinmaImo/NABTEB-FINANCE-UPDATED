import { useFormik } from "formik";
import * as Yup from "yup";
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
  useDisclosure,
  Box,
} from "@chakra-ui/react";
import Select from "react-select";

const BudgetItemModal = ({ isMainOpen, onMainClose, openSuccessModal }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
      status: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Required"),
      code: Yup.string().required("Required"),
      status: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      console.log(values) 
      await openSuccessModal();
    } 
  });
  return (
    <Modal isOpen={isMainOpen} onClose={onMainClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Assign Item</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
            <Stack>
                <label className="text-gray-500 font-semibold">Budget Type</label>
                <Select
                  type="text"
                  name="code"
                  value={formik.values.code}
                  placeholder="--Select--"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                </Select>
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">Budget Item</label>
                <input
                  type="text"
                  name="code"
                  value={formik.values.code}
                  placeholder="Revenue"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                </input>
              </Stack>

              <Stack>
                <label className="text-gray-500 font-semibold">Item Code</label>
                <input
                  type="text"
                  name="code"
                  value={formik.values.code}
                  placeholder="432159"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                </input>
              </Stack>
              
              <HStack>
              <Button
                w={"70%"}
                bg={"#98FFC3"}
                color={"#0C1F4B"}
                mt={6}
                
              >
                Save
              </Button>
              <Button w={"30%"} border={"#EF212E"} color={"#EF212E"} mt={6}>
                Close
              </Button>
              </HStack>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default BudgetItemModal;
