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
  RadioGroup,
  Radio,
  FormControl,
  FormLabel,
  Input,
  useToast,
} from "@chakra-ui/react";

import Select from "react-select";
import {
  convertExpenditureArray,
  convertExpenseTypeArray,
  convertSubExpenditureArray,
} from "../utils/SelectFormat";
import { useEffect, useState } from "react";
import { addBudgetItem } from "../services/budgetService";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllBugdets } from "../redux/slices/budgetSlice";
import { fetchSubExpenditureById } from "../redux/slices/expenditureSlice";

const BudgetTypeModal = ({
  isMainOpen,
  onMainClose,
  revenue,
  expenditure,
  budgetCategory,
  accountTypes
}) => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [expId, setExpId] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectOption, setSelectOption] = useState([]);
  const formattedRevenue = convertExpenditureArray(revenue?.data);
  const formattedExpenditure = convertExpenditureArray(expenditure);
  const formattedBudgetItems = convertExpenseTypeArray(accountTypes);

  const res = useSelector((state) => state.expenditure.SubExpenditure);
  const subAccountArray = convertSubExpenditureArray(res);

  const formik = useFormik({
    initialValues: {
      category: "",
      budgetCode: "",
      budgetTypeId: "",
      budgetItemType: "",
      allocatedAmount: "",
      subExpenditureId: "",
    },
    validationSchema: Yup.object({
      category: Yup.string().required("Required"),
      budgetCode: Yup.string().required("Required"),
      budgetTypeId: Yup.string().required("Required"),
      allocatedAmount: Yup.string().required("Amount is required"),
      subExpenditureId: Yup.string(),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      const payload = {
        budgetCode: values.budgetCode,
        budgetTypeId: values.budgetTypeId,
        budgetItemType: values.budgetItemType,
        category: values.category,
        subExpenditureId: values.subExpenditureId ?? "",
        allocatedAmount: values.budgetItemType === "IGR" ? 0 : values.allocatedAmount,
      }
      const response = await addBudgetItem(payload);
      if (response?.isSuccessful) {
        toast({
          title: "Created Successful.",
          description: response.returnedObject,
          status: "success",
          duration: 2000,
          position: "top",
        });
        dispatch(fetchAllBugdets({
          pageNumber: 1,
          pageLimit: 10, 
          searchTerm: ""
        }));
        formik.resetForm();
        setLoading(false);
        onMainClose();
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
    if(expId !== ""){
      dispatch(fetchSubExpenditureById(expId));
    }
  },[expId]);

  return (
    <Modal isOpen={isMainOpen} onClose={onMainClose} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create Budget Item</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={formik.handleSubmit} className="mb-5">
            <Stack gap={4}>
              <FormControl>
                <FormLabel fontWeight={"semibold"}>Budget Categories</FormLabel>
                <RadioGroup defaultValue="2">
                  <Stack spacing={20} direction="row">
                    {budgetCategory?.length > 0 &&
                      budgetCategory?.map((item, index) => (
                        <Radio
                          key={index}
                          onChange={(e) => {
                            setSelectOption([]);
                            formik.setFieldValue("category", "");
                            if (e.target.value === "Revenue") {
                              setSelectOption(formattedRevenue);
                              formik.setFieldValue("category", e.target.value);
                            } else if (e.target.value === "Expenditure") {
                              setSelectOption(formattedExpenditure);
                              formik.setFieldValue("category", e.target.value);
                            } else {
                              setSelectOption([]);
                              formik.setFieldValue("category", "");
                            }
                          }}
                          colorScheme="green"
                          value={item.value}
                        >
                          {item?.name}
                        </Radio>
                      ))}
                  </Stack>
                </RadioGroup>
              </FormControl>

              <Select
                classNamePrefix="select"
                isClearable
                isSearchable={true}
                name="budgetItemType"
                placeholder="Select Account Type"
                onBlur={formik.handleBlur}
                onChange={(newValue) => {
                  if(!newValue) return;
                  formik.setFieldValue("budgetItemType", newValue.value);
                }}
                options={formattedBudgetItems}
              />

              <Select
                classNamePrefix="select"
                isClearable={true}
                isSearchable={true}
                name="expenditureId"
                placeholder="Select Budget Type"
                onBlur={formik.handleBlur}
                onChange={(newValue) => {
                  if(!newValue || selectOption.length === 0) {
                    formik.setFieldValue("budgetCode", '');
                    formik.setFieldValue("budgetTypeId", '');
                  }else if(formik.values.category === "Expenditure"){
                    setExpId(newValue.id);
                    formik.setFieldValue("budgetCode", newValue.value);
                    formik.setFieldValue("budgetTypeId", newValue.id);
                  } else {
                    formik.setFieldValue("budgetCode", newValue.value);
                    formik.setFieldValue("budgetTypeId", newValue.id);
                  }
                }}
                options={selectOption}
              />
              {
                formik.values.category === "Expenditure" && (
                  <Select
                    classNamePrefix="select"
                    isClearable={true}
                    isSearchable={true}
                    name="subExpenditureId"
                    placeholder="Select Sub Account"
                    onBlur={formik.handleBlur}
                    onChange={(newValue) => {
                      formik.setFieldValue("subExpenditureId", newValue.value);
                    }}
                    options={subAccountArray}
                  />
                )
              }
              <FormControl>
                <FormLabel fontWeight={"semibold"}>Amount</FormLabel>
                <Input
                  type="text"
                  name="allocatedAmount"
                  // disabled
                  value={formik.values.allocatedAmount}
                  placeholder="Enter Amount "
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </FormControl>
              <FormControl>
                <FormLabel fontWeight={"semibold"}>Budget Code</FormLabel>
                <Input
                  type="text"
                  name="budgetCode"
                  disabled
                  value={formik.values.budgetCode}
                  placeholder="Enter Here"
                  className="text-gray-700 placeholder:text-gray-400 p-3 border outline-none"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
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
                  onClick={onMainClose}
                  w={"30%"}
                  border={"#EF212E"}
                  color={"#EF212E"}
                  mt={6}
                >
                  Cancel
                </Button>
              </HStack>
            </Stack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default BudgetTypeModal;
