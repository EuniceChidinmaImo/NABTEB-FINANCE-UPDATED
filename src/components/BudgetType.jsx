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
  useDisclosure,
  Stack,
  Icon,
  Box,
  Flex,
  Button,
  InputGroup,
  Input,
  InputRightElement,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Tooltip,
} from "@chakra-ui/react";
import { MdEditNote, MdAddCircleOutline } from "react-icons/md";
import { CgMoreO } from "react-icons/cg";
import { FiLoader, FiSearch, FiDownload, FiRefreshCw } from "react-icons/fi";
import BudgetTypeModal from "../Modals/BudgetTypeModal";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchActiveRevenueSource } from "../redux/slices/revenueSourceSlice";
import { fetchAllExpenditures } from "../redux/slices/expenditureSlice";
import { fetchBugetCategory } from "../redux/slices/budgetCategorySlice";
import EmptyComponent from "./EmptyComponent";
import { fetchAllBugdets } from "../redux/slices/budgetSlice";
import { fetchAllBugdetItem } from "../redux/slices/budgetItemSlice";
import PaginationControlBtn from "./Pagination";
import { usePaginate } from "../redux/slices/usePaginate";
import { budgetItemDownloadCsv } from "../services/budgetItemDownload";
import EditBudgetItem from "../Modals/EditBudgetItem";
import AddRevenue from "../Modals/AddRevenue";
import { fetchAllChartAccounts } from "../redux/slices/chartofAccountSlice";
import { FaSquarePlus } from "react-icons/fa6";
import AddExpenditure from "../Modals/AddExpenditure";
import { fetchAllAccountType } from "../redux/slices/expenseTypeSlice";
import UpdateBudgetAmount from "../Modals/UpdateBudgetAmount";

