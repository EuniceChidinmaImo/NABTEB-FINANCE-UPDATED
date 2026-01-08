import {
    Table,
    TableContainer,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tr,
    Icon,
    useDisclosure,
    Button,
    Box,
    Card,
    CardHeader,
    CardBody,
    Flex,
    HStack,
    VStack,
    Heading,
    Badge,
    InputGroup,
    InputLeftElement,
    Input,
    IconButton,
    Tooltip,
    useColorModeValue,
    Container
} from "@chakra-ui/react";

import DashboardLayout from '../../Layout/DashboardLayout'
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchAllChartAccountTypes, fetchAllChartAccounts } from "../../redux/slices/chartofAccountSlice";
import { FiLoader, FiSearch, FiEdit, FiPlus, FiBookOpen, FiRefreshCw } from "react-icons/fi";
import EmptyComponent from "../../components/EmptyComponent";
import AddChartAccount from "../../Modals/AddChartAccount";
import EditChartAccount from "../../Modals/EditChartAccount";
import { usePaginate } from "../../redux/slices/usePaginate";
import PaginationControlBtn from "../../components/Pagination";
import ChartOfAccountBulkUpload from "../../Modals/ChartOfAccountBulkUpload";

const ChartOfAccounts = () => {
    const dispatch = useDispatch();
    const [selectedItem, setSelectedItem] = useState();
    const {isOpen, onClose, onOpen} = useDisclosure();
    const {isOpen: isEditOpen, onClose: onEditClose, onOpen: onEditOpen} = useDisclosure();
    const {isOpen: isBulkOpen, onClose: onBulkClose, onOpen: onBulkOpen} = useDisclosure();
    const [pagePage, setPagePage] = useState(1);
    const [searchTerms, setSearchTerms] = useState("");
    const [pageLimit, setPageLimit] = useState(20);
    const [pagination, setPagination] = useState({
        nextPage: null,
        prevPage: null,
        total: 0,
    });
    
    // Visual colors
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
    const headingColor = useColorModeValue('gray.700', 'white');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    
    const res = useSelector((state) => state.chartOfAccount);

    useEffect(() => {
      dispatch(fetchAllChartAccounts({
        pageNumber: pagePage,
        pageLimit: pageLimit,
      }));
      dispatch(fetchAllChartAccountTypes());
    }, [dispatch, pagePage]);

    useEffect(() => {
        if (res) {
            const records = res?.accounts?.returnedObject;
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

    const data = res?.accounts?.returnedObject?.data || [];
    const accountTypes = res?.accountTypes?.returnedObject;
    const isLoading = res?.loading;
    const totalAccounts = pagination?.total || 0;

    const POP_EDIT = (item) => {
        setSelectedItem(item);
        onEditOpen();
    };

    const handleChange = (value) => {
        setSearchTerms(value);
        if (value === "") {
            dispatch(fetchAllChartAccounts({
                pageNumber: 1,
                pageLimit: pageLimit,
            }));
        }
    };

    const handleSearch = () => {
        if (searchTerms.trim()) {
            dispatch(fetchAllChartAccounts({
                pageNumber: 1,
                pageLimit: pageLimit,
                searchTerm: searchTerms
            }));
        }
    };
    
    const handleReset = () => {
        setSearchTerms("");
        dispatch(fetchAllChartAccounts({
            pageNumber: 1,
            pageLimit: pageLimit,
        }));
    };

  return (
    <DashboardLayout>
      <Container maxW="full" p={0}>

        {/* Main Card Container */}
        <Card 
          boxShadow="sm" 
          borderRadius="lg" 
          overflow="hidden"
          borderColor={borderColor}
          bg={cardBg}
          mb={6}
        >
          <Box bg="linear-gradient(to right, #f0fdf4, #CAFFE099)" p={1} />
          <CardHeader py={4} px={6}>
            <Flex justifyContent="space-between" alignItems="center">
              <HStack spacing={3}>
                <Icon as={FiBookOpen} boxSize={5} color="green.600" />
                <Heading size="md" color={headingColor}>
                  Chart of Accounts
                </Heading>
              </HStack>
              <Badge colorScheme="green" fontSize="sm" borderRadius="full" px={3} py={1}>
                {totalAccounts} Accounts
              </Badge>
            </Flex>
          </CardHeader>
          
          <CardBody pt={0} px={6} pb={6}>
            <Flex 
              justifyContent="space-between" 
              alignItems="center" 
              mb={6} 
              mt={2}
              flexDir={{ base: "column", md: "row" }}
              gap={{ base: 4, md: 0 }}
            >
              <HStack spacing={3} w={{ base: "100%", md: "auto" }}>
                <InputGroup maxW={{ base: "100%", md: "350px" }}>
                  <InputLeftElement pointerEvents="none">
                    <Icon as={FiSearch} color="gray.400" />
                  </InputLeftElement>
                  <Input
                    placeholder="Search accounts by name or number"
                    value={searchTerms}
                    onChange={(e) => handleChange(e.target.value)}
                    borderColor="gray.300"
                    _hover={{ borderColor: "gray.400" }}
                    _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                  />
                </InputGroup>
                <Button
                  variant="outline"
                  leftIcon={<Icon as={FiSearch} />}
                  colorScheme="green"
                  w={"140px"}
                  onClick={handleSearch}
                  isLoading={isLoading}
                >
                  Search
                </Button>
                <Button
                  variant="outline"
                  leftIcon={<Icon as={FiRefreshCw} />}
                  colorScheme="gray"
                  onClick={handleReset}
                  width={"140px"}
                >
                  Reset
                </Button>
              </HStack>
              
              {/* Action Buttons */}
              <HStack spacing={3}>
                <Button
                  variant="outline"
                  leftIcon={<Icon as={FiSearch} />}
                  colorScheme="green"
                  px={4}
                  onClick={onBulkOpen}
                  isLoading={isLoading}
                >
                  Bulk Upload
                </Button>
                <Button
                  size="md"
                  variant="solid"
                  leftIcon={<Icon as={FiPlus} />}
                  colorScheme="green"
                  onClick={onOpen}
                >
                  Add Account
                </Button>
              </HStack>
            </Flex>
            
            {/* Chart of Accounts Table */}
            {isLoading ? (
              <Flex justify="center" align="center" minH="400px" direction="column">
                <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
                <Text mt={2} color="gray.500">Loading accounts data...</Text>
              </Flex>
            ) : data?.length === 0 ? (
              <Box py={6}>
                <EmptyComponent />
              </Box>
            ) : (
              <Box>
                <Box 
                  borderRadius="lg" 
                  overflow="hidden" 
                  boxShadow="sm"
                  borderWidth="1px"
                  borderColor={borderColor}
                >
                  <TableContainer w="100%">
                    <Table variant="simple" size="md" w="100%">
                      <Thead bg={tableHeadBg}>
                        <Tr>
                          <Th fontSize="sm" color="gray.600">S/N</Th>
                          <Th fontSize="sm" color="gray.600">Heads</Th>
                          <Th fontSize="sm" color="gray.600">Account Number</Th>
                          <Th fontSize="sm" color="gray.600">Account Type</Th>
                          <Th isNumeric fontSize="sm" color="gray.600">Action</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {data?.map((e, index) => {
                          // Find account type name based on type ID
                          const accountType = accountTypes?.find(type => type.id === e.chartAccountTypeId);
                          const accountTypeName = accountType?.name || "Unknown";
                          
                          return (
                            <Tr 
                              key={e.id}
                              bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                              _hover={{ bg: tableRowHoverBg }}
                              transition="background-color 0.2s"
                            >
                              <Td fontSize="sm" color={textColor}>{index + 1}</Td>
                              <Td fontSize="sm" color={textColor} fontWeight="medium">{e?.name}</Td>
                              <Td fontSize="sm">
                                <Badge colorScheme="purple" variant="subtle" px={2} py={1}>
                                  {e?.accountNumber}
                                </Badge>
                              </Td>
                              <Td fontSize="sm">
                                <Badge 
                                  colorScheme={
                                    accountTypeName === 'Asset' ? 'green' : 
                                    accountTypeName === 'Liability' ? 'orange' : 
                                    accountTypeName === 'Equity' ? 'blue' : 
                                    accountTypeName === 'Revenue' ? 'teal' :
                                    accountTypeName === 'Expense' ? 'red' : 'gray'
                                  } 
                                  variant="subtle" 
                                  px={2} 
                                  py={1}
                                >
                                  {accountTypeName}
                                </Badge>
                              </Td>
                              <Td isNumeric>
                                <Tooltip label="Edit Account" placement="top">
                                  <IconButton
                                    icon={<FiEdit />}
                                    variant="ghost"
                                    colorScheme="green"
                                    size="sm"
                                    aria-label="Edit account"
                                    onClick={() => POP_EDIT(e)}
                                  />
                                </Tooltip>
                              </Td>
                            </Tr>
                          );
                        })}
                      </Tbody>
                    </Table>
                  </TableContainer>
                </Box>
                
                {/* Pagination Controls */}
                <Flex mt={5} justify="space-between" align="center">
                  <Text fontSize="sm" color={textColor}>
                    Showing {getPaginationInfo?.from} to {getPaginationInfo?.to} of {totalAccounts} accounts
                  </Text>
                  <PaginationControlBtn
                    pagination={pagination}
                    handlePreviousPage={handlePreviousPage}
                    handleNextPage={handleNextPage}
                    getPaginationInfo={getPaginationInfo}
                    setPagePage={setPagePage}
                    pageLimit={pageLimit}
                  />
                </Flex>
              </Box>
            )}
          </CardBody>
        </Card>
      </Container>
      
      {/* Modals */}
      <AddChartAccount 
        isOpen={isOpen}
        onClose={onClose}
        types={accountTypes}
      />
      <EditChartAccount 
        isOpen={isEditOpen}
        onClose={onEditClose}
        selectedItem={selectedItem}
        types={accountTypes}
      />
      <ChartOfAccountBulkUpload 
      isOpen={isBulkOpen}
      onClose={onBulkClose}
      />
    </DashboardLayout>
  );
}

export default ChartOfAccounts;