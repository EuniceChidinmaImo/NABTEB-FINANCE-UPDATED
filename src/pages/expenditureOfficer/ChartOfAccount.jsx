import { useEffect, useState } from "react";
import ExpenditureLayout from "../../Layout/ExpenditureLayout";
import {
  Box,
  Button,
  Flex,
  Icon,
  Text,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
  Stack,
} from "@chakra-ui/react";
import { FiLoader } from "react-icons/fi";
import { FaSquarePlus } from "react-icons/fa6";
import { RiDownload2Line } from "react-icons/ri";
import MenuLayout from "../../Layout/MenuLayout";
import { PiPencilSimpleLineLight } from "react-icons/pi";
import AddExpenditure from "../../Modals/AddExpenditure";
import { Menu } from "@headlessui/react";
import AlertModal from "../../Modals/AlertModal";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllExpenditures } from "../../redux/slices/expenditureSlice";
import EmptyComponent from "../../components/EmptyComponent";
// import EditExpenditure from "../../Modals/EditExpenditure";
import { deleteExpenditure } from "../../services/expenditureService";
import { Link, useParams } from "react-router-dom";
import { expenditureDownloadService } from "../../services/expenditureDownloadService";
import { IoSearchOutline } from "react-icons/io5";
import { fetchAllAccountType, fetchAllExpensesType } from "../../redux/slices/expenseTypeSlice";

