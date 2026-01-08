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
  Select,
  Input,
  Textarea,
  useToast,
} from "@chakra-ui/react";
import { addApprovalWorkFlow } from "../services/approvalService";
import { useState } from "react";
import { fetchGetWorkFlow } from "../redux/slices/workflowSlice";
import { useDispatch } from "react-redux";

const AddApprovalModal = ({ isMainOpen, onMainClose, allApprovalProcess, divisions }) => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      workflowName: "",
      description: "",
      approvalProcess: "",
      approvalLevelCount: "",
      roleId: "",
    },
    validationSchema: Yup.object({
      workflowName: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
      approvalProcess: Yup.string().required("Required"),
      approvalLevelCount: Yup.string().required("Required"),
      roleId: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await addApprovalWorkFlow(values);
      if(res?.isSuccessful){
        toast({
          title: 'Created Successful.',
          description: res.message,
          status: 'success',
          duration: 2000,
          position: "top"
        })
        dispatch(fetchGetWorkFlow(''));
        formik.resetForm();
        setLoading(false);
        onMainClose();
      }else{
        setLoading(false)
        toast({
          title: 'Action Failed.',
          description: res.message,
          status: 'error',
          duration: 2000,
          position: "top"
        })
      }
    } 
  });

  return (
    <Modal isOpen={isMainOpen} onClose={onMainClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add Approval Workflow</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Workflow Name
                </label>
                <Input 
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur} 
                value={formik.values.workflowName} 
                name="workflowName" 
                placeholder="Enter here"/>
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">
                  Description
                </label>
                <Textarea 
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur} 
                value={formik.values.description} 
                name="description"
                placeholder="Enter here"
                />
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">Approval Process</label>
                <Select
                  type="text"
                  name="approvalProcess"
                  value={formik.values.approvalProcess}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  <option value={""} className="text-gray-300"></option>
                  {
                    allApprovalProcess?.map((e, index) => (
                      <option key={index} value={e.value}>{e.name}</option>
                    ))
                  }
                </Select>
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">Approval Level Count</label>
                <Input 
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur} 
                value={formik.values.approvalLevelCount} 
                name="approvalLevelCount" 
                placeholder="Enter here"/>
              </Stack>
              <Stack>
                <label className="text-gray-500 font-semibold">Role</label>
                <select
                  type="text"
                  name="roleId"
                  value={formik.values.roleId}
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  <option value=""></option>
                  {
                    divisions?.data?.map((e) => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))
                  }
                </select>
              </Stack>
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
                onClick={onMainClose}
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
  );
};

export default AddApprovalModal;
