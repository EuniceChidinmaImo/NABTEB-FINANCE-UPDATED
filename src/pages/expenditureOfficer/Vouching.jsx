import React, { useEffect, useState } from 'react'
import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { 
    Box,
    Button, 
    Flex, 
    HStack, 
    Icon, 
    Stack , 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Text, 
    Th, 
    Thead, 
    Tr, 
    useDisclosure 
} from '@chakra-ui/react';
import CreateVoucher from '../../Modals/CreateVoucher'
import VoucherDetails from '../../Modals/VoucherDetails'
import { useDispatch, useSelector } from 'react-redux'
import { 
    fetchAllVouchers, 
    fetchVouchersTypes, 
    fetchVouchersTypesForStaff 
} from '../../redux/slices/voucherSlice'
import { FiLoader } from 'react-icons/fi'
import EmptyComponent from '../../components/EmptyComponent'
import { convertDate } from '../../utils/formatdate'
import { fetchAllExpenditures } from '../../redux/slices/expenditureSlice';
import PaginationControlBtn from "../../components/Pagination";
import { usePaginate } from '../../redux/slices/usePaginate';
import { EyeIcon, PlusIcon } from '@heroicons/react/24/outline';
import { fetchAllAccountType } from '../../redux/slices/expenseTypeSlice';
import { BiSearch } from 'react-icons/bi';

