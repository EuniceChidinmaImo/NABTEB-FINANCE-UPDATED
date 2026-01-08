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
} from "@chakra-ui/react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllApproval } from "../../redux/slices/approvalSlice";
import ApprovalModal from "../../Modals/ApprovalModal";
import EmptyComponent from "../../components/EmptyComponent";
import { approvalDownloadCsv } from "../../services/approvalDownloadService";
import { RiDownload2Line } from "react-icons/ri";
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
import { usePaginate } from "../../redux/slices/usePaginate";
import { nanoid } from "@reduxjs/toolkit";
import GroupApprovalModal from "../../Modals/GroupApprovalModal";
import { useDebouncedValue } from "../../utils";
import { ColumsFN } from "../RevenueOfficer/Table";
import HodLayout from "../../Layout/HodLayout";
import AuditLayout from "../../Layout/AuditLayout";

const AuditApproval = () => {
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

  const userData = users?.userlist?.returnedObject;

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
    <AuditLayout>
      <Box
        py={3}
        px={6}
        bg={"white"}
        className="flex items-center justify-between"
      >
        <Flex gap={4}>
          <Text fontSize={"18px"} color={"gray.600"} fontWeight={"semibold"}>
            Approvals
          </Text>
          {
            groupRow?.length > 0 && 
            <Button 
            variant={"outline"} 
            colorScheme="green" 
            fontWeight={500} 
            color={"gray.500"} 
            h={"30px"}
            fontSize={"14px"}
            onClick={onConfirmOpen}
            >
              {`Approve ${groupRow?.length} items`}
            </Button>
          }
        </Flex>
        <HStack justify={"space-between"}>
          <Flex gap={4}>
            <PaginationControlBtn
              pagination={pagination}
              handlePreviousPage={handlePreviousPage}
              handleNextPage={handleNextPage}
              getPaginationInfo={getPaginationInfo}
              setPagePage={setPagePage}
              pageLimit={pageLimit}
            />
            <Button
              h="30px"
              bg={"white"}
              variant={"outline"}
              isLoading={downloadloading}
              onClick={() => handleDownload()}
              _hover={{
                background: "white",
                color: "gray.600"
              }}
              className="flex items-center gap-2"
            >
              <Text fontSize={"13px"} color={"gray.500"}>
                CSV
              </Text>
              <Icon as={RiDownload2Line} color={"gray.600"} w={"20px"} h={"20px"} />
            </Button>
          </Flex>
        </HStack>
      </Box>
      <Flex gap={2} align={"center"} my={3}>
        <Input
          placeholder="Search approvals..."
          size="md"
          maxW="300px"
          onChange={(e) => searchSet(e.target.value)}
          borderRadius="md"
          borderColor="gray.300"
          _hover={{ borderColor: "gray.400" }}
          _focus={{ borderColor: "green.500", boxShadow: "none" }}
        />
        {/* <Button
          colorScheme="green"
          size="md"
          px={6}
        >
          Search
        </Button> */}
      </Flex>
      <Flex my={5} gap={3} bg={"white"} px={2} py={1}>
        <Button onClick={() => handleFilter(0)} w={"120px"} bg={activeStatus === 0 ? "green.500" : "transparent"} color={activeStatus === 0 ? "white" : "black"}>
          Pending
        </Button>
        <Button onClick={() => handleFilter(1)} w={"120px"} bg={activeStatus === 1 ? "green.500" : "transparent"} color={activeStatus === 1 ? "white" : "black"}>
          In-Progress
        </Button>
        <Button onClick={() => handleFilter(2)} w={"120px"} bg={activeStatus === 2 ? "green.500" : "transparent"} color={activeStatus === 2 ? "white" : "black"}>
          Approved
        </Button>
        <Button onClick={() => handleFilter(3)} w={"120px"} bg={activeStatus === 3 ? "green.500" : "transparent"} color={activeStatus === 3 ? "white" : "black"}>
          Rejected
        </Button>
      </Flex>
      {approvals?.loading ? (
        <div className="w-full h-[300px] flex flex-col items-center justify-center">
          <Icon as={FiLoader} w={6} h={6} className="animate-spin" />
        </div>
      ) : (data?.length === 0 || !data) ? (
        <EmptyComponent />
      ) : (
        <TableContainer border={"1px solid #F9FAFB"} borderRadius={"10px"}>
          <Table>
            <Thead bg={"#F2F4F7"}>
              {table?.getHeaderGroups()?.map((headerGroup) => {
                const rowData = table?.getRowModel()?.rows;
                const filteredRowData = rowData.filter((row) => row.original.approvalStatus === "Approved");
                return(
                <Tr key={nanoid()}>
                  <Th textTransform={"initial"} px="0px">
                    <Checkbox
                    _checked={{
                      "& .chakra-checkbox__control": {
                      background: "#1A70B8",
                      borderRadius: 5,
                      },
                    }}
                    disabled={filteredRowData?.length > 0}
                    marginLeft={5}
                    isChecked={table?.getIsAllRowsSelected()}
                    onChange={table?.getToggleAllRowsSelectedHandler()}
                    />
                  </Th>
                  {headerGroup?.headers?.map((header) => (
                    <Th
                      textTransform={"initial"}
                      px="0px"
                      key={nanoid()}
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
              )})}
              </Thead>
              <Tbody bg={"white"} color="#606060" fontSize={"14px"}>
              {table?.getRowModel()?.rows?.map((row) => {
                return(
                  <Tr key={nanoid()}>
                    <Td px="0px">
                      <Checkbox
                      _checked={{
                        "& .chakra-checkbox__control": {
                        background: "#1A70B8",
                        borderRadius: 5,
                        },
                      }}
                      disabled={row?.original?.approvalStatus === "Approved"}
                      marginLeft={5}
                      isChecked={row?.getIsSelected() || row?.original.approvalStatus === "Approved"}
                      onChange={row?.getToggleSelectedHandler()}
                      />
                    </Td>
                  {row.getVisibleCells()?.map((cell) => (
                      <Td key={nanoid()} px="0px">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                      </Td>
                  ))}
                  </Tr>
              )})}
            </Tbody>
          </Table>
        </TableContainer>
      )}
      <ApprovalModal 
        isOpen={isOpen} 
        onClose={onClose} 
        status={activeStatus}
        data={selectedItem} 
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
    </AuditLayout>
  );
};

export default AuditApproval;
