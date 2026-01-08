import { useEffect, useMemo, useState } from "react";
import RevenueLayout from "../../Layout/RevenueLayout";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  HStack,
  Icon,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Input,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  ButtonGroup,
  useColorModeValue
} from "@chakra-ui/react";
import ViewTransactions from "../../Modals/ViewTransactions";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchRemittaPayment,
} from "../../redux/slices/paymentSlice";
import { convertDateFormat } from "../../utils/formatdate";
import { FiLoader, FiSearch, FiRefreshCw } from "react-icons/fi";
import { RiUploadCloud2Line } from "react-icons/ri";
import EmptyComponent from "../../components/EmptyComponent";
import UploadRemita from "../../Modals/UploadRemita";
import Reciept from "../../Modals/Reciept";
import PaginationControlBtn from "../../components/Pagination";
import { usePaginate } from "../../redux/slices/usePaginate";
import { IssuePaymentReciept, MarkMultipleAsChecked } from "../../services/paymentService";
import ModifyNarration from "../../Modals/ModifyNarration";
import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { nanoid } from "@reduxjs/toolkit";
import { ColumsInflowFN } from "./inflowTable";
import { BiCheck } from "react-icons/bi";
import ModifyRevenueSourceName from "../../Modals/ModifyRevenueSourceName";
import ModifyTellerNo from "../../Modals/ModifyTellerNo";

