import React, { useState } from "react";
import {
  Button,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Menu,
  useDisclosure,
  MenuButton,
  MenuList,
  MenuItem,
  Image,
  Stack,
  useToast,
  Icon,
  Badge,
  IconButton,
  Tooltip,
  Box,
  useColorModeValue,
  Flex,
} from "@chakra-ui/react";
import questionMark from '../Assets/questionmark.svg';
import { FiAlertTriangle, FiEdit, FiMoreVertical, FiCheckCircle, FiXCircle } from "react-icons/fi";
import CustomModal from "../Modals/CustomModal";
import { useNavigate } from "react-router-dom";
import EditDivision from "../Modals/EditDivision";
import { deactivateDivision } from "../services/divisionService";
import { useDispatch } from "react-redux";
import { fetchDivisions } from "../redux/slices/divisionSlice";

const Division = ({ data }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { isOpen: isEditOpen, onClose: onEditClose, onOpen: onEditOpen } = useDisclosure();

  // Visual theme settings
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const openModal = (id) => {
    setSelectedId(id);
    onOpen();
  }

  const openEditModal = (item) => {
    setSelectedItem(item);
    onEditOpen();
  }

  const handleDeactive = async () => {
    setLoading(true);
    const res = await deactivateDivision(selectedId);
    if(res?.isSuccessful){
      toast({
        title: 'Successful.',
        description: res.returnedObject,
        status: 'success',
        duration: 2000,
        position: "top"
      })
      dispatch(fetchDivisions(''));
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
    <>
      <TableContainer w="100%">
        <Table variant="simple" size="md" w="100%">
          <Thead bg={tableHeadBg}>
            <Tr>
              <Th fontSize="sm" color="gray.600">S/N</Th>
              <Th fontSize="sm" color="gray.600">Division Name</Th>
              <Th fontSize="sm" color="gray.600">Division Code</Th>
              <Th fontSize="sm" color="gray.600">Status</Th>
              <Th isNumeric fontSize="sm" color="gray.600">Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data?.map((e, index) => (
              <Tr 
                key={index}
                bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                _hover={{ bg: tableRowHoverBg }}
                transition="background-color 0.2s"
              >
                <Td fontSize="sm" color={textColor}>{index + 1}</Td>
                <Td fontSize="sm" color={textColor} fontWeight="medium">{e?.name}</Td>
                <Td fontSize="sm">
                  <Badge colorScheme="purple" variant="subtle" px={2} py={1}>
                    {e?.code}
                  </Badge>
                </Td>
                <Td fontSize="sm">
                  <Badge 
                    colorScheme={e?.isActive ? "green" : "orange"} 
                    variant="subtle" 
                    px={2} 
                    py={1} 
                    borderRadius="full"
                  >
                    {e?.isActive ? "Active" : "Deactivated"}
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
                        onClick={() => navigate(`/division/${e.id}`)}
                      >
                        Edit Division
                      </MenuItem>
                      {e?.isActive ? (
                        <MenuItem 
                          icon={<FiXCircle color="#ED8936" />}
                          onClick={() => openModal(e?.id)}
                        >
                          Deactivate Division
                        </MenuItem>
                      ) : (
                        <MenuItem 
                          icon={<FiCheckCircle color="#48BB78" />}
                          onClick={() => navigate(`/division/${e.id}`)}
                        >
                          Activate Division
                        </MenuItem>
                      )}
                    </MenuList>
                  </Menu>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
      <CustomModal isOpen={isOpen} onClose={onClose}>
        <Image src={questionMark} mx={"auto"}/>
        <Stack gap={3}>
          <Text fontSize={"x-large"} fontWeight={"semibold"} textAlign={"center"}>Deactivate Division?</Text>
          <Text fontSize={"14px"} textAlign={"center"}>Are you sure you want to deactivate this division?</Text>
          <Button 
            isLoading={loading} 
            onClick={() => handleDeactive()} 
            w={"full"} 
            colorScheme="green"
            mt={5}
          >
            Confirm
          </Button>
        </Stack>
      </CustomModal>
      <EditDivision 
        isMainOpen={isEditOpen}
        onMainClose={onEditClose}
        data={selectedItem}
      />
    </>
  );
};

export default Division;
