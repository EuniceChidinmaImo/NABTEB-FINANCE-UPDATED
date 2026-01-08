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
  Stack,
  Icon,
  Flex,
  Button,
  InputGroup,
  Input,
  Heading,
  Tooltip,
  useDisclosure,
  IconButton,
  Card,
  CardHeader,
  CardBody,
  InputRightElement,
} from "@chakra-ui/react";
import { MdEditNote, MdAdd } from "react-icons/md";
import { CgMoreO } from "react-icons/cg";
import { MdDelete } from "react-icons/md";
import { FiLoader, FiSearch, FiDownload, FiRefreshCw } from "react-icons/fi";
import EmptyComponent from "./EmptyComponent";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usePaginate } from "../redux/slices/usePaginate";
import { fetchBudgetAllocation } from "../redux/slices/budgetAllocationSlice";
import { budgetAllocateDownloadCsv } from "../services/budgetAllocateDownload";

const BudgetAllocate = () => {
  const dispatch = useDispatch();
  const [pagePage, setPagePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(20);
  const [downloadloading, setDownloadLoading] = useState(false);
  const [search, setSearch] = useState ("");
  const [pagination, setPagination] = useState({
    nextPage: null,
    prevPage: null,
    total: 0,
  });
  const res = useSelector((state) => state.budgetAllocation);
  const { isOpen, onOpen, onClose } = useDisclosure();
 
  useEffect(() => {
    dispatch(fetchBudgetAllocation({ 
      pageNumber: pagePage,
      pageLimit: pageLimit, 
      searchTerm: search
    }));
  },[dispatch,pagePage]);
 
  useEffect(() => {
    if (res) {
      const records = res?.budgetAllocation?.returnedObject;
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

  const handleSearch = () => {
    setPagePage(1);
    dispatch(fetchBudgetAllocation({ 
      pageNumber: 1,
      pageLimit: pageLimit, 
      searchTerm: search
    }));
  };

  // Handle pressing Enter key in search box
  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleClearSearch = () => {
    setSearch("");
    setPagePage(1);
    dispatch(fetchBudgetAllocation({ 
      pageNumber: 1,
      pageLimit: pageLimit, 
      searchTerm: ""
    }));
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    try {
      const response = await budgetAllocateDownloadCsv('BudgetAllocation');
      const url = window.URL.createObjectURL(new Blob([response])) 
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', "BudgetAllocation.csv")
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      console.error("Error downloading CSV:", error);
    } finally {
      setDownloadLoading(false);
    }
  };

  const data = res?.budgetAllocation?.returnedObject;

  return (
    <Stack spacing={4}>
      <Card boxShadow="sm" borderRadius="lg" overflow="hidden">
        <CardHeader 
          bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
          borderBottom="1px solid"
          borderColor="gray.100"
          p={4}
        >
          <Flex justify="space-between" align="center">
            <Heading size="md" color="gray.700">Budget Allocation</Heading>
            <Tooltip label="Add new budget allocation">
              <IconButton
                icon={<MdAdd />}
                colorScheme="green"
                size="sm"
                borderRadius="full"
                aria-label="Add new budget allocation"
                onClick={onOpen}
              />
            </Tooltip>
          </Flex>
        </CardHeader>
        <CardBody p={5}>
          <Flex 
            direction={{ base: "column", md: "row" }}
            justify="space-between" 
            align={{ base: "stretch", md: "flex-end" }}
            wrap="wrap"
            gap={3}
            mb={4}
          >
            <Box w={{ base: "100%", md: "350px" }}>
              <InputGroup size="md">
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={handleSearchKeyPress}
                  placeholder="Search by budget type or category"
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
                      onClick={handleClearSearch}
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
              <Tooltip label="Download as CSV">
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
        <Box display="flex" justifyContent="center" alignItems="center" height="300px" bg="white" borderRadius="md">
          <Flex direction="column" align="center">
            <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" mb={3} />
            <Text color="gray.500">Loading budget allocations...</Text>
          </Flex>
        </Box>
        ) : data?.data?.length === 0 || !data?.data ? (
          <Box bg="white" p={8} borderRadius="lg" textAlign="center">
            <EmptyComponent />
            <Text mt={4} color="gray.500">
              No budget allocations found. Try adjusting your search criteria.
            </Text>
          </Box>
        ) : (
          <Box>
            <TableContainer 
              mt={2} 
              borderRadius="lg"
              boxShadow="sm"
              overflow="hidden"
            >
              <Table variant="simple" colorScheme="green">
                <Thead 
                  bg="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                  boxShadow="0 1px 2px rgba(0,0,0,0.05)"
                >
                  <Tr>
                    <Th py={4} color="gray.700" fontWeight="semibold">S/N</Th>
                    <Th py={4} color="gray.700" fontWeight="semibold">Budget Type</Th>
                    <Th py={4} color="gray.700" fontWeight="semibold">Budget Line</Th>
                    <Th py={4} color="gray.700" fontWeight="semibold">Total Amount</Th>
                    {/* <Th py={4} color="gray.700" fontWeight="semibold" textAlign="center">Actions</Th> */}
                  </Tr>
                </Thead>
                <Tbody>
                  {data?.data?.map((item, index) => (
                    <Tr 
                      key={item.id} 
                      _hover={{ bg: "gray.50" }}
                      transition="background 0.2s"
                      borderBottom="1px solid"
                      borderColor="gray.100"
                      bg={index % 2 === 0 ? "white" : "gray.50"}
                    >
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {index + 1}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {item?.budgetType}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {item?.budgetCategory}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {item?.amount.toLocaleString()}
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
        </Box>
        )
      }
      {/* <BudgetAllocateModal
        isMainOpen={isOpen}
        onMainClose={onClose}
        data={formattedBudgets}
      /> */}
    </Stack>
  );
};

export default BudgetAllocate;
