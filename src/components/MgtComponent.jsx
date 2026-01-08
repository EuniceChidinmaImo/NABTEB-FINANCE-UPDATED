import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useDisclosure,
  Tag,
  Stack,
  TagLabel,
  TagRightIcon,
  useToast,
  Badge,
  Box,
  Flex,
  Icon,
  IconButton,
  Tooltip,
  useColorModeValue
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { CgMoreO } from "react-icons/cg";
import { FiAlertTriangle, FiUserCheck, FiUserX, FiLock } from "react-icons/fi";
import AssignPermission from "../Modals/AssignPermission";
import { useDispatch, useSelector } from "react-redux";
import { fetchDivisions } from "../redux/slices/divisionSlice";
import { MdCancel } from "react-icons/md";
import AlertModal from "../Modals/AlertModal";
import { activateUser, deactivateUser, removeUserRole } from "../services/userService";
import { fetchUserList } from "../redux/slices/userSlice";

const MgtComponent = ({ head, data, hasAction }) => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [selectedId, setSelectedId] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [roleId, setRoleId] = useState("");
  const [userId, setUserId] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { isOpen: isOpenRemoveRole, 
    onClose: onCloseRemoveRole, 
    onOpen: onOpenRemoveRole 
  } = useDisclosure();
  const { isOpen: isOpenActivate, 
    onClose: onCloseActivate, 
    onOpen: onOpenActivate 
  } = useDisclosure();
  const { isOpen: isOpenDeActivate, 
    onClose: onCloseDeActivate, 
    onOpen: onOpenDeActivate 
  } = useDisclosure();
  
  // Visual colors
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
  const theadColor = useColorModeValue('green.600', 'green.400');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const actionBtnBg = useColorModeValue('gray.100', 'gray.700');
  
  const res = useSelector((state) => state.divisions);

  useEffect(() => {
    dispatch(fetchDivisions(''));
  }, [dispatch])

  const handleClick = (e) => {
    setSelectedItem(e);
    onOpen();
  };

  const handleRemove = (divisionId, roleId) => {
    setUserId(roleId);
    setRoleId(divisionId);
    onOpenRemoveRole();
  }
  
  const handleActivate = (id) => {
    onOpenActivate();
    setSelectedId(id)
  }

  const handleDeactivate = (id) => {
    onOpenDeActivate();
    setSelectedId(id)
  }

  const removeUserPermission = async () => {
    try {
      const response = await removeUserRole({"userId": userId, "divisionId" : roleId});
      if(response?.isSuccessful){
        toast({
          title: 'Role Removed',
          description: response.returnedObject || 'User permission has been removed successfully',
          status: 'success',
          duration: 3000,
          position: "top",
          isClosable: true,
          variant: 'solid'
        });
        dispatch(fetchUserList(''));
      } else {
        throw new Error(response?.returnedObject || 'Failed to remove role');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to remove user permission',
        status: 'error',
        duration: 3000,
        position: "top",
        isClosable: true
      });
    } finally {
      onCloseRemoveRole();
    }
  }

  const deactivateUserHandler = async () => {
    try {
      const response = await deactivateUser(selectedId);
      if(response?.isSuccessful){
        toast({
          title: 'User Deactivated',
          description: response.returnedObject || 'User has been deactivated successfully',
          status: 'success',
          duration: 3000,
          position: "top",
          isClosable: true,
          variant: 'solid'
        });
        dispatch(fetchUserList(''));
      } else {
        throw new Error(response?.returnedObject || 'Failed to deactivate user');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to deactivate user',
        status: 'error',
        duration: 3000,
        position: "top",
        isClosable: true
      });
    } finally {
      onCloseDeActivate();
    }
  } 

  const activateUserHandler = async () => {
    try {
      const response = await activateUser(selectedId);
      if(response?.isSuccessful){
        toast({
          title: 'User Activated',
          description: response.returnedObject || 'User has been activated successfully',
          status: 'success',
          duration: 3000,
          position: "top",
          isClosable: true,
          variant: 'solid'
        });
        dispatch(fetchUserList(''));
      } else {
        throw new Error(response?.returnedObject || 'Failed to activate user');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to activate user',
        status: 'error',
        duration: 3000,
        position: "top",
        isClosable: true
      });
    } finally {
      onCloseActivate();
    }
  } 

  const divisionData = res?.division?.returnedObject?.data;

  return (
    <>
      <Box 
        bg={tableRowBg} 
        borderRadius="lg" 
        boxShadow="sm" 
        overflow="hidden"
        borderColor={borderColor}
        borderWidth="1px"
        mb={6}
      >
        <TableContainer 
        minH="600px"
        sx={{
          '&::-webkit-scrollbar': {
            display: "none",
          },
        }}
        >
          <Table variant="simple" size="md">
            <Thead bg={tableHeadBg}>
              <Tr>
                {head?.map((h) => (
                  <Th
                    key={h.id}
                    color={theadColor}
                    fontWeight="semibold"
                    py={4}
                    fontSize="sm"
                  >
                    {h.title}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>
              {data && data.length > 0 ? (
                data.map((item, i) => {
                  return (
                    <Tr 
                      key={item?.id}
                      bg={i % 2 === 0 ? tableRowBg : tableHeadBg}
                      _hover={{ bg: tableRowHoverBg }}
                      transition="background-color 0.2s"
                    >
                      <Td fontSize="sm" color={textColor}>{i + 1}</Td>
                      <Td fontSize="sm" color={textColor} fontWeight="medium">{item?.ipsNumber}</Td>
                      <Td fontSize="sm" color={textColor} fontWeight="medium">{`${item?.firstName} ${item?.lastname}`}</Td>
                      <Td fontSize="sm" color={textColor}>{item?.email}</Td>
                      <Td fontSize="sm" color={textColor}>
                        <Badge colorScheme="purple" variant="subtle" px={2} py={1}>
                          {item?.roleString}
                        </Badge>
                      </Td>
                      <Td fontSize="sm">
                        <Stack direction="row" spacing={2} flexWrap="wrap">
                          {item?.userRoleDivisionDTOs?.length > 0 ? 
                            item?.userRoleDivisionDTOs?.map((role, index) => (
                              <Tag
                                key={index}
                                colorScheme="green" 
                                variant='subtle' 
                                size="sm"
                                borderRadius="full"
                                px={3}
                                py={1}
                                textTransform="capitalize"
                              >
                                <TagLabel fontWeight="medium">
                                  {role?.divisionName.toLowerCase()}
                                </TagLabel>
                                <TagRightIcon 
                                  as={MdCancel} 
                                  cursor="pointer"
                                  color="red.500"
                                  _hover={{ transform: "scale(1.2)" }}
                                  transition="transform 0.2s"
                                  onClick={() => handleRemove(role?.divisionId, item?.id)}
                                />
                              </Tag>
                            ))
                            : <Text fontSize="sm" color="gray.400" fontStyle="italic">No divisions assigned</Text>
                          }
                        </Stack>
                      </Td>
                      <Td>
                        <Badge 
                          colorScheme={item?.accountStatus === 1 ? "green" : "orange"}
                          variant="solid"
                          px={2}
                          py={1}
                          borderRadius="full"
                        >
                          {item?.accountStatus === 1 ? "Active" : "Deactivated"}
                        </Badge>
                      </Td>
                      {hasAction && (
                        <Td>
                          <Menu>
                            <Tooltip label="User Actions" placement="top">
                              <MenuButton
                                as={IconButton}
                                icon={<CgMoreO />}
                                variant="ghost"
                                colorScheme="gray"
                                size="sm"
                                borderRadius="full"
                                aria-label="User Actions"
                              />
                            </Tooltip>
                            <MenuList shadow="lg" borderRadius="md" py={2}>
                              <MenuItem 
                                onClick={() => handleClick(item)}
                                icon={<Icon as={FiLock} color="purple.500" />}
                                _hover={{ bg: 'purple.50' }}
                                borderRadius="md"
                                mx={1}
                                py={2}
                              >
                                <Text fontWeight="medium">Assign Permission</Text>
                              </MenuItem>
                              
                              {item?.accountStatus === 1 ? (
                                <MenuItem 
                                  onClick={() => handleDeactivate(item.id)}
                                  icon={<Icon as={FiUserX} color="orange.500" />}
                                  _hover={{ bg: 'orange.50' }}
                                  borderRadius="md"
                                  mx={1}
                                  py={2}
                                >
                                  <Text fontWeight="medium">Deactivate User</Text>
                                </MenuItem>
                              ) : (
                                <MenuItem 
                                  onClick={() => handleActivate(item.id)}
                                  icon={<Icon as={FiUserCheck} color="green.500" />}
                                  _hover={{ bg: 'green.50' }}
                                  borderRadius="md"
                                  mx={1}
                                  py={2}
                                >
                                  <Text fontWeight="medium">Activate User</Text>
                                </MenuItem>
                              )}
                            </MenuList>
                          </Menu>
                        </Td>
                      )}
                    </Tr>
                  );
                })
              ) : (
                <Tr>
                  <Td colSpan={head.length} textAlign="center" py={10}>
                    <Flex direction="column" align="center" justify="center">
                      <Icon as={FiAlertTriangle} boxSize={10} color="gray.400" mb={4} />
                      <Text color="gray.500" fontSize="lg" fontWeight="medium">No user data available</Text>
                      <Text color="gray.400" fontSize="sm" mt={2}>There are no users to display or your search returned no results</Text>
                    </Flex>
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>
      
      {/* Modals */}
      <AssignPermission
        isOpen={isOpen}
        onClose={onClose}
        selectedItem={selectedItem}
        data={divisionData}
      />
      <AlertModal 
        isOpen={isOpenRemoveRole}
        onClose={onCloseRemoveRole}
        actionFn={removeUserPermission}
        heading="Remove Division Access"
        content="Are you sure you want to remove this division access from the user? This action cannot be undone."
      />
      <AlertModal 
        isOpen={isOpenActivate}
        onClose={onCloseActivate}
        actionFn={activateUserHandler}
        heading="Activate User"
        content="Are you sure you want to activate this user? They will gain access to the system based on their assigned permissions."
      />
      <AlertModal 
        isOpen={isOpenDeActivate}
        onClose={onCloseDeActivate}
        actionFn={deactivateUserHandler}
        heading="Deactivate User"
        content="Are you sure you want to deactivate this user? They will lose access to the system until reactivated."
      />
    </>
  );
};

export default MgtComponent;
