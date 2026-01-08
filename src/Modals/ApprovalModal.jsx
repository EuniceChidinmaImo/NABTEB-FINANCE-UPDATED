import { useFormik } from 'formik';
import CustomModal from './CustomModal'
import { 
    Box, 
    Button, 
    HStack,
    Stack, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Text, 
    Textarea,
    Th, 
    Thead, 
    Tr, 
    useToast 
} from '@chakra-ui/react'
import { useState } from 'react';
import * as Yup from "yup";
import { processApproval } from '../services/approvalService';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllApproval } from '../redux/slices/approvalSlice';
import { formatDateString } from '../utils/formatdate';
import ExpenditureTable from '../pages/expenditureOfficer/ApprovalDetails/ExpenditureTable';
import ApprovalTable from '../pages/RevenueOfficer/ApprovalTable';
import CashbookTable from '../pages/RevenueOfficer/CashbookTable';
import JournalTable from '../pages/RevenueOfficer/JournalTable';

const ApprovalModal = ({ isOpen, onClose, data, pagePage, pageLimit, type, status }) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const user = useSelector((state) => state.auth.user);

    const [approval, setApproval] = useState([]);

    const renderApprovalDetails = (view) => {
        switch (view) {
            case 'Expenditure':
                return <ExpenditureTable 
                    data={data?.approvalDetails} 
                    requiredAprovalRole={data?.requiredAprovalRole} 
                    setApproval={setApproval}
                />
            case 'VERIFYCASHBOOK':
                return <CashbookTable data={data?.approvalDetails}/>
            case 'PAYMENTCONFIRMATION':
                return <ApprovalTable data={data?.approvalDetails}/>
            case 'JOURNALREPORT':
                return <JournalTable data={data?.approvalDetails}/>
            case 'VOUCHINGAPPROVAL':
                return <ExpenditureTable 
                data={data?.approvalDetails} 
                requiredAprovalRole={data?.requiredAprovalRole} 
                setApproval={setApproval}
                />
            default:
                console.log('Route not recognized.');
                break;
        }
    }

    const formik = useFormik({
        initialValues: {
          comment: "",
        },
        validationSchema: Yup.object({
          comment: Yup.string().required("Required"),
        }),
        onSubmit: async (values) => {
          setLoading(true);
          const formdata = {
            "approvalId": data?.id,
            "approverRole": data?.requiredAprovalRole,
            "isApproved": true,
            "comment": values.comment,
            "approverId": user?.id,
            "accountApprovals": type === "Expenditure" ? approval?.accountApprovals : null,
          }
        
          const res = await processApproval(formdata);
          if(res?.isSuccessful){
            toast({
              title: 'Created Successful.',
              description: res.message,
              status: 'success',
              duration: 2000,
              position: "top"
            })
            dispatch(
                fetchAllApproval(
                {
                    page: pagePage, 
                    limit: pageLimit,
                    status: status,
                    name: "",
                }
            ));
            formik.resetForm();
            setLoading(false);
            onClose();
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

    const DeclineApproval = async () => {
        if(formik.values.comment === ""){
            return formik.setFieldError("comment", "Enter comment")
        }
        const formdata = {
            "approvalId": data?.id,
            "approverRole": data?.requiredAprovalRole,
            "isApproved": false,
            "comment": formik.values.comment,
            "approverId": user?.id
        }
        
        const res = await processApproval(formdata);
        if(res?.isSuccessful){
            toast({
                title: 'Successful.',
                description: res.message,
                status: 'success',
                duration: 2000,
                position: "top"
            })
            dispatch(fetchAllApproval());
            formik.resetForm();
            setLoading(false);
            onClose();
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

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} size='2xl'>
        <Text fontSize={"large"} fontWeight={"bold"} color={"gray.600"}>{data?.workflowName}</Text>
        <Box mt={3} bg={"green.100"} p={4}>
            <Text>Details</Text>
        </Box>
        <form onSubmit={formik.handleSubmit}>
            <Stack gap={8} mt={6}>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>Name of Requester:</Text>
                    <Text color={"gray.500"} fontSize={"15px"}>{data?.requesterName}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>WorkFlow Name:</Text>
                    <Text color={"gray.500"} fontSize={"15px"}>{data?.workflowName}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>WorkFlow Process:</Text>
                    <Text color={"gray.500"} fontSize={"13px"}>{data?.workflowProcess}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>Description:</Text>
                    <Text color={"gray.500"} fontSize={"13px"}>{data?.description}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>Approval Flow:</Text>
                    <Text color={"gray.500"} fontSize={"13px"}>{data?.requiredAprovalRole}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>Current Stage:</Text>
                    <Text color={"gray.500"} fontSize={"15px"}>{data?.currentStageName}</Text>
                </HStack>
                <HStack gap={5}>
                    <Text w={"170px"} fontSize={"15px"} fontWeight={"semibold"} color={"gray.500"}>Status:</Text>
                    <Text fontSize={"15px"} color={data?.approvalStatus === "Approved" ? "green.500": "orange.500"}>
                        {data?.approvalStatus}
                    </Text>
                </HStack>
                {renderApprovalDetails(type)}
                <Stack>
                    <Text w={"170px"} fontWeight={"semibold"} color={"gray.500"}>Comment:</Text>
                    <Textarea 
                    name='comment' 
                    onChange={formik.handleChange} 
                    onBlur={formik.handleBlur} 
                    value={formik.values.comment}/>
                    {formik.touched.comment && formik.errors.comment ? (
                        <div className='text-sm mt-1 text-red-500'>{formik.errors.comment}</div>
                    ) : null}
                </Stack>
                {
                    data?.approvalActions?.length > 0 &&
                    <TableContainer mt={5}>
                        <Table variant="simple">
                        <Thead bg={"gray.50"}>
                            <Tr>
                            <Th>Action Date</Th>
                            <Th>Name of approval</Th>
                            <Th>Level Approved</Th>
                            <Th>Approval For</Th>
                            <Th>Action Performed</Th>
                            <Th>Comment</Th>
                            </Tr>
                        </Thead>
                        <Tbody bg={"white"}>
                            {data?.approvalActions?.map((e, index) => {
                                const renderDate = formatDateString(e?.actionDate)
                            return(
                                <Tr key={index}>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                    {renderDate}
                                    </Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                    {e?.nameOfApprover}
                                    </Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                    {e?.levelApproved}
                                    </Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                    {e?.approvalFor}
                                    </Td>
                                    <Td 
                                    fontSize={"14px"} 
                                    color={e?.actionPerformed === "Approved" ? "green.700" : "red.500"} 
                                    textAlign={"center"}>
                                    {e?.actionPerformed}
                                    </Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                    {e?.comment}
                                    </Td>
                                </Tr>
                            )})}
                        </Tbody>
                        </Table>
                    </TableContainer>
                }
            </Stack>
            {
                (data?.approvalStatus === 'Approved' || data?.approvalStatus === "Rejected") ?
                <Stack mt={6}>
                    <Button 
                    w={"100%"} 
                    bg={"transparent"}
                    border={"1px solid red"} 
                    onClick={onClose}
                    _hover={{background: "red.500", color: "white"}}
                    color={"red.500"}>
                        Close
                    </Button>
                </Stack>
                :
                <Stack mt={6}>
                    <HStack gap={3}>
                        <Button 
                        flex={1}
                        isLoading={loading}
                        type='submit'
                        bg={"green.600"}
                        color={"white"}
                        _hover={{bg: "green.500"}}
                        >
                            Approve
                        </Button>
                        {
                            // type !== 'Expenditure' && 
                            <Button 
                            w={"150px"} 
                            bg={"transparent"}
                            border={"1px solid red"} 
                            onClick={() => DeclineApproval()}
                            _hover={{background: "red.500", color: "white"}}
                            color={"red.500"}>
                                Decline
                            </Button>
                        }
                    </HStack>
                </Stack>
            }
        </form>
    </CustomModal>
  )
}

export default ApprovalModal