const EOchartOfAccount = () => {
  const toast = useToast();
  const dispatch = useDispatch();

  const { id } = useParams();
  const [formData, setFormData] = useState({});
  const [deleteId, setDeleteId] = useState("");
  const [editObj, setEditObj] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [downloadloading, setDownloadLoading] = useState(false);
  const {
    isOpen: isDeleteOpen,
    onClose: onDeleteClose,
    onOpen: onDeleteOpen,
  } = useDisclosure();
  const {
    isOpen: isEditOpen,
    onClose: onEditClose,
    onOpen: onEditOpen,
  } = useDisclosure();

  const res = useSelector((state) => state.expenditure);
  const responseType = useSelector((state) => state.expenseType);

  useEffect(() => {
    dispatch(fetchAllExpensesType());
    dispatch(fetchAllAccountType());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchAllExpenditures({type:id,search:""}));
  },[id])

  const data = res?.expenditures?.returnedObject;

  const initiateEdit = (item) => {
    setEditObj(item);
    onEditOpen();
  };
  const initiateDelete = (i) => {
    setDeleteId(i);
    onDeleteOpen();
  };

  const HANDLE_DELETE = async () => {
    const response = await deleteExpenditure(id);
    if (response?.isSuccessful) {
      setLoading(false);
      toast({
        title: "Successful",
        description: response?.message,
        status: "success",
        duration: 2000,
        position: "top",
      });
      dispatch(fetchAllExpenditures({type:0,search:""}));
      onClose();
    } else {
      setLoading(false);
      toast({
        title: "Failed.",
        description: response?.message,
        status: "error",
        duration: 2000,
        position: "top",
      });
    }
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    const response = await expenditureDownloadService("Expenditure");
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "expenditure.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloadLoading(false);
  };

  const handleChange = (value) => {
    if (value !== "") {
      setSearch(value);
    } else {
      setSearch("");
      dispatch(fetchAllExpenditures({type:0,search:""}));
    }
  };

  const handleSearch = async () => {
    dispatch(fetchAllExpenditures({type:0,search:search}));
  }

  const typeObject = responseType?.expensesType?.returnedObject;

  return (
    <ExpenditureLayout>
      <Box py={4} px={6} bg={"white"} borderRadius="md" boxShadow="sm">
        <Text fontSize={"20px"} color={"green.700"} fontWeight={"semibold"}>
          Chart of Account Management
        </Text>
        <Stack
          p={5} 
          borderRadius="md" 
          boxShadow="sm"
          background="linear-gradient(to right, #f0fdf4, #CAFFE099)"
          borderLeft="4px solid"
          borderColor="green.400"
          mt={5} 
          spacing={4}>
          <Flex 
            wrap="wrap" 
            gap={2} 
            mt={1}
          >
            {typeObject?.map((item, index) => (
              <Link
                key={index}
                to={`/expenditure-head-management/${item.value}`}
                className={`
                  flex items-center justify-center px-4 py-2 
                  rounded-md transition-all duration-200 
                  ${window.location.pathname.includes(`/expenditure-head-management/${item.value}`) 
                    ? 'bg-green-600 text-white font-medium' 
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                  }
                `}
              >
                {item.name}
              </Link>
            ))}
          </Flex>
          <Flex 
            direction={{ base: "column", md: "row" }} 
            justify="space-between"
            align={{ base: "stretch", md: "center" }}
            gap={4}
          >
            <Flex 
              align="center" 
              px={3}
              py={2}
              bg="white"
              borderWidth="1px"
              borderColor="gray.200"
              borderRadius="md"
              boxShadow="sm"
              _focusWithin={{
                borderColor: "green.300",
                boxShadow: "0 0 0 1px #98FFC3",
              }}
              flex={{ base: "1", md: "0 1 350px" }}
            >
              <input
                type="search"
                value={search}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Search chart of account..."
                className="border-0 outline-none placeholder:text-gray-400 bg-transparent w-full"
              />
              <Box 
                as="button"
                onClick={() => handleSearch()}
                p={1}
                borderRadius="md"
                _hover={{ bg: "gray.100" }}
              >
                <IoSearchOutline size={20} color="#4A5568" />
              </Box>
            </Flex>
            
            <Flex 
              gap={3} 
              flex={{ base: "1", md: "0 1 auto" }}
              direction={{ base: "column", sm: "row" }}
            >
              <Button
                onClick={() => {
                  setFormData({})
                  onOpen()
                }}
                bg="#98FFC3"
                color="#0C1F4B"
                _hover={{ bg: "#7deea9" }}
                leftIcon={<Icon as={FaSquarePlus} />}
                borderRadius="md"
                flex={{ base: "1", sm: "0 1 auto" }}
                px={4}
              >
                Create Account Code
              </Button>
              
              <Button
                isLoading={downloadloading}
                onClick={() => handleDownload()}
                variant="outline"
                borderColor="#98FFC3"
                color="#0C1F4B"
                _hover={{ bg: "#f0fdf4" }}
                leftIcon={<Icon as={RiDownload2Line} />}
                borderRadius="md"
                flex={{ base: "1", sm: "0 1 auto" }}
              >
                Export CSV
              </Button>
            </Flex>
          </Flex>
        </Stack>

      </Box>
      <Box mt={5}>
        {res?.loading ? (
          <div className="w-full h-[300px] flex flex-col items-center justify-center">
            <Icon as={FiLoader} w={6} h={6} className="animate-spin" />
          </div>
        ) : data?.length === 0 ? (
          <EmptyComponent />
        ) : (
          <Box borderRadius="md" overflow="hidden" boxShadow="sm">
            <TableContainer mt={1} minH={"500px"}>
              <Table variant="simple">
                <Thead bg={"gray.50"}>
                  <Tr>
                    <Th width="10%">S/N</Th>
                    <Th width="35%">Heads</Th>
                    <Th width="25%">Account Code</Th>
                    <Th width="20%">Account Type</Th>
                    <Th width="10%" isNumeric>Action</Th>
                  </Tr>
                </Thead>
                <Tbody bg={"white"}>
                  {data?.map((e, index) => {
                    return (
                      <Tr key={e.id} _hover={{ bg: "gray.50" }}>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {index + 1}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"} fontWeight="medium">
                          {e?.accountName}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          <Text as="span" px={2} py={1} bg="gray.100" borderRadius="md">
                            {e?.accountNumber}
                          </Text>
                        </Td>
                        <Td fontSize={"14px"} textTransform={"capitalize"}>
                          <Text 
                            as="span" 
                            px={2} 
                            py={1} 
                            borderRadius="full" 
                            bg={e?.accountType?.toLowerCase().includes('asset') ? 'blue.50' : 
                               e?.accountType?.toLowerCase().includes('liability') ? 'orange.50' : 
                               e?.accountType?.toLowerCase().includes('equity') ? 'purple.50' : 
                               e?.accountType?.toLowerCase().includes('expense') ? 'red.50' : 
                               e?.accountType?.toLowerCase().includes('revenue') ? 'green.50' : 'gray.50'}
                            color={e?.accountType?.toLowerCase().includes('asset') ? 'blue.600' : 
                                 e?.accountType?.toLowerCase().includes('liability') ? 'orange.600' : 
                                 e?.accountType?.toLowerCase().includes('equity') ? 'purple.600' : 
                                 e?.accountType?.toLowerCase().includes('expense') ? 'red.600' : 
                                 e?.accountType?.toLowerCase().includes('revenue') ? 'green.600' : 'gray.600'}
                            fontWeight="medium"
                            fontSize="13px"
                          >
                            {e?.accountType}
                          </Text>
                        </Td>
                        <Td isNumeric>
                          <MenuLayout>
                            <Menu.Item>
                              <Flex
                                onClick={() =>{
                                  setFormData(e);
                                  onOpen(e)
                                }}
                                align={"center"}
                                gap={2}
                                px={4}
                                py={1.5}
                                cursor={"pointer"}
                                _hover={{ background: "gray.100" }}
                              >
                                <Icon
                                  as={PiPencilSimpleLineLight}
                                  w={4}
                                  h={4}
                                  color={"gray.500"}
                                />
                                <Text color={"gray.500"} fontSize={"14px"}>
                                  Edit
                                </Text>
                              </Flex>
                            </Menu.Item>
                          </MenuLayout>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
      <AddExpenditure 
      isOpen={isOpen}
      onClose={onClose} 
      formData={formData}
      accountTypes={responseType?.accountType?.returnedObject}
      id={id}
      />
      {/* <EditExpenditure
        isOpen={isEditOpen}
        onClose={onEditClose}
        data={editObj}
      /> */}

      {/* <AlertModal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        heading={"Delete Expenditure"}
        content={"Are you sure you want to delete Expenditure?"}
        actionFn={HANDLE_DELETE}
      /> */}
    </ExpenditureLayout>
  );
};

export default EOchartOfAccount;