const PaymentInflow = () => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sourceName, setSourceName] = useState("");
  const [filterByRRR, setFilterByRRR] = useState("");
  const [activeStatus, setActiveStatus] = useState(0);
  const [selectedItem, setSelectedItem] = useState("");
  const [groupRow, setGroupRow] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnOrder, setColumnOrder] = useState([]);
  const [rowSelection, setRowSelection] = useState({});
  const [pagePage, setPagePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(10);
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
  const filterBg = useColorModeValue('green.50', 'green.900');

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: uploadIsOpen,
    onOpen: uploadOnOpen,
    onClose: uploadOnclose,
  } = useDisclosure();
  const {
    isOpen: isOpenReciept,
    onOpen: onOpenReciept,
    onClose: onCloseReciept,
  } = useDisclosure();
  const {
    isOpen: isOpenNarration,
    onOpen: onOpenNarration,
    onClose: onCloseNarration,
  } = useDisclosure();
  const {
    isOpen: isOpenTellerNo,
    onOpen: onOpenTellerNo,
    onClose: onCloseTellerNo,
  } = useDisclosure();
  const {
    isOpen: isOpenRevenueSourceName,
    onOpen: onOpenRevenueSourceName,
    onClose: onCloseRevenueSourceName,
  } = useDisclosure();

  const res = useSelector((state) => state.payments);

  useEffect(() => {
    dispatch(fetchRemittaPayment({
      pageNumber: pagePage,
      pageLimit: pageLimit,
      startDate: startDate,
      endDate: endDate,
      sourceName: '',
      filterByRRR: '',
      status: activeStatus
    }))
  }, [dispatch, pagePage, activeStatus, startDate, endDate])

  useEffect(() => {
    if (res) {
      const records = res?.remittaPayment?.returnedObject;
      setData(records?.data);
      setPagination({
        nextPage: records?.hasNextPage && records?.currentPage + 1 ,
        prevPage: records?.hasPreviousPage && records?.currentPage - 1,
        total: records?.totalCount,
      });
    }
  }, [res]);

  const memoizedData = useMemo(() => data, [data]);

  const handleFilter = async () => {
    if (startDate !== "" ||  endDate !== "" || sourceName !== "" || filterByRRR !== "") {
      const startDateFormatted = startDate && convertDateFormat(startDate) || "";
      const endDateFormatted = endDate && convertDateFormat(endDate) || "";
      dispatch(
        fetchRemittaPayment({
          pageNumber: 1,
          pageLimit: pageLimit,
          startDate: startDateFormatted,
          endDate: endDateFormatted,
          sourceName: sourceName || "",
          filterByRRR: filterByRRR || "",
          status: activeStatus,
        })
      );
    }
  };

  const handleReset = async () => {
    dispatch(fetchRemittaPayment({
      pageNumber: 1,
      pageLimit: pageLimit,
      startDate: '',
      endDate: '',
      sourceName: '',
      status: activeStatus,
      filterByRRR: ""
    }))
    setStartDate("");
    setEndDate("");
    setSourceName("");
    setFilterByRRR("");
    setPagePage(1);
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

  const generatePaymentReceipt = async (id) => {
    setLoading(true)
    const res = await IssuePaymentReciept(id);
    if(res?.isSuccessful) {
      toast({
        description: res.returnedObject,
        status: 'success',
        duration: 2000,
        position: "top"
      })
      setLoading(false)
      onOpenReciept();
      dispatch(fetchRemittaPayment({
        pageNumber: 1,
        pageLimit: pageLimit,
        startDate: '',
        endDate: '',
        sourceName: '',
        filterByRRR: '',
        status: activeStatus
      }))
    }else{
      setLoading(false)
      toast({
        description: res.Message,
        status: 'error',
        duration: 2000,
        position: "top"
      })
    }
  }

  const table = useReactTable({
    data: memoizedData,
    columns: ColumsInflowFN(
      onOpen, 
      selectedItem, 
      setSelectedItem, 
      onOpenNarration, 
      onOpenReciept,
      generatePaymentReceipt, 
      loading,
      onOpenRevenueSourceName,
      onOpenTellerNo
    ),
    onSortingChange: setSorting,
    state: {
      sorting,
      columnVisibility,
      columnOrder,
      rowSelection,
    },
    enableRowSelection: true,
    getRowId: row => row.id,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  useEffect(() => {
    const selectedRows = table?.getSelectedRowModel().flatRows.map(row => row.original);
    setGroupRow(selectedRows)
  },[table.getSelectedRowModel()]);

  const handleStatusFilter = (id) => {
    setActiveStatus(id);
    setPagePage(1);
  }

  const bulkApproval = async () => {
    const ids = groupRow?.map((e) => e.id);
   try {
    setBulkLoading(true);
     const response = await MarkMultipleAsChecked(ids);
     if(response.isSuccessful){
      toast({
        description: response.returnedObject,
        status: 'success',
        duration: 2000,
        position: "top"
      })
      dispatch(fetchRemittaPayment({
        pageNumber: 1,
        pageLimit: pageLimit,
        startDate: '',
        endDate: '',
        sourceName: '',
        filterByRRR: '',
        status: activeStatus
      }))
     }
   } catch (error) {
    console.error(error);
    setBulkLoading(false);
   } finally {
    setBulkLoading(false);
   }
  }

  return (
    <RevenueLayout>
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
                Payment Inflow
              </Heading>
            </HStack>
            
            <Button
              leftIcon={<RiUploadCloud2Line />}
              colorScheme="green"
              variant="solid"
              bg="white"
              color="green.600"
              onClick={uploadOnOpen}
              _hover={{ bg: "green.50" }}
            >
              Upload New Inflow
            </Button>
          </Flex>
        </CardHeader>
        
        <CardBody px={6} py={4} bg={filterBg}>
          <Grid 
            templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} 
            gap={4}
          >
            <GridItem>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                  Start Date <Text as="span" color="red.500">*</Text>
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
                  End Date <Text as="span" color="red.500">*</Text>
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
                  Revenue Head
                </FormLabel>
                <Input
                  placeholder="Enter revenue head"
                  value={sourceName}
                  onChange={(e) => setSourceName(e.target.value)}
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
                <Input
                  placeholder="Enter RRR number"
                  value={filterByRRR}
                  onChange={(e) => setFilterByRRR(e.target.value)}
                  bg="white"
                  borderColor="gray.300"
                  _hover={{ borderColor: "gray.400" }}
                  _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                />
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
                  bg={activeStatus === 0 ? "green.500" : "transparent"} 
                  color={activeStatus === 0 ? "white" : "gray.700"}
                  fontWeight={activeStatus === 0 ? "semibold" : "normal"}
                  borderColor={activeStatus === 0 ? "green.500" : "gray.300"}
                  onClick={() => handleStatusFilter(0)}
                  _hover={{ bg: activeStatus === 0 ? "green.600" : "gray.100" }}
                >
                  Unchecked
                </Button>
                <Button 
                  flex="1"
                  bg={activeStatus === 1 ? "green.500" : "transparent"} 
                  color={activeStatus === 1 ? "white" : "gray.700"}
                  fontWeight={activeStatus === 1 ? "semibold" : "normal"}
                  borderColor={activeStatus === 1 ? "green.500" : "gray.300"}
                  onClick={() => handleStatusFilter(1)}
                  _hover={{ bg: activeStatus === 1 ? "green.600" : "gray.100" }}
                >
                  Checked
                </Button>
                <Button 
                  flex="1"
                  bg={activeStatus === 2 ? "green.500" : "transparent"} 
                  color={activeStatus === 2 ? "white" : "gray.700"}
                  fontWeight={activeStatus === 2 ? "semibold" : "normal"}
                  borderColor={activeStatus === 2 ? "green.500" : "gray.300"}
                  onClick={() => handleStatusFilter(2)}
                  _hover={{ bg: activeStatus === 2 ? "green.600" : "gray.100" }}
                >
                  Approved
                </Button>
                <Button 
                  flex="1"
                  bg={activeStatus === 3 ? "red.500" : "transparent"} 
                  color={activeStatus === 3 ? "white" : "gray.700"}
                  fontWeight={activeStatus === 3 ? "semibold" : "normal"}
                  borderColor={activeStatus === 3 ? "red.500" : "gray.300"}
                  onClick={() => handleStatusFilter(3)}
                  _hover={{ bg: activeStatus === 3 ? "red.600" : "gray.100" }}
                >
                  Rejected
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
          
          {res?.loading || res?.filterLoading ? (
            <Flex justify="center" align="center" minH="300px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading payment data...</Text>
            </Flex>
          ) : data?.length === 0 ? (
            <EmptyComponent />
          ) : (
            <Box>
              {groupRow?.length > 0 && (
                <Box px={6} py={3}>
                  <Button 
                    leftIcon={<BiCheck />}
                    colorScheme="green" 
                    variant="outline"
                    size="sm"
                    isLoading={bulkLoading}
                    onClick={bulkApproval}
                  >
                    {`Approve ${groupRow?.length} selected items`}
                  </Button>
                </Box>
              )}
              
              <Box 
                borderWidth="1px" 
                borderColor={borderColor} 
                borderRadius="md" 
                overflow="hidden"
                mx={6}
                mb={6}
                boxShadow="sm"
              >
                <TableContainer minH={"500px"}>
                  <Table variant="simple">
                    <Thead bg={tableHeadBg}>
                      {table?.getHeaderGroups()?.map((headerGroup) => {
                        const rowData = table?.getRowModel()?.rows;
                        const filteredRowData = rowData?.filter((row) => 
                          (row.original.status === "Checked" || row?.original.status === "Approved")
                        );
                        return(
                          <Tr key={headerGroup.id}>
                            <Th textTransform="capitalize" px={4} py={3}>
                              <Checkbox
                                colorScheme="green"
                                borderRadius="sm"
                                isDisabled={filteredRowData?.length > 0}
                                isChecked={table?.getIsAllRowsSelected()}
                                onChange={table?.getToggleAllRowsSelectedHandler()}
                              />
                            </Th>
                            {headerGroup?.headers?.map((header) => (
                              <Th
                                textTransform="capitalize"
                                px={4}
                                py={3}
                                key={header.id}
                                fontSize="sm"
                                fontWeight="semibold"
                                color="gray.600"
                                _dark={{ color: "gray.300" }}
                                borderColor={borderColor}
                              >
                                {header?.isPlaceholder
                                  ? null
                                  : flexRender(
                                      header.column.columnDef.header,
                                      header.getContext()
                                    )}
                              </Th>
                            ))}
                          </Tr>
                        );
                      })}
                    </Thead>
                    <Tbody>
                      {table?.getRowModel()?.rows?.map((row, idx) => {
                        return(
                          <Tr 
                            key={nanoid()} 
                            bg={idx % 2 === 0 ? tableRowBg : tableHeadBg}
                            _hover={{ bg: tableRowHoverBg }}
                            transition="background-color 0.2s"
                          >
                            <Td px={4} py={3}>
                              <Checkbox
                                colorScheme="green"
                                borderRadius="sm"
                                isDisabled={row?.original?.status === "Checked" || row?.original.status === "Approved"}
                                isChecked={row?.getIsSelected() || row?.original.status === "Checked" || row?.original.status === "Approved"}
                                onChange={row?.getToggleSelectedHandler()}
                              />
                            </Td>
                            {row.getVisibleCells()?.map((cell) => (
                              <Td 
                                key={nanoid()} 
                                px={4} 
                                py={3}
                                fontSize="sm"
                                borderColor={borderColor}
                                verticalAlign="middle"
                              >
                                {flexRender(
                                  cell.column.columnDef.cell,
                                  cell.getContext()
                                )}
                              </Td>
                            ))}
                          </Tr>
                        );
                      })}
                    </Tbody>
                  </Table>
                </TableContainer>
              </Box>
            </Box>
          )}
        </CardBody>
      </Card>
      
      <ViewTransactions
        isOpen={isOpen}
        onClose={onClose}
        selectedItem={selectedItem}
        open={onOpenReciept}
        pagePage={pagePage}
        startDate={startDate}
        filterByRRR={filterByRRR}
        endDate={endDate}
        pageLimit={pageLimit}
        status={activeStatus}
      />
      <Reciept 
        isOpen={isOpenReciept} 
        onClose={onCloseReciept} 
        data={selectedItem}
      />
      <UploadRemita 
        isOpen={uploadIsOpen} 
        onClose={uploadOnclose} 
        fetchRemittaPayment={fetchRemittaPayment}
      />
      <ModifyNarration 
        isOpen={isOpenNarration}
        onClose={onCloseNarration}
        selectedItem={selectedItem}
        pagePage={pagePage}
        status={activeStatus}
      />
      <ModifyRevenueSourceName 
      isOpen={isOpenRevenueSourceName}
      onClose={onCloseRevenueSourceName}
      selectedItem={selectedItem}
      pagePage={pagePage}
      status={activeStatus}
      />
      <ModifyTellerNo 
      isOpen={isOpenTellerNo}
      onClose={onCloseTellerNo}
      pagePage={pagePage}
      status={activeStatus}
      selectedItem={selectedItem}
      />
    </RevenueLayout>
  );
};

export default PaymentInflow;
