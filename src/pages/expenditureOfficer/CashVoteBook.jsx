import {  
    Box,
    Button,
    Flex,
    Icon, 
    Text,
    Badge,
    Heading,
    Tag,
    TableContainer,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    Tooltip
} from '@chakra-ui/react'
import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import React, { useEffect, useMemo, useState } from 'react';
import { FiLoader, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { RiFileTextLine } from 'react-icons/ri'
import EmptyComponent from '../../components/EmptyComponent'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCashVotebook } from '../../redux/slices/expenditureSlice'
import PaginationControlBtn from '../../components/Pagination';
import { usePaginate } from '../../redux/slices/usePaginate';
import { convertDate } from '../../utils/formatdate';

// const mainTableColumns = [
//     {
//       header: "HeadName",
//       accessorKey: "headName",
//     },
//     {
//       header: "HeadNo",
//       accessorKey: "headNo",
//     },
//     {
//       header: "Category",
//       accessorKey: "category",
//     },
//     {
//       header: "Allocated Amount",
//       accessorKey: "allocated-amount",
//     },
//     {
//       header: "Amount Authorized",
//       accessorKey: "authorized-amount",
//     },
//     {
//       header: "Expenditure",
//       accessorKey: "allocated-amount",
//     },
//     {
//       header: "Remaining Amount",
//       accessorKey: "allocated-amount",
//     },
//     {
//       header: "Date",
//       accessorKey: "allocated-amount",
//     },
//     {
//       header: "Actions",
//       id: "actions",
//       cell: ({ row }) => (
//         <button onClick={() => row.toggleExpanded()}>
//           {row.getIsExpanded() ? "Hide" : "Show"} Details
//         </button>
//       ),
//     },
// ];