const BudgetType = () => {
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState();
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({});
  const [downloadloading, setDownloadLoading] = useState(false);
  const [pagePage, setPagePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [pagination, setPagination] = useState({
    nextPage: null,
    prevPage: null,
    total: 0,
  });
  
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isEditOpen, 
    onClose: onEditClose, 
    onOpen: onEditOpen
  } = useDisclosure();
  const {
    isOpen: revenueOpen, 
    onClose: onRevenueClose, 
    onOpen: onRevenueOpen
  } = useDisclosure();
  const {
    isOpen: isExpenditureOpen, 
    onClose: onExpenditureClose, 
    onOpen: onExpenditureOpen
  } = useDisclosure();
  const {
    isOpen: isOpenAmount, 
    onClose: onAmountClose, 
    onOpen: onAmountOpen
  } = useDisclosure();

  const res = useSelector((state) => state.budgets);
  const resRevenue = useSelector((state) => state.revenueSource);
  const resExpense = useSelector((state) => state.expenditure);
  const responseType = useSelector((state) => state.expenseType);
  const resCategories = useSelector((state) => state.budgetCategory);
  const resBudgetItems = useSelector((state) => state.budgetItems);  
  const responseAccount = useSelector((state) => state.chartOfAccount);

  const accountData = responseAccount?.accounts?.returnedObject;
  const accountTypeData = responseType?.accountType?.returnedObject;
  
  useEffect(() => {
    dispatch(
      fetchAllBugdets({
        pageNumber: pagePage,
        pageLimit: pageLimit, 
        searchTerm:search
      })
    );
    dispatch(fetchActiveRevenueSource());
    dispatch(fetchAllChartAccounts());
    dispatch(fetchAllAccountType());
    dispatch(fetchAllExpenditures({ type: 0, search: "" }));
    dispatch(fetchBugetCategory());
    dispatch(fetchAllBugdetItem());
  }, [dispatch, pagePage]);

  useEffect(() => {
    if (res) {
      const records = res?.budgets?.returnedObject;
      setData(records?.data);
      setPagination({
        nextPage: records?.hasNextPage && records?.currentPage + 1,
        prevPage: records?.hasPreviousPage && records?.currentPage - 1,
        total: records?.totalCount,
      });
    }
  }, [res]);

  const handleNextPage = () => {
    if (pagination?.nextPage) {
      setPagePage(pagination?.nextPage);
    }
  };

  const handlePreviousPage = () => {
    if (pagination?.prevPage) {
      setPagePage(pagination?.prevPage);
    }
  };

  const { getPaginationInfo } = usePaginate({
    page: pagePage,
    total: pagination?.total,
    limit: pageLimit,
  });

  const handleChange = (value) => {
    if (value !== "") {
      setSearch(value);
    } else {
      setSearch("");
    }
  };

  const handleSearch = async () => {
    dispatch(fetchAllBugdets({ pageNumber: pagePage,
      pageLimit: pageLimit, searchTerm:search}
    ));
  };
  
  const handleDownload = async () => {
    setDownloadLoading(true);
    const response = await budgetItemDownloadCsv('BudgetItem');
    const url = window.URL.createObjectURL(new Blob([response])) 
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', "budgetItem.csv")
    document.body.appendChild(link)
    link.click()
    link.remove()
    setDownloadLoading(false);
  }

  const allBudgets = res?.budgets?.returnedObject?.data;
  const allRevenue = resRevenue?.activeRevenueSource?.returnedObject;
  const allExpenditure = resExpense?.expenditures?.returnedObject;
  const allBudgetcatories = resCategories?.budget_category?.returnedObject;
  
  const POP_EDIT = (item) => {
    setSelectedItem(item);
    onEditOpen();
  }

  return (
    <Stack>
      <Card boxShadow="sm" borderRadius="lg" overflow="hidden">
        <CardHeader 
          bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
          borderBottom="1px solid"
          borderColor="gray.100"
          p={4}
        >
          <Flex justify="space-between" align="center">
            <Heading size="md" color="gray.700">Budget Type Management</Heading>
            <Flex
              gap={3}
              align="center"
            >
              <Button 
                leftIcon={<FaSquarePlus />}   
                bg="#98FFC3"
                color="#0C1F4B"
                _hover={{ bg: "#7deea9" }}
                variant="solid"
                size="md"
                onClick={onRevenueOpen}
              >
                Add Revenue Source
              </Button>
              <Button
                onClick={() => {
                  setFormData({})
                  onExpenditureOpen()
                }}
                bg="#98FFC3"
                color="#0C1F4B"
                _hover={{ bg: "#7deea9" }}
                leftIcon={<Icon as={FaSquarePlus} />}
                borderRadius="md"
                flex={{ base: "1", sm: "0 1 auto" }}
                px={4}
              >
                Add Expenditure
              </Button>
            </Flex>
          </Flex>
        </CardHeader>
        <CardBody p={5}>
          <Flex 
            direction={{ base: "column", md: "row" }}
            justify="space-between" 
            align={{ base: "stretch", md: "flex-end" }}
            wrap="wrap"
            gap={3}
            mb={2}
          >
            <Box w={{ base: "100%", md: "350px" }}>
              <InputGroup size="md">
                <Input
                  value={search}
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder="Search by budget line"
                  borderRadius="md"
                  boxShadow="sm"
                  bg="white"
                  _hover={{ borderColor: "green.300" }}
                  _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                />
                <InputRightElement>
                  {search ? (
                    <Icon 
                      as={FiRefreshCw} 
                      color="gray.400" 
                      cursor="pointer" 
                      onClick={() => {
                        setSearch("");
                        dispatch(fetchAllBugdets({
                          pageNumber: 1,
                          pageLimit: pageLimit, 
                          searchTerm: ""
                        }));
                      }}
                      _hover={{ color: "gray.600" }}
                    />
                  ) : (
                    <Icon 
                      as={FiSearch} 
                      color="gray.400" 
                      cursor="pointer"
                      onClick={handleSearch}
                      _hover={{ color: "gray.600" }}
                    />
                  )}
                </InputRightElement>
              </InputGroup>
            </Box>
            <Flex gap={3}>
              <Tooltip label="Add new budget type">
                <Button
                  leftIcon={<Icon as={MdAddCircleOutline} />}
                  onClick={onOpen}
                  bg="#98FFC3"
                  color="#0C1F4B"
                  _hover={{ bg: "#7deea9" }}
                  size="md"
                >
                  Add Budget Type
                </Button>
              </Tooltip>
              <Tooltip label="Download CSV">
                <Button
                  leftIcon={<Icon as={FiDownload} />}
                  onClick={handleDownload}
                  isLoading={downloadloading}
                  variant="outline"
                  colorScheme="green"
                  size="md"
                >
                  Download CSV
                </Button>
              </Tooltip>
            </Flex>
          </Flex>
        </CardBody>
      </Card>
      {res?.loading ? (
        <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        height="300px" 
        bg="white" 
        borderRadius="md" 
        boxShadow="sm" 
        mt={4}
        >
          <Flex direction="column" align="center">
            <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" mb={3} />
            <Text color="gray.500">Loading budget types...</Text>
          </Flex>
        </Box>
      ) : data?.length === 0 ? (
        <Box bg="white" p={8} borderRadius="lg" boxShadow="sm" mt={4}>
          <EmptyComponent />
          <Text mt={4} textAlign="center" color="gray.500">
            No budget types found. Try adjusting your search criteria.
          </Text>
        </Box>
      ) : (
        <Box>
          <Flex mt={5} justify={"end"}>
            <PaginationControlBtn
              pagination={pagination}
              handlePreviousPage={handlePreviousPage}
              handleNextPage={handleNextPage}
              getPaginationInfo={getPaginationInfo}
              setPagePage={setPagePage}
              pageLimit={pageLimit}
            />
          </Flex>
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
              <Thead bg="linear-gradient(to right, #f0fdf4, #CAFFE099)" boxShadow="0 1px 2px rgba(0,0,0,0.05)">
                <Tr>
                  <Th py={4} color="gray.700" fontWeight="semibold">S/N</Th>
                  <Th py={4} color="gray.700" fontWeight="semibold">Budget Line</Th>
                  <Th py={4} color="gray.700" fontWeight="semibold">Budget Name</Th>
                  <Th py={4} color="gray.700" fontWeight="semibold">Budget Type</Th>
                  <Th py={4} color="gray.700" fontWeight="semibold">Account Number</Th>
                  <Th py={4} color="gray.700" fontWeight="semibold" textAlign="center">Action</Th>
                </Tr>
              </Thead>
              <Tbody bg={"white"}>
                {allBudgets?.map((e, index) => {
                  const serialNumber = pagePage > 1 ? (pagePage - 1) * pageLimit + index + 1 : index + 1;
                  return(
                  <Tr 
                    key={e.id}
                    _hover={{ bg: "gray.50" }}
                    transition="background 0.2s"
                    borderBottom="1px solid"
                    borderColor="gray.100"
                    bg={index % 2 === 0 ? "white" : "gray.50"}
                  >
                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                      {serialNumber}
                    </Td>
                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                      {e?.category}
                    </Td>
                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                      {e?.budgetName}
                    </Td>
                    <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                      {e?.budgetType}
                    </Td>
                    <Td py={3} fontSize="14px" fontWeight="semibold" color="blue.600">
                      {e?.budgetCode}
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
                        <MenuList shadow="lg" borderRadius="md" p={1}>
                          <MenuItem  
                            onClick={() =>{
                              setSelectedItem(e);
                              onAmountOpen();
                            }}
                            icon={<MdEditNote className="w-5 h-5 text-blue-600" />}
                            _hover={{ bg: "blue.50" }}
                            borderRadius="md"
                            py={2}
                          >
                            <Text fontWeight="medium">Update Amount</Text>
                          </MenuItem>
                          <MenuItem  
                            onClick={() => POP_EDIT(e)}
                            icon={<MdEditNote className="w-5 h-5 text-blue-600" />}
                            _hover={{ bg: "blue.50" }}
                            borderRadius="md"
                            py={2}
                          >
                            <Text fontWeight="medium">Edit Budget</Text>
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </Td>
                  </Tr>
                )})}
              </Tbody>
            </Table>
          </TableContainer>
        </Box>
      )}
      <BudgetTypeModal
        isMainOpen={isOpen}
        onMainClose={onClose}
        revenue={allRevenue}
        expenditure={allExpenditure}
        budgetCategory={allBudgetcatories}
        accountTypes={accountTypeData}
      />
      <EditBudgetItem
        isOpen={isEditOpen}
        onClose={onEditClose}
        selectedItem={selectedItem}
        revenue={allRevenue}
        expenditure={allExpenditure}
        accountTypes={accountTypeData}
      />

      <UpdateBudgetAmount 
      isOpen={isOpenAmount}
      onClose={onAmountClose}
      selectedItem={selectedItem}
      />

      <AddRevenue 
        isOpen={revenueOpen}
        onClose={onRevenueClose}
        accounts={accountData}
      />

      <AddExpenditure 
      isOpen={isExpenditureOpen}
      onClose={onExpenditureClose} 
      formData={formData}
      accountTypes={accountTypeData}
      id={0}
      />

    </Stack>
  );
};

export default BudgetType;
