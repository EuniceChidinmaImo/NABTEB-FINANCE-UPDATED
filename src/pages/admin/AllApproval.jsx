import { useEffect, useState } from 'react'
import DashboardLayout from '../../Layout/DashboardLayout'
import { 
    Button, 
    HStack, 
    Stack, 
    Text, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Th, 
    Thead, 
    Tr, 
    useDisclosure, 
    Icon 
} from '@chakra-ui/react'
import { FiDownload, FiLoader } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllApproval } from '../../redux/slices/approvalSlice'
import { classNames } from '../../utils/classVariable'
import ApprovalModal from '../../Modals/ApprovalModal'
import { CgAddR } from 'react-icons/cg'
import EmptyComponent from '../../components/EmptyComponent'

const AllApproval = () => {

    const dispatch = useDispatch();
    const [selectedItem, setSelectedItem] = useState('');
    const { isOpen, onOpen, onClose } = useDisclosure();
    const approvals = useSelector((state) => state.approvals);

    useEffect(() => {
        dispatch(fetchAllApproval());
    },[dispatch])

    const data = approvals?.approvals?.returnedObject;

    const OPEN_MODAL = (item) => {
        setSelectedItem(item);
        onOpen();
    }

  return (
    <DashboardLayout>
        <Stack bg={"white"} px={4} py={10}>
            <HStack justify={"space-between"}>
                <Text fontSize={"xl"} fontWeight={'bold'} color={"gray.600"}>All Approvals</Text>
                <HStack>
                    <Button bg={"green.300"} fontWeight={"normal"} w={"120px"} fontSize={'13px'} borderRadius={"2px"}>
                        Filter by
                        <CgAddR className="ml-3 w-10" />
                    </Button>
                    <Button fontSize={'13px'} borderRadius={"2px"} bg={"transparent"} w={"120px"} border={"1px solid #E3E6EB"}>
                        CSV
                        <FiDownload className="text-[#0C1F4B] ml-2" />
                    </Button>
                </HStack>
            </HStack>
        </Stack>
        {
            approvals?.loading ? 
            <div className="w-full h-[300px] flex flex-col items-center justify-center">
             <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
            </div>
            : data?.length === 0 ? 
              <EmptyComponent />
            : (
                <TableContainer mt={5}>
                    <Table variant='simple'>
                    <Thead bg={"gray.50"}>
                        <Tr>
                            <Th>Workflow Name</Th>
                            <Th>Date</Th>
                            <Th>Approver</Th>
                            <Th>Current Stage</Th>
                            <Th>Status</Th>
                            <Th>Requester</Th>
                            <Th isNumeric>Action</Th>
                        </Tr>
                    </Thead>
                    <Tbody bg={'white'}>
                        {
                            data?.map((e) => (
                                <Tr key={e.id}>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.workflowName}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.createdDate}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.requiredAprovalRole}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.currentStageName}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>
                                        <span className={classNames(
                                            e?.approvalStatus === "Pending" ?  
                                            "text-orange-500": e?.approvalStatus === "Approved" ? 
                                            "text-green-600": "text-red-600")}>
                                            {e?.approvalStatus}
                                        </span>
                                    </Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.requesterName}</Td>
                                    <Td textAlign={"center"}>
                                        <Button 
                                        onClick={() => OPEN_MODAL(e)} 
                                        colorScheme={
                                            e.approvalStatus === "Approved" ? "gray" :
                                            e?.approvalStatus === "Rejected" ? "red"
                                            : "green"} 
                                        fontSize={"14px"}>
                                            {
                                                e?.approvalStatus === "Approved" ? 
                                                "Reviewed": e?.approvalStatus === "Rejected" ? "Rejected" : "Review"
                                            }
                                        </Button>
                                    </Td>
                                </Tr>
                            ))
                        } 
                    </Tbody>
                    </Table>
                </TableContainer>
            )
        }
        <ApprovalModal 
        isOpen={isOpen}
        onClose={onClose}
        data={selectedItem}
        />
    </DashboardLayout>
  )
}

export default AllApproval