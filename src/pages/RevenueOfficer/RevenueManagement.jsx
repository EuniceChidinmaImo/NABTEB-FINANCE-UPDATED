import { useEffect, useState } from 'react'
import RevenueLayout from '../../Layout/RevenueLayout'
import { FiLoader, FiSearch } from "react-icons/fi";
import { FaSquarePlus } from "react-icons/fa6";
import { RiDownload2Line } from "react-icons/ri";
import { 
    Box, 
    Button, 
    Flex, 
    Icon, 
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
    InputGroup,
    InputLeftElement,
    Input,
    Tag,
    Badge,
    VStack,
    useColorModeValue,
    Tooltip,
    Divider,
    Stack,
} from '@chakra-ui/react'
import AddRevenue from '../../Modals/AddRevenue';
import MenuLayout from '../../Layout/MenuLayout';
import { Menu } from '@headlessui/react';
import { PiPencilSimpleLineLight } from 'react-icons/pi';
import { useDispatch, useSelector } from 'react-redux';
import EmptyComponent from '../../components/EmptyComponent';
import { fetchRevenueSource } from '../../redux/slices/revenueSourceSlice';
import AlertModal from '../../Modals/AlertModal';
import { 
    deactiveRevenueSource, 
    deleteRevenueSource, 
    activateRevenueSource
} from '../../services/revenueService';
import EditRevenue from '../../Modals/EditRevenue';
import { IoSearchOutline } from 'react-icons/io5';
import { downloadCSV } from '../../services/downloadService';
import { CiWarning } from "react-icons/ci";
import { fetchAllChartAccounts } from '../../redux/slices/chartofAccountSlice';
import PaginationControlBtn from '../../components/Pagination';
import { usePaginate } from '../../redux/slices/usePaginate';

