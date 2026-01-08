import { Form, useFormik } from "formik";
import * as Yup from "yup";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Stack,
  Select,
  useToast,
  FormControl,
  FormLabel,
  Input,
} from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { updateApproval } from "../services/approvalService";
import { fetchGetWorkFlow } from "../redux/slices/workflowSlice";

const ApprovalEditModal = ({ isOpen, onClose, data, allApprovalProcess, divisions }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      id: "",
      workflowName: "",
      description: "",
      approvalProcess: "",
      approvallevel: "",
      roleId: "",
    },
    validationSchema: Yup.object({
      id: Yup.string().required("Required"),
      workflowName: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
      approvalProcess:Yup.string().required("Required"),
      approvallevel:Yup.string().required("Required"),
      roleId:Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      const res = await updateApproval(values);
      if (res?.isSuccessful) {
        toast({
          title: "Created Successful.",
          description: res.message,
          status: "success",
          duration: 2000,
          position: "top",
        });
        dispatch(fetchGetWorkFlow(''));
        formik.resetForm();
        setLoading(false);
        onClose();
      } else {
        setLoading(false);
        toast({
          title: "Action Failed.",
          description: res.message,
          status: "error",
          duration: 2000,
          position: "top",
        });
      }
    },
  });

  useEffect(() => {
    formik.setFieldValue("id", data?.id);
    formik.setFieldValue("workflowName", data?.workflowName);
    formik.setFieldValue("description", data?.description);
    formik.setFieldValue("approvalProcess", data?.process);
    formik.setFieldValue("approvallevel", data?.approvalLevel);
    formik.setFieldValue("roleId", data?.roleId);
  }, [data]);

  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Approval Workflow</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <FormControl
                  isInvalid={formik.errors.workflowName && formik.touched.workflowName}
                  color="black"
                  mb={2}
                >
                <FormLabel className="text-gray-500 font-semibold">
                  Workflow Name
                </FormLabel>
                <Input
                  type="text"
                  name="workflowName"
                  defaultValue={formik.values.workflowName}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </FormControl>
              <FormControl
              isInvalid={formik.errors.description && formik.touched.description}
              color="black"
              mb={2}
              >
                <FormLabel className="text-gray-500 font-semibold">
                  Description
                </FormLabel>
                <Input
                  type="text"
                  name="description"
                  defaultValue={formik.values.description}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </FormControl>
              <FormControl
                isInvalid={formik.errors.approvalProcess && formik.touched.approvalProcess}
                color="black"
                mb={2}
              >
                <FormLabel className="text-gray-500 font-semibold">
                  Approval Process
                </FormLabel>
                <Select 
                value={formik.values.approvalProcess}
                name="approvalProcess" 
                onChange={({ target }) => {
                  formik.setFieldValue(`approvalProcess`, target.value)
                }}
                onBlur={formik.handleBlur}>
                  {
                    allApprovalProcess?.map((item, index) => (
                      <option value={item?.name} key={index}>{item?.name}</option>
                    ))
                  }
                </Select>
              </FormControl>
              <FormControl
              isInvalid={formik.errors.roleId && formik.touched.roleId}
              color="black"
              mb={2}
              >
                <FormLabel className="text-gray-500 font-semibold">
                  Role Assigned
                </FormLabel>
                <Select 
                defaultValue={formik.values.roleId}
                onChange={formik.handleChange} 
                onBlur={formik.handleBlur} 
                name="roleId">
                  {
                    divisions?.data?.map((item, index) => (
                      <option value={item?.id} key={index}>{item.name}</option>
                    ))
                  }
                </Select>
              </FormControl>
              <FormControl
              isInvalid={formik.errors.approvallevel && formik.touched.approvallevel}
              color="black"
              mb={2}
              >
                <FormLabel className="text-gray-500 font-semibold">
                  Approval Level
                </FormLabel>
                <Input
                  type="text"
                  name="approvallevel"
                  defaultValue={formik.values.approvallevel}
                  placeholder="enter here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </FormControl>
              <Button
                isLoading={loading}
                type="submit"
                w={"100%"}
                bg={"#005E39"}
                color={"white"}
                mt={6}
              >
                Submit
              </Button>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ApprovalEditModal;
