import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Card,
  CardHeader,
  CardBody,
  Heading,
  InputGroup,
  InputLeftElement,
  Input,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  ButtonGroup,
  useColorModeValue,
  Badge,
  Tooltip,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  SimpleGrid,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRevenueCashbook } from "../redux/slices/cashbookSlice";
import { convertDate, convertDateFormat } from "../utils/formatdate";
import { usePaginate } from "../redux/slices/usePaginate";
import { FiLoader, FiRefreshCw, FiSearch } from "react-icons/fi";
import { RiDownload2Line } from "react-icons/ri";
import PaginationControlBtn from "./Pagination";
import EmptyComponent from "./EmptyComponent";
import { formatCurrency } from "../utils/formatCurrency";

const CashbookComponent = () => {

    const dispatch = useDispatch();
    const [data, setData] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [activeStatus, setActiveStatus] = useState("approve");
    const [pagePage, setPagePage] = useState(1);
    const [filterByRRR, setFilterByRRR] = useState("");
    const [pageLimit] = useState(10);
    const [pagination, setPagination] = useState({
    nextPage: null,
    prevPage: null,
    total: 0,
    });
    const res = useSelector((state) => state.cashbook);

    // Visual colors
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
    const filterBg = useColorModeValue('green.50', 'green.900');
    const summaryBg = useColorModeValue('gray.50', 'gray.700');
    
    useEffect(() => {
        dispatch(fetchRevenueCashbook({
          pageNumber: pagePage,
          pageLimit: pageLimit,
          startDate: startDate,
          endDate: endDate,
          filterByRRR: filterByRRR,
          status: activeStatus
        }))
    }, [dispatch, pagePage, activeStatus])
    
    const records = res?.revenueCashbook?.returnedObject;
      useEffect(() => {
        if (records) {
          setData(records?.records?.data);
          setPagination({
            nextPage: records?.records?.hasNextPage && records?.records?.currentPage + 1,
            prevPage: records?.records?.hasPreviousPage && records?.records?.currentPage - 1,
            total: records?.records?.totalCount,
          });
        }
    }, [records]);
    
    const handleFilter = async () => {
        const startDateFormatted = startDate ? convertDateFormat(startDate) : "";
        const endDateFormatted = endDate ? convertDateFormat(endDate) : "";
        dispatch(
          fetchRevenueCashbook({
            pageNumber: pagePage,
            pageLimit: pageLimit,
            startDate: startDateFormatted || "",
            endDate: endDateFormatted || "",
            filterByRRR: filterByRRR,
            status: activeStatus
          })
        );
    };
    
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
    
    const handleReset = async () => {
        dispatch(fetchRevenueCashbook({
          pageNumber: 1,
          pageLimit: pageLimit,
          startDate: '',
          endDate: '',
          filterByRRR: "",
          status: activeStatus
        }))
        setStartDate("");
        setEndDate("");
        setFilterByRRR("");
        setPagePage(1);
    };
    
    const handleDownload = () => {
        window.open("https://financeapi.nabteb.gov.ng/api/RevenueCashBook/download-revenue-cashbook-csv?revenueSoruceCode=30008120", "_blank");  
    }
    
    const handleStatusFilter = (id) => {
        setActiveStatus(id);
        setPagePage(1);
    }
    
    // Format status for display
    const getStatusBadge = (canEdit) => {
      return canEdit ? 
        <Badge colorScheme="orange" variant="subtle" borderRadius="full">Pending</Badge> : 
        <Badge colorScheme="green" variant="subtle" borderRadius="full">Verified</Badge>;
    }

  return (
    <div>
        <Card
        boxShadow="sm"
        borderRadius="lg"
        overflow="hidden"
        borderColor={borderColor}
        bg={cardBg}
        mb={6}
        >
            <CardHeader 
                bgGradient="linear(to-r, green.400, green.600)" 
                py={4} 
                px={6}
            >
                <Flex justifyContent="space-between" alignItems="center">
                <HStack spacing={4}>
                    <Heading size="md" color="white" fontWeight="semibold">
                    Revenue Cashbook
                    </Heading>
                </HStack>
                
                <Tooltip hasArrow label="Download CSV" placement="top">
                    <Button
                    size="sm"
                    colorScheme="green"
                    variant="outline"
                    bg="white"
                    leftIcon={<Icon as={RiDownload2Line} />}
                    onClick={handleDownload}
                    _hover={{ bg: "green.50" }}
                    borderRadius="md"
                    >
                    Download CSV
                    </Button>
                </Tooltip>
                </Flex>
            </CardHeader>
            
            <CardBody px={6} py={4} bg={filterBg}>
                <Grid 
                templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} 
                gap={4}
                >
                <GridItem>
                    <FormControl>
                    <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                        Start Date
                    </FormLabel>
                    <Input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        bg="white"
                        borderColor="gray.300"
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                    />
                    </FormControl>
                </GridItem>
                
                <GridItem>
                    <FormControl>
                    <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                        End Date
                    </FormLabel>
                    <Input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        bg="white"
                        borderColor="gray.300"
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                    />
                    </FormControl>
                </GridItem>
                
                <GridItem>
                    <FormControl>
                    <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                        RRR
                    </FormLabel>
                    <InputGroup>
                        <InputLeftElement pointerEvents="none">
                        <Icon as={FiSearch} color="gray.400" />
                        </InputLeftElement>
                        <Input
                        placeholder="Enter RRR number"
                        value={filterByRRR}
                        onChange={(e) => setFilterByRRR(e.target.value)}
                        bg="white"
                        borderColor="gray.300"
                        _hover={{ borderColor: "gray.400" }}
                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                        />
                    </InputGroup>
                    </FormControl>
                </GridItem>
                </Grid>
                
                <Flex mt={4} justifyContent="flex-end" gap={3}>
                <Button
                    leftIcon={<FiRefreshCw />}
                    variant="outline"
                    colorScheme="gray"
                    onClick={handleReset}
                    bg="white"
                >
                    Reset
                </Button>
                <Button
                    leftIcon={<FiSearch />}
                    colorScheme="green"
                    isLoading={res.filterLoading}
                    onClick={handleFilter}
                >
                    Search
                </Button>
                </Flex>
            </CardBody>
        </Card>
         <Card
        boxShadow="sm"
        borderRadius="lg"
        overflow="hidden"
        borderColor={borderColor}
        bg={cardBg}
      >
        <CardBody p={0}>
          <Box px={6} py={4}>
            <Flex justifyContent="space-between" alignItems="center" wrap="wrap" gap={3}>
              <ButtonGroup 
                isAttached 
                variant="outline" 
                size="md" 
                borderRadius="md"
                overflow="hidden"
              >
                <Button 
                  flex="1"
                  bg={activeStatus === "approve" ? "green.500" : "transparent"} 
                  color={activeStatus === "approve" ? "white" : "gray.700"}
                  fontWeight={activeStatus === "approve" ? "semibold" : "normal"}
                  borderColor={activeStatus === "approve" ? "green.500" : "gray.300"}
                  onClick={() => handleStatusFilter("approve")}
                  _hover={{ bg: activeStatus === "approve" ? "green.600" : "gray.100" }}
                >
                  Approved
                </Button>
                <Button 
                  flex="1"
                  bg={activeStatus === "pending" ? "orange.500" : "transparent"} 
                  color={activeStatus === "pending" ? "white" : "gray.700"}
                  fontWeight={activeStatus === "pending" ? "semibold" : "normal"}
                  borderColor={activeStatus === "pending" ? "orange.500" : "gray.300"}
                  onClick={() => handleStatusFilter("pending")}
                  _hover={{ bg: activeStatus === "pending" ? "orange.600" : "gray.100" }}
                >
                  Pending
                </Button>
              </ButtonGroup>
              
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
          
          {res?.loading ? (
            <Flex justify="center" align="center" minH="300px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading cashbook data...</Text>
            </Flex>
          ) : data?.length === 0 ? (
            <EmptyComponent />
          ) : (
            <Box px={6} pb={6}>
              <Box 
                borderWidth="1px" 
                borderColor={borderColor} 
                borderRadius="md" 
                overflow="auto"
                boxShadow="sm"
              >
                <TableContainer>
                  <Table variant="simple">
                    <Thead bg={tableHeadBg}>
                      <Tr>
                        <Th fontSize="sm" color="gray.600">S/N</Th>
                        <Th fontSize="sm" color="gray.600">Revenue Head</Th>
                        <Th fontSize="sm" color="gray.600">Beneficiary Name</Th>
                        <Th fontSize="sm" color="gray.600">Payment Date</Th>
                        <Th fontSize="sm" color="gray.600">RRR</Th>
                        <Th fontSize="sm" color="gray.600">Amount</Th>
                        <Th fontSize="sm" color="gray.600">Charges</Th>
                        <Th fontSize="sm" color="gray.600">Net Amount</Th>
                        <Th fontSize="sm" color="gray.600">Code of Rev.Source</Th>
                        <Th fontSize="sm" color="gray.600">Status</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {data?.map((e, index) => {
                        const renderDate = convertDate(e.paymentDate);
                        return (
                          <Tr 
                            key={index}
                            bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                            _hover={{ bg: tableRowHoverBg }}
                            transition="background-color 0.2s"
                          >
                            <Td fontSize="sm">{index + 1}</Td>
                            <Td fontSize="sm" fontWeight="medium">{e?.revenueSource?.name}</Td>
                            <Td fontSize="sm">{e?.beneficiaryName}</Td>
                            <Td fontSize="sm">{renderDate}</Td>
                            <Td fontSize="sm">
                              <Badge variant="subtle" colorScheme="blue" borderRadius="full">
                                {e?.rrr}
                              </Badge>
                            </Td>
                            <Td fontSize="sm">{formatCurrency(e?.amount)}</Td>
                            <Td fontSize="sm">{formatCurrency(e?.charges)}</Td>
                            <Td fontSize="sm" fontWeight="medium">{formatCurrency(e?.netAmount)}</Td>
                            <Td fontSize="sm">
                              <Badge variant="outline" colorScheme="purple">
                                {e?.revenueSource?.code}
                              </Badge>
                            </Td>
                            <Td>
                              {getStatusBadge(e?.canEdit)}
                            </Td>
                          </Tr>
                        );
                      })}
                    </Tbody>
                  </Table>
                </TableContainer>
              </Box>
              
              <Card mt={6} bg={summaryBg} boxShadow="md">
                <CardHeader py={3} px={5} borderBottomWidth="1px" borderColor={borderColor}>
                  <Heading size="sm" fontWeight="semibold" color="gray.700">
                    Financial Summary
                  </Heading>
                </CardHeader>
                <CardBody py={4}>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
                    <Stat>
                      <StatLabel color="gray.500">Total Amount</StatLabel>
                      <StatNumber color="green.600" fontSize="2xl">{formatCurrency(records?.summary?.totalAmount)}</StatNumber>
                      <StatHelpText>Gross Revenue</StatHelpText>
                    </Stat>
                    
                    <Stat>
                      <StatLabel color="gray.500">Total Charges</StatLabel>
                      <StatNumber color="orange.500" fontSize="2xl">{formatCurrency(records?.summary?.totalCharges)}</StatNumber>
                      <StatHelpText>Processing Fees</StatHelpText>
                    </Stat>
                    
                    <Stat>
                      <StatLabel color="gray.500">Net Amount</StatLabel>
                      <StatNumber color="blue.600" fontSize="2xl">{formatCurrency(records?.summary?.totalNetAmount)}</StatNumber>
                      <StatHelpText>Final Revenue</StatHelpText>
                    </Stat>
                  </SimpleGrid>
                </CardBody>
              </Card>
            </Box>
          )}
        </CardBody>
      </Card>

      {/* <EditCashBook
        isOpen={isOpen}
        onClose={onClose}
        data={selectedItem}
        startDate={startDate}
        filterByRRR={filterByRRR}
        endDate={endDate}
        pagePage={pagePage}
        pageLimit={pageLimit}
      /> */}
    </div>
  )
}

export default CashbookComponent