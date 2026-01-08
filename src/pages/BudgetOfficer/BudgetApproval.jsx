import { useEffect, useMemo, useState } from "react";
import {
  Button,
  HStack,
  Stack,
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
} from "@chakra-ui/react";
import { FiDownload, FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllApproval } from "../../redux/slices/approvalSlice";
import { classNames } from "../../utils/classVariable";
import ApprovalModal from "../../Modals/ApprovalModal";
import { CgAddR } from "react-icons/cg";
import EmptyComponent from "../../components/EmptyComponent";
import BudgetLayout from "../../Layout/BudgetLayout";
import { RiDownload2Line } from "react-icons/ri";
import { FaSquarePlus } from "react-icons/fa6";
import { fetchSingleApproval } from "../../services/approvalService";
import FilterByDate from "../../Modals/FilterByDate";
import { fetchUserList } from "../../redux/slices/userSlice";
import GroupApprovalModal from "../../Modals/GroupApprovalModal";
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

const BudgetApproval = () => {
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnOrder, setColumnOrder] = useState([]);
  const [rowSelection, setRowSelection] = useState({});
  const [groupRow, setGroupRow] = useState([]);
  const {
    isOpen: isFilterOpen,
    onOpen: onFilterOpen,
    onClose: onFilterClose,
  } = useDisclosure();
  const [data, setData] = useState([]);
  const { isOpen: isConfirmOpen, onOpen: onConfirmOpen, onClose: onConfirmClose,} = useDisclosure();
  const approvals = useSelector((state) => state.approvals);
  const users = useSelector((state) => state.users);
  const [filterResult, setFilterResult] = useState("");
  const [downloadloading, setDownloadLoading] = useState(false);
  const [sorting, setSorting] = useState([]);
  const [pagePage, setPagePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(10);
  const [pagination, setPagination] = useState({
    nextPage: null,
    prevPage: null,
    total: 0,
  });

  useEffect(() => {
    dispatch(fetchAllApproval({page: pagePage, limit: pageLimit}));
    dispatch(fetchUserList(""));
  }, [dispatch, pagePage]);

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

  // const data = approvals?.approvals?.returnedObject;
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



  return (
    <BudgetLayout>
      <Box
        py={3}
        px={6}
        bg={"white"}
        className="flex items-center justify-between"
      >
       <Flex gap={5}>
          <Text fontSize={"18px"} color={"gray.600"} fontWeight={"semibold"}>
            All Approvals
          </Text>
          {
            groupRow?.length > 0 && 
            <Button 
            variant={"outline"} 
            colorScheme="green" 
            fontWeight={500} 
            color={"gray.500"} 
            h={"32px"}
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
        
        {/* <HStack justify={"space-between"}>
          <Flex gap={4}>
            <Button
              onClick={onFilterOpen}
              bg={"#98FFC3"}
              className="flex items-center gap-2"
            >
              <Text fontSize={"14px"} color={"gray.700"}>
                Filter by User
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
        </HStack> */}
      </Box>
      {approvals?.loading ? (
        <div className="w-full h-[300px] flex flex-col items-center justify-center">
          <Icon as={FiLoader} w={6} h={6} className="animate-spin" />
        </div>
      ) : data?.length === 0 ? (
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
                    marginLeft={5}
                    disabled={row?.original?.approvalStatus === "Approved"}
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
      status={"Pending"}
      onClose={onClose} data={selectedItem} 
      pagePage={pagePage}
      pageLimit={pageLimit}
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
        pagePage={pagePage}
        pageLimit={pageLimit}
        setGroupRow={setGroupRow}
      />
    </BudgetLayout>
  );
};

export default BudgetApproval;