const Vouching = () => {

    let today = new Date();
    const dispatch = useDispatch();
    const { isOpen, onClose, onOpen } = useDisclosure();
    const { isOpen: isDetialOpen, onClose: onDetailClose, onOpen: onDetailOpen } = useDisclosure();
    const [sourceName, setSourceName] = useState("");
    const [sourceCode, setSourceCode] = useState("");
    const [sourceNumber, setSourceNumber] = useState("");
    const [date, setDate] = useState("");
    const [selectedVoucher, setSelectedVoucher] = useState("");
    const res = useSelector((state) => state.vouchers);
    const expenditure = useSelector((state) => state.expenditure);
    const accountTypes = useSelector((state) => state.expenseType?.accountType);

    const [data, setData] = useState([]);
    const [pagePage, setPagePage] = useState(1);
    const [pageLimit, setPageLimit] = useState(10);
    const [pagination, setPagination] = useState({
        nextPage: null,
        prevPage: null,
        total: 0,
    });

    useEffect(() => {
        dispatch(fetchAllVouchers());
        dispatch(fetchVouchersTypes());
        dispatch(fetchAllAccountType());
        dispatch(fetchVouchersTypesForStaff());
        dispatch(fetchAllExpenditures({type:0,search:""}));
    }, [dispatch]);

    useEffect(() => {
        if (res) {
          const records = res?.vouchers?.returnedObject;
          setData(records);
          setPagination({
            nextPage: records?.hasNextPage && records?.currentPage + 1 ,
            prevPage: records?.hasPreviousPage && records?.currentPage - 1,
            total: records?.totalCount,
          });
        }
    }, [res]);
    
    const [filterData, setFilterData] = useState({
        date: new Date(today.getFullYear(), today.getMonth(), 1),
        sourceName: "",
        sourceCode: "",
        sourceNumber: "",
    });

    const handleFilter = async () => {
        if (date !== "" && sourceCode !== "" && sourceName !== "" && sourceNumber) {
          const dateFormatted = convertDateFormat(date);
          dispatch(
            filterRemittaPayment({
              date: dateFormatted,
              sourceName: sourceName,
              sourceCode: sourceCode,
              sourceNumber: sourceNumber,
            })
          );
          setDate("");
          setSourceNumber("");
          setSourceName("");
          setSourceCode("");
        }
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
    
    const voucherTypes = res?.voucher_types?.returnedObject;
    const voucherTypesForStaffs = res?.voucher_type_for_staff?.returnedObject;
    const expenselist = expenditure?.expenditures?.returnedObject;
    
    return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Flex 
                justifyContent="space-between" 
                alignItems="center" 
                mb={5}
            >
                <Text color={"green.700"} fontWeight={"semibold"} fontSize={"large"}>Vouching</Text>
                <Button 
                    onClick={onOpen} 
                    fontSize={"14px"} 
                    color={"white"} 
                    bg={"green.500"}
                    _hover={{ bg: "green.600" }}
                    borderRadius="md"
                    px={5}
                    leftIcon={<Icon as={PlusIcon} />}
                    fontWeight={"semibold"}
                >
                    Raise New Voucher
                </Button>
            </Flex>
            
            <Box 
                p={5} 
                borderRadius="md" 
                boxShadow="sm"
                background="linear-gradient(to right, #f0fdf4, #CAFFE099)"
                borderLeft="4px solid"
                borderColor="green.400"
            >
                <Flex 
                    direction={{ base: "column", md: "row" }} 
                    justify="space-between" 
                    wrap="wrap" 
                    gap={4}
                >
                    <Flex 
                        gap={4} 
                        direction={{ base: "column", md: "row" }}
                    >
                        <Box width={{ base: "100%", md: "200px" }}>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" mb={1}>
                                Date <span className="text-red-500 ml-1">*</span>
                            </Text>
                            <Box position="relative" borderRadius="md" overflow="hidden" boxShadow="sm">
                                <input
                                    type="date"
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    defaultValue={filterData.date}
                                    onChange={(e) => {
                                        setFilterData({ ...filterData, date: e.target.value });
                                    }}
                                />
                            </Box>
                        </Box>
                        
                        <Box width={{ base: "100%", md: "200px" }}>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" mb={1}>
                                Expense Head <span className="text-red-500 ml-1">*</span>
                            </Text>
                            <Box position="relative" borderRadius="md" overflow="hidden" boxShadow="sm">
                                <input 
                                    type="text" 
                                    required
                                    value={sourceName}
                                    onChange={(e) => setSourceName(e.target.value)} 
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    placeholder="Enter expense head"
                                />
                            </Box>
                        </Box>
                        
                        <Box width={{ base: "100%", md: "200px" }}>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" mb={1}>
                                Expense Code <span className="text-red-500 ml-1">*</span>
                            </Text>
                            <Box position="relative" borderRadius="md" overflow="hidden" boxShadow="sm">
                                <input 
                                    type="text" 
                                    required
                                    value={sourceCode}
                                    onChange={(e) => setSourceCode(e.target.value)} 
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    placeholder="Enter expense code"
                                />
                            </Box>
                        </Box>
                        <Box width={{ base: "100%", md: "200px" }}>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" mb={1}>
                                Voucher Number <span className="text-red-500 ml-1">*</span>
                            </Text>
                            <Box position="relative" borderRadius="md" overflow="hidden" boxShadow="sm">
                                <input 
                                    type="text"
                                    required
                                    value={sourceNumber}
                                    onChange={(e) => setSourceNumber(e.target.value)} 
                                    className="border-0 p-3 bg-white placeholder:text-gray-400 w-full focus:ring-2 focus:ring-green-200 focus:outline-none"
                                    placeholder="Enter voucher number"
                                />
                            </Box>
                        </Box>
                    </Flex>
                    
                    <Flex 
                        justify={{ base: "flex-start", md: "flex-end" }} 
                        align="flex-end" 
                        flex="1"
                    >
                        <Button  
                            isLoading={res.filterLoading}
                            onClick={() => handleFilter()} 
                            bg="#98FFC3"
                            color="#0C1F4B"
                            _hover={{ bg: "#7deea9" }}
                            size="md"
                            px={6}
                            height="45px"
                            leftIcon={<Icon as={BiSearch} />}
                        >
                            Search
                        </Button>
                    </Flex>
                </Flex>
            </Box>
        </Box>
        <Box mt={5}>
        {
          res?.loading ? 
            <div className="w-full h-[300px] flex flex-col items-center justify-center">
             <Icon as={FiLoader}  w={6} h={6} className='animate-spin'/>
            </div>
            : data?.length === 0 ? 
              <EmptyComponent />
            : (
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
                        mt={1} 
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
                        <Table variant='simple' colorScheme="green">
                            <Thead>
                                <Tr bg="linear-gradient(to right, #f0fdf4, #CAFFE099)" boxShadow="0 1px 2px rgba(0,0,0,0.05)">
                                    <Th py={4} color="gray.700" fontWeight="semibold">S/N</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Date</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Description</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Voucher Number</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold">Amount</Th>
                                    <Th py={4} color="gray.700" fontWeight="semibold" textAlign="center">Action</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                {
                                    data?.map((e, index) => {
                                        const renderDate = convertDate(e?.createdDate);
                                        const totalAmount = e?.accounts?.reduce((sum, item) => sum + item.amount, 0);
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
                                                {index + 1}
                                            </Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="gray.700">
                                                {renderDate}
                                            </Td>
                                            <Td py={3} fontSize="14px" color="gray.700">
                                                {e?.description?.detailedDescription || "-"}
                                            </Td>
                                            <Td py={3} fontSize="14px" fontWeight="medium" color="blue.600">
                                                {e?.voucherNumber || "-"}
                                            </Td>
                                            <Td py={3} fontSize="14px" fontWeight="semibold" color="green.600">
                                                ₦{totalAmount?.toLocaleString() || "-"}
                                            </Td>
                                            <Td py={3} textAlign="center">
                                                <Button
                                                    size="sm"
                                                    colorScheme="blue"
                                                    variant="ghost"
                                                    onClick={() => {
                                                        setSelectedVoucher(e)
                                                        onDetailOpen()
                                                    }}
                                                    _hover={{ bg: "blue.50" }}
                                                    borderRadius="full"
                                                >
                                                    <EyeIcon className='w-5 h-5'/>
                                                </Button>
                                            </Td>
                                        </Tr>
                                    )})
                                } 
                            </Tbody>
                        </Table>
                    </TableContainer>
                </Box>
            )
        }
        </Box>
        <CreateVoucher 
        isOpen={isOpen}
        onClose={onClose}
        accountTypes={accountTypes?.returnedObject}
        expenseList={expenselist}
        voucherTypes={voucherTypes}
        voucherTypesForStaffs={voucherTypesForStaffs}
        />
        <VoucherDetails 
        isOpen={isDetialOpen}
        onClose={onDetailClose}
        data={selectedVoucher}
        />
    </ExpenditureLayout>
  )
}

export default Vouching