const CashVoteBook = () => {
    const dispatch = useDispatch();
    const [data, setData] = useState([]);
    const [pagePage, setPagePage] = useState(1);
    const [pageLimit, setPageLimit] = useState(10);
    const [expandedRows, setExpandedRows] = useState({});
    const [pagination, setPagination] = useState({
        nextPage: null,
        prevPage: null,
        total: 0,
    });

    const response = useSelector((state) => state.expenditure);

    useEffect(() => {
        dispatch(fetchCashVotebook());
    },[dispatch]);

    useEffect(() => {
        if (response) {
          const records = response?.cashVotebook?.returnedObject;
          setData(records);
          setPagination({
            nextPage: records?.hasNextPage && records?.currentPage + 1,
            prevPage: records?.hasPreviousPage && records?.currentPage - 1,
            total: records?.totalCount,
          });
        }
    }, [response]);

    // const memoizedData = useMemo(() => data, [data]);
    // const table = useReactTable({
    //     data: memoizedData,
    //     columns: ColumsFN(open),
    //     getRowId: row => row.id,
    //     onColumnOrderChange: setColumnOrder,
    //     getCoreRowModel: getCoreRowModel(),
    //     getSortedRowModel: getSortedRowModel(),
    //     getExpandedRowModel: getExpandedRowModel(),
    //     getRowCanExpand: (row) => row.original.voteBookTransactions?.length > 0,
    // });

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

    const toggleRowExpansion = (rowId) => {
        setExpandedRows(prev => {
            // If this row is already expanded, collapse it
            if (prev[rowId]) {
                return {
                    ...prev,
                    [rowId]: false
                };
            }
            // Otherwise, collapse all rows and expand only this one
            return {
                [rowId]: true
            };
        });
    };

    return (
        <ExpenditureLayout>
            {/* Header Section */}
            <Box 
                bg="white" 
                p={6} 
                borderRadius="md" 
                boxShadow="sm"
                borderLeft="4px solid"
                borderColor="green.400"
            >
                <Flex 
                    justifyContent="space-between" 
                    alignItems="center"
                >
                    <Box>
                        <Heading 
                            as="h1" 
                            size="lg" 
                            color="green.700" 
                            mb={1}
                        >
                            Vote Book
                        </Heading>
                        <Text color="gray.600">
                            Track expenditure, allocations and budgets for financial control
                        </Text>
                    </Box>
                    <Tag 
                        size="lg" 
                        variant="subtle" 
                        colorScheme="green" 
                        borderRadius="full" 
                        px={4}
                    >
                        {new Date().getFullYear()} Fiscal Year
                    </Tag>
                </Flex>
            </Box>

            {/* Pagination Controls */}
            {data?.length > 0 && (
                <Flex 
                    mt={6} 
                    align="center" 
                    justifyContent="flex-end"
                    bg="white"
                    p={3}
                    borderRadius="md"
                    boxShadow="sm"
                >
                    <PaginationControlBtn
                        pagination={pagination}
                        handlePreviousPage={handlePreviousPage}
                        handleNextPage={handleNextPage}
                        getPaginationInfo={getPaginationInfo}
                        setPagePage={setPagePage}
                        pageLimit={pageLimit}
                    />
                </Flex>
            )}
            
            {/* Loading, Empty or Table Content */}
            {response?.loading ? (
                <Flex 
                    w="full" 
                    h="300px" 
                    alignItems="center" 
                    justifyContent="center"
                    flexDirection="column"
                >
                    <Icon as={FiLoader} w={8} h={8} className='animate-spin' color="green.500" />
                    <Text mt={4} color="gray.600">Loading vote book data...</Text>
                </Flex>
            ) : data?.length === 0 ? (
                <EmptyComponent />
            ) : (
                <Box 
                    mt={6} 
                    borderRadius="lg" 
                    overflow="hidden" 
                    boxShadow="sm"
                    bg="white"
                >
                    <TableContainer  
                        sx={{
                            '&::-webkit-scrollbar': {
                                display: "none",
                            },
                        }}>
                        <Table variant="simple" colorScheme="green">
                            <Thead>
                                <Tr bg="linear-gradient(to right, #f0fdf4, #CAFFE099)">
                                    <Th py={4} color="gray.700">Account Name</Th>
                                    <Th py={4} color="gray.700">Account Code</Th>
                                    <Th py={4} color="gray.700">Category</Th>
                                    <Th py={4} color="gray.700">Allocated Amount</Th>
                                    <Th py={4} color="gray.700">Amount Authorized</Th>
                                    <Th py={4} color="gray.700">Expenditure</Th>
                                    <Th py={4} color="gray.700">Remaining Amount</Th>
                                    <Th py={4} color="gray.700">Date</Th>
                                    <Th py={4} color="gray.700">Actions</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                {data?.map((row, idx) => (
                                    <React.Fragment key={row.id || idx}>
                                        <Tr 
                                            _hover={{ bg: "gray.50" }}
                                            transition="background 0.2s"
                                            bg={idx % 2 === 0 ? "white" : "gray.50"}
                                        >
                                            <Td fontWeight="medium" color="gray.700">
                                                {row.headName || "-"}
                                            </Td>
                                            <Td color="gray.700">
                                                <Badge colorScheme="green" px={2} py={1}>
                                                    {row.headNo || "-"}
                                                </Badge>
                                            </Td>
                                            <Td color="gray.700">{row.category || "-"}</Td>
                                            <Td fontWeight="semibold" color="blue.600">
                                                {(row.amountAllocated)}
                                            </Td>
                                            <Td color="gray.700">{(row.amountAuthorized)}</Td>
                                            <Td fontWeight="semibold" color="red.600">
                                                {(row.expenditureAmount)}
                                            </Td>
                                            <Td fontWeight="semibold" color="green.600">
                                                {(row.remainingAmount)}
                                            </Td>
                                            <Td color="gray.700">{convertDate(row.entryDate)}</Td>
                                            <Td>
                                                <Button
                                                    size="sm"
                                                    colorScheme="green"
                                                    variant="outline"
                                                    leftIcon={
                                                        <Icon 
                                                            as={expandedRows[idx] ? FiChevronUp : FiChevronDown} 
                                                        />
                                                    }
                                                    onClick={() => toggleRowExpansion(idx)}
                                                    isDisabled={!row.voteBookTransactions?.length}
                                                >
                                                    {expandedRows[idx] ? "Hide" : "View"} Details
                                                </Button>
                                            </Td>
                                        </Tr>
                                        
                                        {/* Expanded Transaction History */}
                                        {expandedRows[idx] && row.voteBookTransactions?.length > 0 && (
                                            <Tr>
                                                <Td colSpan={9} p={0}>
                                                    <Box 
                                                        bg="gray.50" 
                                                        py={4} 
                                                        px={6}
                                                        borderBottom="1px solid"
                                                        borderColor="gray.200"
                                                    >
                                                        <Flex 
                                                            alignItems="center" 
                                                            mb={4}
                                                        >
                                                            <Icon as={RiFileTextLine} mr={2} color="green.500" />
                                                            <Text fontWeight="bold" fontSize="lg" color="gray.700">
                                                                Transaction History
                                                            </Text>
                                                        </Flex>
                                                        
                                                        <TableContainer 
                                                            mt={2} 
                                                            borderRadius="md" 
                                                            boxShadow="sm"
                                                            bg="white"
                                                            overflow="hidden"
                                                        >
                                                            <Table size="sm" variant="simple">
                                                                <Thead bg="gray.100">
                                                                    <Tr>
                                                                        <Th color="gray.700">Voucher</Th>
                                                                        <Th color="gray.700">Date</Th>
                                                                        <Th color="gray.700">Payment</Th>
                                                                        <Th color="gray.700">Incurred</Th>
                                                                        <Th color="gray.700">Balance</Th>
                                                                        <Th color="gray.700">Available Bal</Th>
                                                                        <Th color="gray.700">Cleared</Th>
                                                                        <Th color="gray.700">Outstanding</Th>
                                                                        <Th color="gray.700">Total Liability</Th>
                                                                        <Th color="gray.700">Cumulative Total</Th>
                                                                    </Tr>
                                                                </Thead>
                                                                <Tbody>
                                                                    {row.voteBookTransactions.map((item, index) => (
                                                                        <Tr 
                                                                            key={index}
                                                                            _hover={{ bg: "gray.50" }}
                                                                            transition="background 0.2s"
                                                                        >
                                                                            <Td fontWeight="medium">
                                                                                <Tooltip label="View voucher details">
                                                                                    <Text 
                                                                                        color="blue.600" 
                                                                                        textDecoration="underline"
                                                                                        cursor="pointer"
                                                                                    >
                                                                                        {item?.voucherNumber || '-'}
                                                                                    </Text>
                                                                                </Tooltip>
                                                                            </Td>
                                                                            <Td>{item?.entryDate || '-'}</Td>
                                                                            <Td fontWeight="medium" color="blue.600">
                                                                                {(item?.payments)}
                                                                            </Td>
                                                                            <Td color="red.600">
                                                                                {(item?.incured)}
                                                                            </Td>
                                                                            <Td>{(item?.balance)}</Td>
                                                                            <Td fontWeight="medium" color="green.600">
                                                                                {(item?.balanceAvaialble)}
                                                                            </Td>
                                                                            <Td>{(item?.cleared)}</Td>
                                                                            <Td color="orange.600">
                                                                                {(item?.totalOutstanding)}
                                                                            </Td>
                                                                            <Td>{(item?.totalLiability)}</Td>
                                                                            <Td fontWeight="semibold">
                                                                                {(item?.cumulativeTotal)}
                                                                            </Td>
                                                                        </Tr>
                                                                    ))}
                                                                </Tbody>
                                                            </Table>
                                                        </TableContainer>
                                                    </Box>
                                                </Td>
                                            </Tr>
                                        )}
                                        
                                        {/* Empty Transaction History Message */}
                                        {expandedRows[row.id] && (!row.voteBookTransactions || row.voteBookTransactions.length === 0) && (
                                            <Tr>
                                                <Td colSpan={9}>
                                                    <Flex 
                                                        justifyContent="center" 
                                                        py={8} 
                                                        bg="gray.50"
                                                    >
                                                        <Text color="gray.500" fontSize="md">
                                                            No transaction history available
                                                        </Text>
                                                    </Flex>
                                                </Td>
                                            </Tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </Tbody>
                        </Table>
                    </TableContainer>
                </Box>
            )}
        </ExpenditureLayout>
    );
};

export default CashVoteBook