const RevenueManagement = () => {
    const toast = useToast();
    const dispatch = useDispatch();
    const [selectedId, setSelectedId] = useState("");
    const [selectedItem, setSelectedItem] = useState("");
    const [searchTerms, setSearchTerms] = useState("");
    const [data, setData] = useState([]);
    const [downloadloading, setDownloadLoading] = useState(false);
    const [pagePage, setPagePage] = useState(1);
    const [pageLimit, setPageLimit] = useState(10);
    const [pagination, setPagination] = useState({
        nextPage: null,
        prevPage: null,
        total: 0,
    });
    
    const { isOpen, onClose, onOpen } = useDisclosure();
    const { isOpen: isEditOpen, onClose: onEditClose, onOpen: onEditOpen } = useDisclosure();
    const { isOpen: isDeleteOpen, onClose: onDeleteClose, onOpen: onDeleteOpen } = useDisclosure();
    const { isOpen: isDeactivateOpen, onClose: onDeactiveClose, onOpen: onDeactiveOpen } = useDisclosure();
    const { isOpen: isActivateOpen, onClose: onActivateClose, onOpen: onActivateOpen } = useDisclosure();
    
    // Visual colors
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
    
    const response = useSelector((state) => state.revenueSource);
    const responseAccount = useSelector((state) => state.chartOfAccount);

    useEffect(() => {
        dispatch(fetchRevenueSource({
            pageNumber: pagePage,
            pageLimit: pageLimit,
            searchTerms: searchTerms
        }))
        dispatch(fetchAllChartAccounts());
    },[dispatch, pagePage, pageLimit, searchTerms]);

    useEffect(() => {
        if (response) {
            const records = response?.revenueSource?.returnedObject;
            setData(records?.data);
            setPagination({
                nextPage: records?.hasNextPage && records?.currentPage + 1 ,
                prevPage: records?.hasPreviousPage && records?.currentPage - 1,
                total: records?.totalCount,
            });
        }
    }, [response]);
    
    
    // const data = response?.revenueSource?.returnedObject?.data;
    const accountData = responseAccount?.accounts?.returnedObject;

    const POP_EDIT = (item) => {
        setSelectedItem(item);
        onEditOpen();
    }
    const POP_DEACTIVATE = (id) => {
        setSelectedId(id);
        onDeactiveOpen();
    }

    const POP_ACTIVATE = (item) => {
        setSelectedItem(item);
        onActivateOpen();
    }

    const handleDeactivate = async () => {
        const res = await deactiveRevenueSource(selectedId);
        if(res?.isSuccessful){
            toast({
              title: 'Deactivated Successful.',
              description: res.returnedObject,
              status: 'success',
              duration: 2000,
              position: "top"
            })
            dispatch(
                fetchRevenueSource({
                    pageNumber: 1,
                    pageLimit: pageLimit,
                    searchTerms: '',
                })
            );
            setSelectedId("");
            onDeactiveClose();
        }else{
            toast({
              title: 'Action Failed.',
              description: res.message,
              status: 'error',
              duration: 2000,
              position: "top"
            })
        }
    }

    const handleActivate = async () => {
        const data = {
            "id": selectedItem.id,
            "name": selectedItem.name,
            "code": selectedItem.code,
            "isActive": true,
            // "accountId": selectedItem.accountId,
        } 
        const res = await activateRevenueSource(data);
        if(res?.isSuccessful){
            toast({
              title: 'Activated Successful.',
              description: res.returnedObject,
              status: 'success',
              duration: 2000,
              position: "top"
            })
            dispatch(fetchRevenueSource({
                pageNumber: 1,
                pageLimit: pageLimit,
                searchTerms: "",
            }));
            setSelectedId("");
            onActivateClose();
        }else{
            toast({
              title: 'Action Failed.',
              description: res.message,
              status: 'error',
              duration: 2000,
              position: "top"
            })
        }
    }

    const handleDelete = async () => {
        const res = await deleteRevenueSource(selectedId);
        if(res?.isSuccessful){
            toast({
              title: 'Deleted Successful.',
              description: res.message,
              status: 'success',
              duration: 2000,
              position: "top"
            })
            dispatch(fetchRevenueSource({
                pageNumber: 1,
                pageLimit: pageLimit,
                searchTerms: "",
            }));
            setSelectedId("");
            onDeleteClose();
        }else{
            toast({
              title: 'Action Failed.',
              description: res.message,
              status: 'error',
              duration: 2000,
              position: "top"
            })
        }
    }

    const handleChange = (value) => {
        if(value !== ""){
          setSearchTerms(value);
        }else{
          setSearchTerms("");
          dispatch(fetchRevenueSource({
            pageNumber: 1,
            pageLimit: pageLimit,
            searchTerms: "",
          }));
        }
    }
    
    const handleSearch = async () => {
        dispatch(fetchRevenueSource({
            pageNumber: pagePage,
            pageLimit: pageLimit,
            searchTerms: searchTerms,
        }))
    }

    const handleDownload = async () => {
        setDownloadLoading(true);
        const response = await downloadCSV('RevenueSource');
        const url = window.URL.createObjectURL(new Blob([response])) 
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', "revenuesource.csv")
        document.body.appendChild(link)
        link.click()
        link.remove()
        setDownloadLoading(false);
    }

    // Get status badge for revenue source
    const getStatusBadge = (isActive) => {
        return isActive ? 
            <Badge colorScheme="green" variant="subtle" borderRadius="full" px={2}>Active</Badge> : 
            <Badge colorScheme="orange" variant="subtle" borderRadius="full" px={2}>Inactive</Badge>;
    }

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
                        <Heading size="md" color="white" fontWeight="semibold">
                            Manage Revenue Sources
                        </Heading>
                        
                        <Tooltip hasArrow label="Download CSV" placement="top">
                            <Button
                                size="sm"
                                colorScheme="green"
                                variant="outline"
                                bg="white"
                                leftIcon={<Icon as={RiDownload2Line} />}
                                isLoading={downloadloading}
                                onClick={handleDownload}
                                _hover={{ bg: "green.50" }}
                                borderRadius="md"
                            >
                                Download CSV
                            </Button>
                        </Tooltip>
                    </Flex>
                </CardHeader>
                
                <CardBody px={6} py={4}>
                    <VStack spacing={4} align="stretch">
                        <Flex 
                            justifyContent="space-between" 
                            alignItems="center" 
                            flexWrap={{ base: "wrap", md: "nowrap" }}
                            gap={3}
                        >
                            <InputGroup maxWidth={{ base: "100%", md: "350px" }}>
                                <InputLeftElement pointerEvents="none">
                                    <Icon as={FiSearch} color="gray.400" />
                                </InputLeftElement>
                                <Input
                                    placeholder="Search by code or name..."
                                    value={searchTerms}
                                    onChange={(e) => handleChange(e.target.value)}
                                    borderRadius="md"
                                    borderColor="gray.300"
                                    _hover={{ borderColor: "gray.400" }}
                                    _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                                    size="md"
                                />
                                <Button 
                                    ml={2} 
                                    colorScheme="green" 
                                    onClick={handleSearch} 
                                    leftIcon={<IoSearchOutline />}
                                    size="md"
                                    w={"140px"}
                                >
                                    Search
                                </Button>
                            </InputGroup>
                            
                            <Button 
                                leftIcon={<FaSquarePlus />} 
                                colorScheme="green" 
                                variant="solid"
                                size="md"
                                onClick={onOpen}
                            >
                                Create New Revenue Source
                            </Button>
                        </Flex>

                        {response?.loading ? (
                            <Flex justify="center" align="center" minH="300px" direction="column">
                                <Icon as={FiLoader} w={8} h={8} className='animate-spin' color="green.500" />
                                <Text mt={2} color="gray.500">Loading revenue sources...</Text>
                            </Flex>
                        ) : (data?.length === 0 || !data) ? (
                            <EmptyComponent />
                        ) : (
                            <Stack>
                                <Flex justify={"end"} mb={4}>
                                    <PaginationControlBtn
                                        pagination={pagination}
                                        handlePreviousPage={handlePreviousPage}
                                        handleNextPage={handleNextPage}
                                        getPaginationInfo={getPaginationInfo}
                                        setPagePage={setPagePage}
                                        pageLimit={pageLimit}
                                    />
                                </Flex>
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
                                                <Tr>
                                                    <Th textTransform="capitalize" fontSize="sm" color="gray.600">S/N</Th>
                                                    <Th textTransform="capitalize" fontSize="sm" color="gray.600">Revenue Name</Th>
                                                    <Th textTransform="capitalize" fontSize="sm" color="gray.600">Revenue Code</Th>
                                                    {/* <Th textTransform="capitalize" fontSize="sm" color="gray.600">Account Number</Th> */}
                                                    <Th textTransform="capitalize" fontSize="sm" color="gray.600">Status</Th>
                                                    <Th textTransform="capitalize" fontSize="sm" color="gray.600" isNumeric>Action</Th>
                                                </Tr>
                                            </Thead>
                                            <Tbody>
                                                {data?.map((item, index) => {
                                                    const serialNumber = pagePage > 1 ? (pagePage - 1) * pageLimit + index + 1 : index + 1;
                                                    return(
                                                    <Tr 
                                                        key={item.id} 
                                                        bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                                                        _hover={{ bg: tableRowHoverBg }}
                                                        transition="background-color 0.2s"
                                                    >
                                                        <Td fontSize="sm">{serialNumber}</Td>
                                                        <Td fontSize="sm" fontWeight="medium">{item?.name}</Td>
                                                        <Td fontSize="sm">
                                                            <Tag size="sm" variant="subtle" colorScheme="blue" borderRadius="full">
                                                                {item?.code}
                                                            </Tag>
                                                        </Td>
                                                        {/* <Td fontSize="sm">
                                                            {item?.account?.accountNumber || "—"}
                                                        </Td> */}
                                                        <Td fontSize="sm">
                                                            {getStatusBadge(item.isActive)}
                                                        </Td>
                                                        <Td isNumeric>
                                                            <MenuLayout>
                                                                <Menu.Item>
                                                                    <Flex 
                                                                        onClick={() => POP_EDIT(item)}
                                                                        align="center" 
                                                                        gap={2} 
                                                                        px={4} 
                                                                        py={2} 
                                                                        cursor="pointer"
                                                                        _hover={{ bg: "gray.50" }}
                                                                    >
                                                                        <Icon as={PiPencilSimpleLineLight} color="gray.600" />
                                                                        <Text fontSize="sm">Edit</Text>
                                                                    </Flex>
                                                                </Menu.Item>
                                                                <Divider my={1} />
                                                                {item.isActive ? (
                                                                    <Menu.Item>
                                                                        <Flex 
                                                                            onClick={() => POP_DEACTIVATE(item?.id)} 
                                                                            align="center" 
                                                                            gap={2} 
                                                                            px={4} 
                                                                            py={2} 
                                                                            cursor="pointer"
                                                                            _hover={{ bg: "orange.50" }}
                                                                        >
                                                                            <Icon as={CiWarning} color="orange.500" />
                                                                            <Text fontSize="sm">Deactivate</Text>
                                                                        </Flex>
                                                                    </Menu.Item>
                                                                ) : (
                                                                    <Menu.Item>
                                                                        <Flex 
                                                                            onClick={() => POP_ACTIVATE(item)} 
                                                                            align="center" 
                                                                            gap={2} 
                                                                            px={4} 
                                                                            py={2} 
                                                                            cursor="pointer"
                                                                            _hover={{ bg: "green.50" }}
                                                                        >
                                                                            <Icon as={CiWarning} color="green.500" />
                                                                            <Text fontSize="sm">Activate</Text>
                                                                        </Flex>
                                                                    </Menu.Item>
                                                                )}
                                                            </MenuLayout>
                                                        </Td>
                                                    </Tr>
                                                )})}
                                            </Tbody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            </Stack>
                        )}
                    </VStack>
                </CardBody>
            </Card>

            <AddRevenue 
                isOpen={isOpen}
                onClose={onClose}
                accounts={accountData}
            />
            <EditRevenue 
                isOpen={isEditOpen}
                onClose={onEditClose}
                data={selectedItem}
                accounts={accountData}
            />
            <AlertModal 
                isOpen={isDeactivateOpen}
                onClose={onDeactiveClose}
                heading={"Deactivate Revenue"}
                content={"Are you sure you want to deactivate this revenue source?"}
                actionFn={handleDeactivate}
            />
            <AlertModal 
                isOpen={isActivateOpen}
                onClose={onActivateClose}
                heading={"Activate Revenue"}
                content={"Are you sure you want to activate this revenue source?"}
                actionFn={handleActivate}
            />
            <AlertModal 
                isOpen={isDeleteOpen}
                onClose={onDeleteClose}
                heading={"Delete Revenue"}
                content={"Are you sure you want to delete this revenue source?"}
                actionFn={handleDelete}
            />
        </RevenueLayout>
    )
}

export default RevenueManagement