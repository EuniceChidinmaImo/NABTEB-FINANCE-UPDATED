import {
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
  useToast,
  useDisclosure,
  Flex,
  Badge,
  IconButton,
  Tooltip,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiLoader, FiEdit, FiMoreVertical, FiTrash2 } from "react-icons/fi";
import EmptyComponent from "./EmptyComponent";
import ApprovalEditModal from "../Modals/ApprovalEditModal";
import AlertModal from "../Modals/AlertModal";
import { deleteApproval } from "../services/approvalService";
import { fetchGetWorkFlow } from "../redux/slices/workflowSlice";

const ApprovalFlow = ({data, isLoading, allApprovalProcess, divisions}) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [selectedId, setSelectedId] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const { isOpen: isEditOpen, onClose: onEditClose, onOpen: onEditOpen } = useDisclosure();
  const { isOpen: isDeleteOpen, onClose: onDeleteClose, onOpen: onDeleteOpen } = useDisclosure();

  // Visual theme settings
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const POP_EDIT = (item) => {
    setSelectedItem(item);
    onEditOpen();
  }

  const POP_DELETE = (id) => {
    setSelectedId(id);
    onDeleteOpen();
  }

  const handleDelete = async () => {
    const res = await deleteApproval(selectedId);
    if(res?.isSuccessful){
      toast({
        title: 'Deleted Successful.',
        description: res.message,
        status: 'success',
        duration: 2000,
        position: "top"
      })
      dispatch(fetchGetWorkFlow(''));
      onDeleteClose();
    }else{
      toast({
        title: 'Error',
        description: res.message,
        status: 'error',
        duration: 2000,
        position: "top"
      }) 
    }
  }

  console.log("ApprovalFlow data:", data);

  return (
    <>
      {isLoading ? (
        <Flex justify="center" align="center" minH="400px" direction="column">
          <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
          <Text mt={2} color="gray.500">Loading workflow data...</Text>
        </Flex>
      ) : data?.length === 0 ? (
        <Box py={6}>
          <EmptyComponent />
        </Box>
      ) : (
        <TableContainer w="100%">
          <Table variant="simple" size="md" w="100%">
            <Thead bg={tableHeadBg}>
              <Tr>
                <Th fontSize="sm" color="gray.600">S/N</Th>
                <Th fontSize="sm" color="gray.600">Workflow Name</Th>
                <Th fontSize="sm" color="gray.600">Approval Level</Th>
                <Th fontSize="sm" color="gray.600">Description</Th>
                <Th fontSize="sm" color="gray.600">Role Assigned</Th>
                <Th fontSize="sm" color="gray.600">Status</Th>
                <Th isNumeric fontSize="sm" color="gray.600">Action</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data?.map((e, index) => (
                <Tr 
                  key={e.id}
                  bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                  _hover={{ bg: tableRowHoverBg }}
                  transition="background-color 0.2s"
                >
                  <Td fontSize="sm" color={textColor}>{index + 1}</Td>
                  <Td fontSize="sm" color={textColor} fontWeight="medium">{e?.workflowName}</Td>
                  <Td fontSize="sm" color={textColor} textAlign="center">
                    <Badge 
                      colorScheme="purple" 
                      variant="subtle" 
                      px={2} 
                      py={1} 
                      borderRadius="full"
                    >
                      {e?.approvalLevel}
                    </Badge>
                  </Td>
                  <Td fontSize="sm" color={textColor}>{e?.description}</Td>
                  <Td fontSize="sm" color={textColor} textAlign="center">
                    <Badge 
                      colorScheme="blue" 
                      variant="subtle" 
                      px={2} 
                      py={1} 
                      borderRadius="full"
                    >
                      {e?.roleAssigned}
                    </Badge>
                  </Td>
                  <Td fontSize="sm">
                    <Badge 
                      colorScheme={e?.status ? "green" : "orange"} 
                      variant="subtle" 
                      px={2} 
                      py={1} 
                      borderRadius="full"
                    >
                      {e?.status ? "Active" : "Deactivated"}
                    </Badge>
                  </Td>
                  <Td isNumeric>
                    <Menu>
                      <Tooltip label="More options">
                        <MenuButton
                          as={IconButton}
                          icon={<FiMoreVertical />}
                          variant="ghost"
                          size="sm"
                          colorScheme="gray"
                          _hover={{ bg: "gray.100" }}
                        />
                      </Tooltip>
                      <MenuList>
                        <MenuItem 
                          icon={<FiEdit color="#4299E1" />}
                          onClick={() => POP_EDIT(e)} 
                        >
                          Edit Workflow
                        </MenuItem>
                        <MenuItem 
                          icon={<FiTrash2 color="#E53E3E" />}
                          onClick={() => POP_DELETE(e?.id)}
                        >
                          Delete Workflow
                        </MenuItem>
                      </MenuList>
                    </Menu>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}
      <ApprovalEditModal 
        isOpen={isEditOpen}
        onClose={onEditClose}
        data={selectedItem}
        allApprovalProcess={allApprovalProcess}
        divisions={divisions}
      />

      <AlertModal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        heading={"Delete Workflow"}
        content={"Are you sure you want to delete this approval workflow?"}
        actionFn={handleDelete}
      />
    </>
  );
}

export default ApprovalFlow;
