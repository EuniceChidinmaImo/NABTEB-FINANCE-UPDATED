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
    Box,
    useDisclosure,
    Input,
    InputGroup,
    InputLeftElement,
    InputRightElement,
    Flex,
    Button,
    Icon,
    Heading,
    Tooltip,
    Stack,
    Card,
    CardHeader,
    CardBody
  } from "@chakra-ui/react";
  import { MdEditNote, MdOutlinePageview, MdAddCircleOutline } from "react-icons/md";
import { CgAddR, CgMoreO } from "react-icons/cg";
import BudgetItemModal from "../Modals/BudgetItemModal";
import { IoSearchOutline } from "react-icons/io5";
import { FiDownload, FiSearch, FiRefreshCw } from "react-icons/fi";
  
  const data = [
    {
        id: 1,
        BudgetType: "Operating",
        BudgetItem:"Revenue",
        ItemCode:"474995",
        AllocateBudget:"Admin",
    },
    {
        
        id: 2,
        BudgetType: "Operating",
        BudgetItem:"Revenue",
        ItemCode:"474995",
        AllocateBudget:"Admin",
    },
    {
      
        id: 3,
        BudgetType: "Operating",
        BudgetItem:"Revenue",
        ItemCode:"474995",
        AllocateBudget:"Admin",
    },
    {  
        id: 4,
        BudgetType: "Operating",
        BudgetItem:"Revenue",
        ItemCode:"474995",
        AllocateBudget:"Admin",
    },
  ];
  
  const BudgetItem = ({ openSuccessModal }) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    return (
      <>
      <Card boxShadow="sm" borderRadius="lg" overflow="hidden">
        <CardHeader 
          bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
          borderBottom="1px solid"
          borderColor="gray.100"
          p={4}
        >
          <Heading size="md" color="gray.700">Budget Item Managements</Heading>
        </CardHeader>
        <CardBody p={5}>
          <Flex 
            direction={{ base: "column", md: "row" }}
            justify="space-between" 
            align={{ base: "stretch", md: "flex-end" }}
            wrap="wrap"
            gap={3}
          >
            <Box w={{ base: "100%", md: "350px" }}>
              <InputGroup size="md">
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search budget items..."
                  borderRadius="md"
                  boxShadow="sm"
                  bg="white"
                  _hover={{ borderColor: "green.300" }}
                  _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                />
              </InputGroup>
            </Box>
            <Flex gap={3}>
              <Tooltip label="Create new budget item">
                <Button
                  leftIcon={<Icon as={MdAddCircleOutline} />}
                  onClick={onOpen}
                  bg="#98FFC3"
                  color="#0C1F4B"
                  _hover={{ bg: "#7deea9" }}
                  size="md"
                >
                  Create New Item
                </Button>
              </Tooltip>
              <Tooltip label="Export as CSV">
                <Button
                  leftIcon={<Icon as={FiDownload} />}
                  variant="outline"
                  colorScheme="green"
                  size="md"
                >
                  Export CSV
                </Button>
              </Tooltip>
            </Flex>
          </Flex>
        </CardBody>
      </Card>
      {/* <BudgetItemModal
        isMainOpen={isOpen}
        onMainClose={onClose}
        openSuccessModal={openSuccessModal}
      />
    </div> */}
        <TableContainer 
          mt={5}
          borderRadius="lg" 
          boxShadow="sm"
          bg="white"
          overflow="hidden"
          sx={{
            '&::-webkit-scrollbar': {
                width: '8px',
                height: '8px',
            },
            '&::-webkit-scrollbar-track': {
                background: '#f1f1f1',
                borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb': {
                background: '#c5e9d3',
                borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
                background: '#98FFC3',
            },
          }}
        >
          <Table variant="simple" colorScheme="green">
            <Thead>
              <Tr bg="linear-gradient(to right, #f0fdf4, #CAFFE099)" boxShadow="0 1px 2px rgba(0,0,0,0.05)">
                <Th py={4} color="gray.700" fontWeight="semibold">S/N</Th>
                <Th py={4} color="gray.700" fontWeight="semibold">Budget Type</Th>
                <Th py={4} color="gray.700" fontWeight="semibold">Budget Item</Th>
                <Th py={4} color="gray.700" fontWeight="semibold">Item Code</Th>
                <Th py={4} color="gray.700" fontWeight="semibold">Allocate Budget</Th>
                <Th py={4} color="gray.700" fontWeight="semibold" textAlign="center">Action</Th>
              </Tr>
            </Thead>
            <Tbody>
              {data?.map((e, index) => (
                <Tr 
                  key={e.id}
                  _hover={{ bg: "gray.50" }}
                  transition="background 0.2s"
                  borderBottom="1px solid"
                  borderColor="gray.100"
                  bg={index % 2 === 0 ? "white" : "gray.50"}
                >
                  <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                    {e.id}
                  </Td>
                  <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                    {e.BudgetType}
                  </Td>
                  <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                    {e.BudgetItem}
                  </Td>
                  <Td py={3} fontSize="14px" fontWeight="semibold" color="blue.600">
                    {e.ItemCode}
                  </Td>
                  <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                    {e.AllocateBudget}
                  </Td>
                  <Td textAlign="center">
                    <Menu>
                      <MenuButton 
                        p={2} 
                        borderRadius="full" 
                        _hover={{ bg: "gray.100" }}
                        transition="all 0.2s"
                      >
                        <CgMoreO className="w-5 h-5 text-gray-600" />
                      </MenuButton>
                      <MenuList 
                        shadow="lg" 
                        borderRadius="md" 
                        p={1}
                      >
                        <MenuItem 
                          icon={<MdOutlinePageview className="w-5 h-5 text-green-600" />}
                          _hover={{ bg: "green.50" }}
                          borderRadius="md"
                          py={2}
                        >
                          <Text fontWeight="medium">View Details</Text>
                        </MenuItem>
                        <MenuItem 
                          icon={<MdEditNote className="w-5 h-5 text-blue.600" />}
                          _hover={{ bg: "blue.50" }}
                          borderRadius="md" 
                          py={2}
                        >
                          <Text fontWeight="medium">Edit Item</Text>
                        </MenuItem>
                      </MenuList>
                    </Menu>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
        <BudgetItemModal
        isMainOpen={isOpen}
        onMainClose={onClose}
        openSuccessModal={openSuccessModal}
      />
      </>
    );
  };
  
  export default BudgetItem;
  