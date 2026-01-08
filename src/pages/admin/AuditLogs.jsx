import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../Layout/DashboardLayout';
import { 
    Box, 
    Button, 
    Flex, 
    HStack, 
    Icon, 
    Text, 
    useDisclosure, 
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer, 
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    DrawerHeader,
    DrawerBody,
    Stack,
    Tag,
    Card,
    CardHeader,
    CardBody,
    Badge,
    Heading,
    InputGroup,
    InputLeftElement,
    Input,
    useColorModeValue,
    Container,
    IconButton,
    Tooltip,
    Divider
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAuditLogs } from '../../redux/slices/auditLogSlice';
import { fetchUserList } from '../../redux/slices/userSlice';
import { filterAuditLogsByName } from '../../services/auditService';
import { 
    FiLoader, 
    FiSearch, 
    FiDownload, 
    FiRefreshCw, 
    FiEye, 
    FiList, 
    FiClipboard 
} from 'react-icons/fi';
import { formatDateString } from '../../utils/formatdate';
import EmptyComponent from '../../components/EmptyComponent';
import { downloadCSV } from '../../services/downloadService';
import FilterByDate from '../../Modals/FilterByDate';
import { usePaginate } from '../../redux/slices/usePaginate';
import PaginationControlBtn from '../../components/Pagination';

