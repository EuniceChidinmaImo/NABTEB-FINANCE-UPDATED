import { 
    Box, 
    Button, 
    Flex, 
    HStack, 
    Icon, 
    Input, 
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
    FormControl,
    FormLabel,
    Grid,
    GridItem,
    useColorModeValue,
    Badge,
    InputGroup,
    InputLeftElement,
    Textarea,
} from '@chakra-ui/react'
import RevenueLayout from '../../Layout/RevenueLayout'
import { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJournal } from '../../redux/slices/journalSlice'
import { FiLoader, FiSearch, FiCalendar, FiPlus, FiRefreshCw, FiFileText } from 'react-icons/fi'
import { HiOutlineDocumentReport } from 'react-icons/hi'
import EmptyComponent from '../../components/EmptyComponent'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency'

const JournalReport = () => {
    const dispatch = useDispatch();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [summary, setSummary] = useState('');
    const res = useSelector((state) => state.journal);

    // Visual colors
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.50', 'gray.700');
    const filterBg = useColorModeValue('green.50', 'green.900');
    const headingColor = useColorModeValue('gray.700', 'white');
    const summaryBg = useColorModeValue('gray.50', 'gray.700');
    
    // Gradient colors
    const gradientStart = useColorModeValue('green.400', 'green.500');
    const gradientEnd = useColorModeValue('green.600', 'green.700');

    useEffect(() => {
        dispatch(
            fetchJournal({
            startDate: startDate,
            endDate: endDate,
            revenueSource: "",
            revenueCode: ""
        }));
    },[dispatch, startDate, endDate]);

    const data = res?.journal?.returnedObject;
    
    // Calculate totals for summary
    const totals = useMemo(() => {
        if (!data || data.length === 0) return { totalDebit: 0, totalCredit: 0, balance: 0 };
        
        const totalDebit = data.reduce((sum, item) => sum + (Number(item.debit) || 0), 0);
        const totalCredit = data.reduce((sum, item) => sum + (Number(item.credit) || 0), 0);
        const balance = totalDebit - totalCredit;
        
        return { totalDebit, totalCredit, balance };
    }, [data]);

    const handleSearch = () => {
        dispatch(
            fetchJournal({
                startDate: startDate,
                endDate: endDate,
                revenueSource: "",
                revenueCode: ""
            })
        );
    };
    
    const handleReset = () => {
        setStartDate('');
        setEndDate('');
        dispatch(
            fetchJournal({
                startDate: "",
                endDate: "",
                revenueSource: "",
                revenueCode: ""
            })
        );
    };
    
    return (
        <RevenueLayout>
            {/* Filter Card */}
            <Card
                boxShadow="sm"
                borderRadius="lg"
                overflow="hidden"
                borderColor={borderColor}
                bg={cardBg}
                mb={6}
            >
                <CardHeader 
                    bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`} 
                    py={4} 
                    px={6}
                >
                    <Flex justifyContent="space-between" alignItems="center">
                        <HStack spacing={3}>
                            <Icon as={HiOutlineDocumentReport} boxSize={5} color="white" />
                            <Heading size="md" color="white" fontWeight="semibold">
                                Journal Report
                            </Heading>
                        </HStack>
                        
                        <Link to="/current-journal-report">
                            <Button
                                leftIcon={<FiPlus />}
                                colorScheme="green"
                                variant="solid"
                                bg="white"
                                color="green.600"
                                _hover={{ bg: "green.50" }}
                                size="sm"
                                fontWeight="medium"
                            >
                                Generate New Report
                            </Button>
                        </Link>
                    </Flex>
                </CardHeader>
                <CardBody py={5} px={6} bg={filterBg}>
                    <Grid 
                        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(2, 1fr)" }}
                        gap={5}
                    >
                        <GridItem>
                            <FormControl>
                                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                                    Start Date <Text as="span" color="red.500">*</Text>
                                </FormLabel>
                                <InputGroup>
                                    <InputLeftElement pointerEvents="none">
                                        <Icon as={FiCalendar} color="gray.400" />
                                    </InputLeftElement>
                                    <Input
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        bg="white"
                                        borderColor="gray.300"
                                        _hover={{ borderColor: "gray.400" }}
                                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                                    />
                                </InputGroup>
                            </FormControl>
                        </GridItem>
                        
                        <GridItem>
                            <FormControl>
                                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                                    End Date <Text as="span" color="red.500">*</Text>
                                </FormLabel>
                                <InputGroup>
                                    <InputLeftElement pointerEvents="none">
                                        <Icon as={FiCalendar} color="gray.400" />
                                    </InputLeftElement>
                                    <Input
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        bg="white"
                                        borderColor="gray.300"
                                        _hover={{ borderColor: "gray.400" }}
                                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                                    />
                                </InputGroup>
                            </FormControl>
                        </GridItem>
                    </Grid>
                    
                    <Flex mt={5} justifyContent="flex-end" gap={3}>
                        <Button
                            leftIcon={<FiRefreshCw />}
                            variant="outline"
                            colorScheme="gray"
                            onClick={handleReset}
                            bg="white"
                            size="md"
                        >
                            Reset
                        </Button>
                        <Button
                            leftIcon={<FiSearch />}
                            colorScheme="green"
                            isLoading={res?.loading}
                            onClick={handleSearch}
                            size="md"
                        >
                            Search
                        </Button>
                    </Flex>
                </CardBody>
            </Card>
            
            {/* Journal Data Card */}
            <Card
                boxShadow="sm"
                borderRadius="lg"
                overflow="hidden"
                borderColor={borderColor}
                bg={cardBg}
            >
                <CardHeader 
                    py={4} 
                    px={6} 
                    borderBottomWidth="1px" 
                    borderColor={borderColor}
                    bg={tableHeadBg}
                >
                    <HStack spacing={3}>
                        <Icon as={FiFileText} color="green.500" />
                        <Heading size="sm" color={headingColor}>Journal Entries</Heading>
                    </HStack>
                </CardHeader>
                
                <CardBody p={0}>
                    {res?.loading ? (
                        <Flex justify="center" align="center" minH="300px" direction="column">
                            <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
                            <Text mt={2} color="gray.500">Loading journal data...</Text>
                        </Flex>
                    ) : data?.length === 0 ? (
                        <EmptyComponent />
                    ) : (
                        <Box overflow="auto">
                            <Box 
                                borderRadius="md" 
                                overflow="auto"
                                mx={6}
                                mb={6}
                                mt={4}
                                boxShadow="sm"
                            >
                                <TableContainer>
                                    <Table variant="simple">
                                        <Thead bg={tableHeadBg}>
                                            <Tr>
                                                <Th fontSize="sm" color="gray.600">S/N</Th>
                                                <Th fontSize="sm" color="gray.600">Date</Th>
                                                <Th fontSize="sm" color="gray.600">Revenue Source</Th>
                                                <Th fontSize="sm" color="gray.600">Revenue Code</Th>
                                                <Th fontSize="sm" color="gray.600">Debit</Th>
                                                <Th fontSize="sm" color="gray.600">Credit</Th>
                                            </Tr>
                                        </Thead>
                                        <Tbody>
                                            {data?.map((item, index) => (
                                                <Tr 
                                                    key={index}
                                                    bg={index % 2 === 0 ? tableRowBg : tableHeadBg}
                                                    _hover={{ bg: tableRowHoverBg }}
                                                    transition="background-color 0.2s"
                                                >
                                                    <Td fontSize="sm">{index + 1}</Td>
                                                    <Td fontSize="sm">{item?.date}</Td>
                                                    <Td fontSize="sm" fontWeight="medium">{item?.revenueResource}</Td>
                                                    <Td fontSize="sm">
                                                        <Badge variant="outline" colorScheme="purple">
                                                            {item?.revenueCode}
                                                        </Badge>
                                                    </Td>
                                                    <Td fontSize="sm" fontWeight={item.debit > 0 ? "medium" : "normal"} color={item.debit > 0 ? "green.600" : "gray.600"}>
                                                        {formatCurrency(item?.debit)}
                                                    </Td>
                                                    <Td fontSize="sm" fontWeight={item.credit > 0 ? "medium" : "normal"} color={item.credit > 0 ? "blue.600" : "gray.600"}>
                                                        {formatCurrency(item?.credit)}
                                                    </Td>
                                                </Tr>
                                            ))}
                                        </Tbody>
                                    </Table>
                                </TableContainer>
                            </Box>
                        </Box>
                    )}
                </CardBody>
            </Card>
            <Box mt={5} mb={5}>
            <Box 
                p={4} 
                bg="white" 
                borderRadius="md" 
                boxShadow="sm"
                borderLeft="4px solid"
                borderColor="green.500"
            >
                <FormControl>
                    <FormLabel fontWeight="semibold" color="gray.700">Journal Summary/Notes</FormLabel>
                    <Textarea
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Enter any additional notes or summary for this journal voucher..."
                        size="md"
                        rows={4}
                        bg="white"
                        borderColor="gray.300"
                        _hover={{ borderColor: "green.300" }}
                        _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                        resize="vertical"
                    />
                </FormControl>
                <Flex justify="flex-end" mt={3}>
                    <Button 
                        colorScheme="green" 
                        size="sm" 
                        onClick={() => console.log('Summary saved:', summary)}
                    >
                        Save Notes
                    </Button>
                </Flex>
            </Box>
        </Box>
    </RevenueLayout>
    )
}

export default JournalReport;