import { useEffect, useState } from "react";
import ExpenditureLayout from "../../Layout/ExpenditureLayout";
import {
  Box,
  Button,
  Flex,
  HStack,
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
} from "@chakra-ui/react";
import { FiLoader, FiSearch } from "react-icons/fi";
import { FaSquarePlus } from "react-icons/fa6";
import { RiDownload2Line } from "react-icons/ri";
import MenuLayout from "../../Layout/MenuLayout";
import { PiPencilSimpleLineLight } from "react-icons/pi";
import { CiWarning } from "react-icons/ci";
// import AddExpenditure from "../../Modals/AddExpenditure";
import { Menu } from "@headlessui/react";
import AlertModal from "../../Modals/AlertModal";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllExpenditures } from "../../redux/slices/expenditureSlice";
import EmptyComponent from "../../components/EmptyComponent";
// import EditExpenditure from "../../Modals/EditExpenditure";
import { deleteExpenditure } from "../../services/expenditureService";
import AssestExpenditureModal from "../../Modals/AssestExpenditureModal";
// import EditAssestExpenditure from "../../Modals/EditAssestExpenditure";
import { Link } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";

const AssestsExpenditure = () => {

  const toast = useToast();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({});
  const [id, setId] = useState("");
  const [search, setSearch] = useState("");
  const [editObj, setEditObj] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadloading, setDownloadLoading] = useState(false);
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { isOpen: isDeleteOpen,onClose: onDeleteClose, onOpen: onDeleteOpen,} = useDisclosure();
  const { isOpen: isEditOpen, onClose: onEditClose, onOpen: onEditOpen } = useDisclosure();
  // const {
  //   isOpen: isDeactiveOpen,
  //   onClose: onDeactiveClose,
  //   onOpen: onDeactiveOpen,
  // } = useDisclosure();

  const res = useSelector((state) => state.expenditure);

  useEffect(() => {
    dispatch(fetchAllExpenditures({type:1,search:""}));
  },[dispatch])

  const data = res?.expenditures?.returnedObject;

  const initiateEdit = (item) => {
    setEditObj(item);
    onEditOpen();
  }
  const initiateDelete = (i) => {
    setId(i);
    onDeleteOpen();
  }

  const HANDLE_DELETE = async () => {
    const response = await deleteExpenditure(id);
    if (response?.isSuccessful) {
      setLoading(false);
      toast({
        title: 'Successful',
        description: response?.message,
        status: 'success',
        duration: 2000,
        position: "top"
      })
      dispatch(fetchAllExpenditures({type:1,search:""}));
      onClose();
    } else {
      setLoading(false);
      toast({
        title: 'Failed.',
        description: response?.message,
        status: 'error',
        duration: 2000,
        position: "top"
      })
    }
  }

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
      dispatch(fetchAllExpenditures({type:1,search:""}));
    }
  };


  const handleSearch = async () => {
    dispatch(fetchAllExpenditures({type:1,search:search}));
  }

  return (
    <ExpenditureLayout>
      <Box py={3} px={6} bg={"white"}>
        <Text
          fontSize={"18px"}
          color={"green.700"}
          fontWeight={"semibold"}
          mb={4}
        >
          Expenditure Head Management
          <HStack>
            <Link
            to={'/expenditure-head-management'} 
            className='bg-[#347233] h-[35px] w-[100px] text-center text-white hover:bg-green-500 p-2 rounded'
            >
              Expense
            </Link>
            <Link 
            to={'/assest-expenditure'} 
            className='bg-[#347233] h-[35px] w-[100px] text-center text-white hover:bg-green-500 p-2 rounded'
            >
              Assests
            </Link>
            <Link 
            to={'/liability-expenditure'} 
            className='bg-[#347233] h-[35px] w-[100px] text-center text-white hover:bg-green-500 p-2 rounded'
            >
              Liability
            </Link>
          </HStack>
   
        </Text>
        <HStack justify={"space-between"}>
          <Flex align={"center"} className="border p-2 rounded">
            <input
              type="text"
              onChange={(e) => handleChange(e.target.value)}
              placeholder="search assest"
              className="border-0 outline-none placeholder:text-gray-400 bg-transparent"
            />
             <IoSearchOutline
              className="cursor-pointer"
              onClick={() => handleSearch()}
            />
          </Flex>
          <Flex gap={4}>
            <Button
               onClick={() => {
                setFormData({})
                onOpen()
              }}
              bg={"#98FFC3"}
              className="flex items-center gap-2"
            >
              <Text fontSize={"14px"} color={"gray.700"}>
                Create New Assests
              </Text>
              <Icon as={FaSquarePlus} w={5} h={5} />
            </Button>
            <Button
              isLoading={downloadloading}
              onClick={() => handleDownload()}
              className="flex items-center gap-2"
            >
              <Text fontSize={"14px"} color={"gray.700"}>
                Download CSV
              </Text>
              <Icon as={RiDownload2Line} w={5} h={5} />
            </Button>
          </Flex>
        </HStack>
      </Box>
      <Box mt={5}>
        {
          res?.loading ? (
          <div className="w-full h-[300px] flex flex-col items-center justify-center">
           <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
          </div>
          ) : data?.length === 0 ? 
            <EmptyComponent />
          : (
            <TableContainer mt={1}>
              <Table variant="simple">
                <Thead bg={"gray.50"}>
                  <Tr>
                    <Th>S/N</Th>
                    <Th>Heads</Th>
                    <Th>Account Code</Th>
                    <Th>Status</Th>
                    <Th isNumeric>Action</Th>
                  </Tr>
                </Thead>
                <Tbody bg={"white"}>
                {data?.map((e, index) => {
                  return (
                    <Tr key={e.id}>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {index + 1}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.accountName}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.accountNumber}
                      </Td>
                      <Td
                        fontSize={"14px"}
                        // color={e?.isActive ? "green.600" : "red.500"}
                        textTransform={"capitalize"}
                      >
                        {e?.type}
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
                          <Menu.Item>
                            <Flex
                              onClick={() => {
                                initiateDelete(e?.id);
                              }}
                              align={"center"}
                              gap={2}
                              px={4}
                              py={1.5}
                              cursor={"pointer"}
                              _hover={{ background: "gray.100" }}
                            >
                              <Icon
                                as={CiWarning}
                                w={4}
                                h={4}
                                color={"orange.500"}
                              />
                              <Text color={"gray.500"} fontSize={"14px"}>
                                Delete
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
          )
        }
      </Box>
      <AssestExpenditureModal isOpen={isOpen} onClose={onClose} formData={formData}/>
      {/* <EditAssestExpenditure isOpen={isEditOpen} onClose={onEditClose} data={editObj}/> */}
      <AlertModal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        heading={"Delete Expenditure"}
        content={"Are you sure you want to delete Expenditure?"}
        actionFn={HANDLE_DELETE}
      />
    </ExpenditureLayout>
  );
};

export default AssestsExpenditure;