const AuditLogs = () => {
    const btnRef = React.useRef();
    const dispatch = useDispatch();
    const [logData, setLogData] = useState([]);
    const [searchTerms, setSearchTerms] = useState("");
    const [selectedItem, setSelectedItem] = useState("");
    const [filterResult, setFilterResult] = useState("");
    const [downloadloading, setDownloadLoading] = useState(false);

    const [pagePage, setPagePage] = useState(1);
    const [pageLimit, setPageLimit] = useState(20);
    const [pagination, setPagination] = useState({
        nextPage: null,
        prevPage: null,
        total: 0,
    });

    const { isOpen, onClose, onOpen } = useDisclosure();
    const { 
        isOpen: drawerIsOpen, 
        onOpen: drawerOnOpen, 
        onClose: drawerOnClose 
    } = useDisclosure();
    const logs = useSelector((state) => state.auditLogs);
    const users = useSelector((state) => state.users);

    // Visual theme settings
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
    const headingColor = useColorModeValue('gray.700', 'white');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const drawerBgHeader = useColorModeValue('linear-gradient(to right, #f0fdf4, #CAFFE099)', 'green.800');
    
    useEffect(() => {
        dispatch(fetchUserList(''));
    },[dispatch]);

    useEffect(() => {
        dispatch(fetchAuditLogs({
          pageNumber: pagePage,
          pageLimit: pageLimit,
          searchTerms: searchTerms,
        }))
    }, [dispatch, pagePage])

    useEffect(() => {
        if (logs) {
            const records = logs?.auditLogs?.returnedObject;
            setLogData(records?.data);
            setPagination({
            nextPage: records?.hasNextPage && records?.currentPage + 1 ,
            prevPage: records?.hasPreviousPage && records?.currentPage - 1,
            total: records?.totalCount,
            });
        }
    }, [logs]);

    const userData = users?.userlist?.returnedObject;
    const totalLogs = pagination?.total || 0;

    const preview = (item) => {
        setSelectedItem(item);
        drawerOnOpen();
    }

    const handleDownload = async () => {
        setDownloadLoading(true);
        try {
            const response = await downloadCSV('AuditLog');
            const url = window.URL.createObjectURL(new Blob([response]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', "auditlogs.csv");
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Download failed:", error);
        } finally {
            setDownloadLoading(false);
        }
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
    
    const handleSearch = () => {
        if(searchTerms !== ""){
            dispatch(
                fetchAuditLogs({
                pageNumber: pagePage,
                pageLimit: pageLimit,
                searchTerms: searchTerms,
              })
            )
        }
    }

    const handleReset = () => {
        dispatch(fetchAuditLogs({
          pageNumber: 1,
          pageLimit: pageLimit,
          sourceTerms: '',
        }))
        setSearchTerms("");
        setPagePage(1);
    };

    const changedItem = selectedItem?.newValue?.split(",");
    const oldchangedItem = selectedItem?.oldValue?.split(",");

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
                                <Icon as={FiClipboard} boxSize={5} color="green.600" />
                                <Heading size="md" color={headingColor}>
                                    Audit Logs
                                </Heading>
                            </HStack>
                            <Badge colorScheme="green" fontSize="sm" borderRadius="full" px={3} py={1}>
                                {totalLogs} Entries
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
                            {/* Search Input */}
                            <InputGroup maxW={{ base: "100%", md: "320px" }} size="md">
                                <InputLeftElement pointerEvents="none">
                                    <Icon as={FiSearch} color="gray.400" />
                                </InputLeftElement>
                                <Input
                                    placeholder="Search by action type"
                                    value={searchTerms}
                                    onChange={(e) => setSearchTerms(e.target.value)}
                                    borderColor="gray.300"
                                    _hover={{ borderColor: "gray.400" }}
                                    _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                                />
                            </InputGroup>
                            
                            {/* Action Buttons */}
                            <HStack spacing={3}>
                                <Button
                                    size="md"
                                    variant="outline"
                                    leftIcon={<Icon as={FiRefreshCw} />}
                                    colorScheme="gray"
                                    onClick={handleReset}
                                >
                                    Reset
                                </Button>
                                <Button
                                    size="md"
                                    variant="outline"
                                    leftIcon={<Icon as={FiSearch} />}
                                    colorScheme="green"
                                    onClick={handleSearch}
                                    isLoading={logs?.loading}
                                >
                                    Search
                                </Button>
                                <Button
                                    size="md"
                                    variant="outline"
                                    leftIcon={<Icon as={FiDownload} />}
                                    colorScheme="blue"
                                    onClick={handleDownload}
                                    isLoading={downloadloading}
                                >
                                    Export CSV
                                </Button>
                            </HStack>
                        </Flex>
                        
                        {/* Audit Logs Table */}
                        {logs?.loading ? (
                            <Flex justify="center" align="center" minH="400px" direction="column">
                                <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
                                <Text mt={2} color="gray.500">Loading audit data...</Text>
                            </Flex>
                        ) : (logData && logData?.length === 0) ? (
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
                                    <TableContainer w="100%" minH="600px">
                                        <Table variant="simple" size="md" w="100%">
                                            <Thead bg={tableHeadBg}>
                                                <Tr>
                                                    <Th fontSize="sm" color="gray.600">S/N</Th>
                                                    <Th fontSize="sm" color="gray.600">Timestamp</Th>
                                                    <Th fontSize="sm" color="gray.600">Username</Th>
                                                    <Th fontSize="sm" color="gray.600">Action Type</Th>
                                                    <Th fontSize="sm" color="gray.600">Action</Th>
                                                </Tr>
                                            </Thead>
                                            <Tbody>
                                                {logData?.map((e, index) => {
                                                    const formatDate = formatDateString(e?.createdDate);
                                                    return (
                                                        <Tr 
                                                            key={e.id}
                                                            bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                                                            _hover={{ bg: tableRowHoverBg }}
                                                            transition="background-color 0.2s"
                                                        >
                                                            <Td fontSize="sm" color={textColor}>{index + 1}</Td>
                                                            <Td fontSize="sm" color={textColor}>{formatDate}</Td>
                                                            <Td fontSize="sm" color={textColor} fontWeight="medium">
                                                                {`${e?.changedBy?.firstName} ${e?.changedBy?.lastname}`}
                                                            </Td>
                                                            <Td fontSize="sm">
                                                                <Badge 
                                                                    colorScheme="green" 
                                                                    variant="subtle" 
                                                                    px={2} 
                                                                    py={1}
                                                                    borderRadius="full"
                                                                >
                                                                    {e?.entityName}
                                                                </Badge>
                                                            </Td>
                                                            <Td>
                                                                <Tooltip label="View details">
                                                                    <IconButton
                                                                        icon={<FiEye />}
                                                                        variant="ghost"
                                                                        colorScheme="green"
                                                                        size="sm"
                                                                        aria-label="View audit details"
                                                                        onClick={() => preview(e)}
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
                                        Showing {getPaginationInfo?.from} to {getPaginationInfo?.to} of {totalLogs} audit entries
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
            
            {/* Audit Details Drawer */}
            <Drawer
                isOpen={drawerIsOpen}
                placement='right'
                size="md"
                onClose={drawerOnClose}
                finalFocusRef={btnRef}
            >
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerHeader 
                        bgGradient={drawerBgHeader}
                        color="gray.700"
                        px={6}
                        py={4}
                        borderBottomWidth="1px"
                    >
                        <HStack mb={2}>
                            <Icon as={FiList} mr={2} />
                            <Text fontWeight="bold">Audit Details</Text>
                        </HStack>
                        <Text fontSize="sm" fontWeight="normal" mt={1}>
                            {formatDateString(selectedItem?.createdDate)}
                        </Text>
                        <DrawerCloseButton color="gray.600" />
                    </DrawerHeader>

                    <DrawerBody p={6}>
                        <Box bg="gray.50" p={4} borderRadius="md" mb={6}>
                            <Text fontWeight="medium" mb={2} color="gray.500">User Information</Text>
                            <HStack>
                                <Tag colorScheme="green" size="md" borderRadius="full" px={3}>
                                    {`${selectedItem?.changedBy?.firstName} ${selectedItem?.changedBy?.lastname}`}
                                </Tag>
                                <Tag colorScheme="blue" size="md" borderRadius="full" px={3}>
                                    {selectedItem?.entityName}
                                </Tag>
                            </HStack>
                        </Box>
                        
                        <Divider my={4} />
                        
                        <Box mb={6}>
                            <HStack mb={3}>
                                <Badge colorScheme="green" px={2} py={1}>Current Values</Badge>
                                <Text fontSize="sm" fontWeight="medium" color="gray.600">Changes Made</Text>
                            </HStack>
                            <Box 
                                bg="white" 
                                p={4} 
                                borderRadius="md" 
                                borderWidth="1px" 
                                borderColor="gray.200"
                                boxShadow="sm"
                            >
                                <Stack spacing={2}>
                                    {changedItem?.map((item, index) => (
                                        <Text key={index} fontSize="sm" color="gray.600">{item}</Text>
                                    ))}
                                    {!changedItem || changedItem.length === 0 && (
                                        <Text fontSize="sm" color="gray.500" fontStyle="italic">No value changes recorded</Text>
                                    )}
                                </Stack>
                            </Box>
                        </Box>
                        
                        {(selectedItem?.oldValue !== "") && (
                            <Box>
                                <HStack mb={3}>
                                    <Badge colorScheme="orange" px={2} py={1}>Previous Values</Badge>
                                    <Text fontSize="sm" fontWeight="medium" color="gray.600">Before Changes</Text>
                                </HStack>
                                <Box 
                                    bg="white" 
                                    p={4} 
                                    borderRadius="md" 
                                    borderWidth="1px" 
                                    borderColor="gray.200"
                                    boxShadow="sm"
                                >
                                    <Stack spacing={2}>
                                        {oldchangedItem?.map((item, index) => (
                                            <Text key={index} fontSize="sm" color="gray.600">{item}</Text>
                                        ))}
                                    </Stack>
                                </Box>
                            </Box>
                        )}
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
            
            <FilterByDate 
                isOpen={isOpen}
                onClose={onClose}
                userData={userData}
                setFilterResult={setFilterResult}
                reqFunc={filterAuditLogsByName}
            />
        </DashboardLayout>
    );
}

export default AuditLogs;