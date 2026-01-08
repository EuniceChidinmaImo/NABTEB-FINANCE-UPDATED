import { useEffect, useMemo, useState } from "react";
import {
  Button,
  HStack,
  Text,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  useDisclosure,
  Icon,
  Box,
  Flex,
  Checkbox,
  Input,
  Card,
  CardHeader,
  CardBody,
  Heading,
  InputGroup,
  InputLeftElement,
  ButtonGroup,
  Tag,
  VStack,
  useColorModeValue,
  Badge,
  Tooltip,
} from "@chakra-ui/react";
import { FiLoader, FiSearch, FiFilter } from "react-icons/fi";
import { BiCheck, BiX } from "react-icons/bi";
import { MdPending } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { RiDownload2Line, RiProgress1Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllApproval } from "../../redux/slices/approvalSlice";
import ApprovalModal from "../../Modals/ApprovalModal";
import EmptyComponent from "../../components/EmptyComponent";
import RevenueLayout from "../../Layout/RevenueLayout";
import { approvalDownloadCsv } from "../../services/approvalDownloadService";
import FilterByDate from "../../Modals/FilterByDate";
import { fetchUserList } from "../../redux/slices/userSlice";
import { fetchSingleApproval } from "../../services/approvalService";
import PaginationControlBtn from "../../components/Pagination";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { ColumsFN } from "./Table";
import { usePaginate } from "../../redux/slices/usePaginate";
import { nanoid } from "@reduxjs/toolkit";
import GroupApprovalModal from "../../Modals/GroupApprovalModal";
import { useDebouncedValue } from "../../utils";

