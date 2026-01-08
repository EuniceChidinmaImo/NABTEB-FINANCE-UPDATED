import { 
    Checkbox, 
    Divider, 
    Flex, 
    Input, 
    Stack, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Text, 
    Th, 
    Thead, 
    Tr 
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { formatDateString } from "../../../utils/formatdate";
import { useFormik } from "formik";
import * as Yup from "yup";

const ExpenditureTable = ({data, setApproval, requiredAprovalRole}) => {

    const [showInputForm, setShowInputForm] = useState([]);
    const vouchingDate = formatDateString(data?.voucheringDate);

    const formik = useFormik({
        initialValues: {
            accountApprovals: [
                {
                "accountNumber": "",
                "approvedAmount": 0,
                }
            ],
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
            accountApprovals: Yup.array().of(
            Yup.object().shape({
                accountNumber: Yup.string()
                .required('Account number is required')
                .min(2, 'Account number must be at least 2 characters long')
                .max(50, 'Account number cannot be longer than 50 characters'),
                approvedAmount: Yup.number()
                .required('Amount is required'),
            }))
            .min(1, 'At least one account is required')}),
        onSubmit: (value) => {
           setApproval(value);
        }
    })

    useEffect(() => {
        if(data?.accounts?.length > 0){
            data?.accounts?.map((item, index) => {
                formik.setFieldValue(`accountApprovals[${index}].accountNumber`, item.accountNumber);
                formik.setFieldValue(`accountApprovals[${index}].approvedAmount`, item.amount);
            })
        }
    },[data])

    const values = formik.values;

    useEffect(() => {
        setApproval(formik.values)
    },[values]);
    
    return (
    <div>
        {
            data?.expenditure &&
            <Stack>
                <Text fontWeight={600}>Approval Details</Text>
                <TableContainer mt={5}>
                    <Table variant="simple">
                    <Thead bg={"gray.50"}>
                        <Tr>
                        <Th>Name</Th>
                        <Th>Expenditure</Th>
                        <Th>Account Number</Th>
                        <Th>Type</Th>
                        <Th>Vouching Date</Th>
                        <Th>Description</Th>
                        <Th>Address</Th>
                        <Th>Audited</Th>
                        <Th>Prepared by</Th>
                        </Tr>
                    </Thead>
                    <Tbody bg={"white"}>
                        <Tr>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.payee}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.expenditure.name}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.expenditure.accountNumber}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.type}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {vouchingDate}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.description.detailedDescription}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.address}
                            </Td>
                            <Td 
                            fontSize={"14px"} 
                            color={data?.isAudited ? "green.700" : "orange.500"} 
                            textAlign={"center"}>
                            {data?.isAudited ? "Yes" : "No"}
                            </Td>
                            <Td fontSize={"14px"} color={"gray.600"}>
                            {data?.preparedBy}
                            </Td>
                        </Tr>
                    </Tbody>
                    </Table>
                </TableContainer>
                <Flex mt={5} gap={5}>
                    <Text w={"170px"} fontWeight={"semibold"} color={"gray.500"}>Accounts Details:</Text>
                    <Stack gap={5} flex={1}>
                        {
                            data?.accounts?.map((account, index) => (
                                <Stack key={index}>
                                    <Flex justify={"space-between"}>
                                        <Text fontSize={"14px"} fontWeight={600} color={"gray.500"}>
                                            {account?.accountNumber}
                                        </Text>
                                        <Text fontSize={"14px"} fontWeight={600} color={"gray.500"}>
                                           ₦{account?.amount}
                                        </Text>
                                    </Flex>
                                    <Stack>
                                    {
                                        (showInputForm?.includes(`checked${index}`)) ? 
                                        <></>
                                        :
                                        <Input
                                            fontSize={"14px"} 
                                            h={"34px"} 
                                            placeholder='Enter proposed amount' 
                                            type='number'
                                            value={formik.values?.accountApprovals[index]?.approvedAmount}
                                            name={`accountApprovals[${index}].approvedAmount`}
                                            onChange={formik.handleChange}
                                            // disabled={requiredAprovalRole === "RG" || requiredAprovalRole === "DOF"}
                                            disabled={requiredAprovalRole !== "AU"}
                                            onBlur={formik.handleBlur}
                                        />
                                    }
                                    <Checkbox 
                                    disabled={requiredAprovalRole !== "AU"}
                                    // disabled={requiredAprovalRole === "RG" || requiredAprovalRole === "DOF"}
                                    isChargeAccount
                                    onChange={(e) => {
                                        if(e.target.checked){
                                            setShowInputForm([...showInputForm, `checked${index}`]);
                                            formik.setFieldValue(`accountApprovals[${index}].accountNumber`, data?.accounts[index].accountNumber);
                                            formik.setFieldValue(`accountApprovals[${index}].approvedAmount`, data?.accounts[index].amount);
                                        }else{
                                            const removedItem = showInputForm.filter((item) => item !== `checked${index}`)
                                            setShowInputForm(removedItem);
                                        }
                                    }} 
                                    size={"sm"} 
                                    fontSize={"14px"} 
                                    color={"blue.500"}>
                                        Same as amount
                                    </Checkbox>
                                </Stack>
                                </Stack>
                            ))
                        }
                        <Divider />
                        <Flex justify={"space-between"} gap={5}>
                            <Text fontSize={"14px"} color={"gray.500"}>Total</Text>
                            <Text fontSize={"14px"} fontWeight={600} color={"gray.500"}>
                                {data?.amountInWords}
                            </Text>
                        </Flex>
                        <Divider />
                    </Stack>
                </Flex>
            </Stack>
        }
    </div>
  )
}

export default ExpenditureTable