const RevenueApproval = () => {
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState("");
  const [filterResult, setFilterResult] = useState("");
  const [activeStatus, setActiveStatus] = useState(0);
  const { isOpen: isFilterOpen, onOpen: onFilterOpen, onClose: onFilterClose,} = useDisclosure();
  const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onClose: onConfirmClose,} = useDisclosure();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [downloadloading, setDownloadLoading] = useState(false);
  const approvals = useSelector((state) => state.approvals);
  const users = useSelector((state) => state.users);

  // Visual colors
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');

  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnOrder, setColumnOrder] = useState([]);
  const [rowSelection, setRowSelection] = useState({});
  const [data, setData] = useState([]);
  const [search, searchSet] = useState("");
  const [groupRow, setGroupRow] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [pagePage, setPagePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(10);
  const [pagination, setPagination] = useState({
    nextPage: null,
    prevPage: null,
    total: 0,
  });

  const debouncedSearch = useDebouncedValue(search, 500);

  useEffect(() => {
    dispatch(fetchAllApproval({page: pagePage, limit: pageLimit, status: activeStatus, name: debouncedSearch ?? ""}));
    dispatch(fetchUserList(""));
  }, [dispatch, pagePage, activeStatus, debouncedSearch]);
  
  useEffect(() => {
    if (approvals) {
      const records = approvals?.approvals?.returnedObject;
      setData(records?.data);
      setPagination({
        nextPage: records?.hasNextPage && records?.currentPage + 1 ,
        prevPage: records?.hasPreviousPage && records?.currentPage - 1,
        total: records?.totalCount,
      });
    }
  }, [approvals]);

  const userData = users?.userlist?.returnedObject?.data;

  const OPEN_MODAL = (item) => {
    setSelectedItem(item);
    onOpen();
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    const response = await approvalDownloadCsv("Aproval");
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "aproval.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloadLoading(false);
  };

  const memoizedData = useMemo(() => data, [data]);

  const table = useReactTable({
    data: memoizedData,
    columns: ColumsFN(OPEN_MODAL),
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

  // function to handle next page click
  const handleNextPage = () => {
    if (pagination?.nextPage) {
      setPagePage(pagination?.nextPage);
    }
  };

  // function to handle previous page click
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

  useEffect(() => {
    const selectedRows = table.getSelectedRowModel().flatRows.map(row => row.original);
    setGroupRow(selectedRows)
  },[table.getSelectedRowModel()]);

  const handleFilter = (id) => {
    setActiveStatus(id);
    setPagePage(1);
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
              <Icon as={HiOutlineDocumentReport} w={5} h={5} color="white" />
              <Heading size="md" color="white" fontWeight="semibold">
                Revenue Approvals
              </Heading>
              {groupRow?.length > 0 && (
                <Button 
                  leftIcon={<BiCheck />}
                  variant="solid" 
                  bg="white"
                  color={"green.500"}
                  // colorScheme="green"
                  fontWeight={500} 
                  size="sm"
                  onClick={onConfirmOpen}
                >
                  {`Approve ${groupRow?.length} items`}
                </Button>
              )}
            </HStack>
            
            <HStack spacing={3}>
              <PaginationControlBtn
                pagination={pagination}
                handlePreviousPage={handlePreviousPage}
                handleNextPage={handleNextPage}
                getPaginationInfo={getPaginationInfo}
                setPagePage={setPagePage}
                pageLimit={pageLimit}
              />
              
              <Tooltip hasArrow label="Download CSV" placement="top">
                <Button
                  size="sm"
                  colorScheme="green"
                  variant="outline"
                  bg="white"
                  leftIcon={<Icon as={RiDownload2Line} />}
                  isLoading={downloadloading}
                  onClick={() => handleDownload()}
                  _hover={{ bg: "green.50" }}
                  borderRadius="md"
                >
                  <Text fontSize="sm">CSV</Text>
                </Button>
              </Tooltip>
            </HStack>
          </Flex>
        </CardHeader>
        
        <CardBody px={6} py={4}>
          <VStack spacing={4} align="stretch">
            <Flex justifyContent="space-between" wrap="wrap" gap={3}>
              <InputGroup maxWidth="320px">
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search approvals..."
                  value={search}
                  onChange={(e) => searchSet(e.target.value)}
                  borderRadius="md"
                  borderColor="gray.300"
                  _hover={{ borderColor: "gray.400" }}
                  _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                />
              </InputGroup>
              
              <Button 
                variant="outline" 
                leftIcon={<FiFilter />}
                colorScheme="blue"
                size="md"
                onClick={onFilterOpen}
              >
                Advanced Filter
              </Button>
            </Flex>

            <ButtonGroup 
              isAttached 
              variant="outline" 
              size="md" 
              width={{ base: "100%", md: "auto" }}
              borderRadius="md"
              overflow="hidden"
            >
              <Button 
                flex="1"
                bg={activeStatus === 0 ? "green.500" : "transparent"} 
                color={activeStatus === 0 ? "white" : "gray.700"}
                fontWeight={activeStatus === 0 ? "semibold" : "normal"}
                borderColor={activeStatus === 0 ? "green.500" : "gray.300"}
                borderRightRadius={0}
                onClick={() => handleFilter(0)}
                leftIcon={<MdPending />}
                _hover={{ bg: activeStatus === 0 ? "green.600" : "gray.100" }}
              >
                Pending
              </Button>
              <Button 
                flex="1"
                bg={activeStatus === 1 ? "blue.500" : "transparent"} 
                color={activeStatus === 1 ? "white" : "gray.700"}
                fontWeight={activeStatus === 1 ? "semibold" : "normal"}
                borderColor={activeStatus === 1 ? "blue.500" : "gray.300"}
                borderRadius={0}
                onClick={() => handleFilter(1)}
                leftIcon={<RiProgress1Fill />}
                _hover={{ bg: activeStatus === 1 ? "blue.600" : "gray.100" }}
              >
                In-Progress
              </Button>
              <Button 
                flex="1"
                bg={activeStatus === 2 ? "green.500" : "transparent"} 
                color={activeStatus === 2 ? "white" : "gray.700"}
                fontWeight={activeStatus === 2 ? "semibold" : "normal"}
                borderColor={activeStatus === 2 ? "green.500" : "gray.300"}
                borderRadius={0}
                leftIcon={<BiCheck />}
                onClick={() => handleFilter(2)}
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
                borderLeftRadius={0}
                leftIcon={<BiX />}
                onClick={() => handleFilter(3)}
                _hover={{ bg: activeStatus === 3 ? "red.600" : "gray.100" }}
              >
                Rejected
              </Button>
            </ButtonGroup>

            {approvals?.loading ? (
              <Flex justify="center" align="center" minH="300px" direction="column">
                <Icon as={FiLoader} w={8} h={8} className='animate-spin' color="green.500" />
                <Text mt={2} color="gray.500">Loading approvals...</Text>
              </Flex>
            ) : (data?.length === 0 || !data) ? (
              <EmptyComponent />
            ) : (
              <Box 
                borderWidth="1px" 
                borderColor={borderColor} 
                borderRadius="md" 
                overflow="hidden"
                boxShadow="sm"
              >
                <TableContainer>
                  <Table variant="simple">
                    <Thead bg={tableHeadBg}>
                      {table?.getHeaderGroups()?.map((headerGroup) => {
                        const rowData = table?.getRowModel()?.rows;
                        const filteredRowData = rowData.filter((row) => row.original.approvalStatus === "Approved");
                        return(
                          <Tr key={nanoid()}>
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
                                key={nanoid()}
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
                                isDisabled={row?.original?.approvalStatus === "Approved"}
                                isChecked={row?.getIsSelected() || row?.original.approvalStatus === "Approved"}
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
            )}
          </VStack>
        </CardBody>
      </Card>
      
      <ApprovalModal 
        isOpen={isOpen} 
        onClose={onClose} 
        data={selectedItem} 
        status={activeStatus}
        pagePage={pagePage}
        pageLimit={pageLimit}
        type={selectedItem?.workflowProcess}
      />
      <FilterByDate
        isOpen={isFilterOpen}
        onClose={onFilterClose}
        userData={userData}
        reqFunc={fetchSingleApproval}
        setFilterResult={setFilterResult}
      />
      <GroupApprovalModal 
        isOpen={isConfirmOpen}
        onClose={onConfirmClose}
        data={groupRow}
        setGroupRow={setGroupRow}
        pagePage={pagePage}
        pageLimit={pageLimit}
      />
    </RevenueLayout>
  );
};

export default RevenueApproval;
