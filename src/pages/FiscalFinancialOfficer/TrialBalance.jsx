import { useEffect, useState } from 'react'
import FiscialLayout from '../../Layout/FiscialLayout'
import { 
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
    Icon, 
    Select,
    Box,
    Card,
    CardHeader,
    CardBody,
    Flex,
    FormControl,
    FormLabel,
    Grid,
    GridItem,
    Heading,
    VStack,
    useColorModeValue, 
} from '@chakra-ui/react'
import {  FiLoader, FiCalendar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTrialBalance } from '../../redux/slices/fiscalSlice'
import EmptyComponent from '../../components/EmptyComponent'
import { monthList } from '../../utils/formatdate'

const TrialBalance = () => {

    const dispatch = useDispatch();
    // Default to current month and year if possible, or keep existing defaults
    const today = new Date();
    const [month, setMonth] = useState(today.getMonth() + 1); // Default to current month (1-indexed)
    const [currentYear, setCurrentYear] = useState(today.getFullYear()); // Default to current year
    
    const response = useSelector((state) => state.fiscal);

    // Visual theme settings
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
    const tableRowBg = useColorModeValue('white', 'gray.800');
    const tableRowHoverBg = useColorModeValue('gray.100', 'gray.700');
    const headingColor = useColorModeValue('gray.700', 'white');
    const textColor = useColorModeValue('gray.600', 'gray.400');
    const filterBg = useColorModeValue('gray.50', 'gray.700');
    const gradientStart = useColorModeValue('green.400', 'green.500'); 
    const gradientEnd = useColorModeValue('green.600', 'green.700');   
    const iconColor = useColorModeValue("gray.500", "gray.400"); // For potential future icons

    useEffect(() => {
        if(!month || !currentYear ) return;
        dispatch(fetchTrialBalance({year: parseInt(currentYear), month: parseInt(month)}))
    }, [dispatch, month, currentYear]);

    const data = response?.trialBalance;
    const newYear = new Date().getFullYear();
    const years = [];

    for (let year = 2020; year <= newYear; year++) {
      years.push(year);
    }

  return (
    <FiscialLayout>
      <Card bg={cardBg} shadow="lg" borderRadius="lg">
        <CardHeader
          bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
          borderTopRadius="lg"
          py={4}
          px={6}
        >
          <Heading as="h2" size="lg" color="white">
            Trial Balance
          </Heading>
        </CardHeader>
        <CardBody p={6}>
          <Box bg={filterBg} p={6} borderRadius="md" shadow="sm" mb={6}>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6} alignItems="flex-end">
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="month-select" color={textColor}>Select Month</FormLabel>
                  <Select 
                    id="month-select"
                    bg={useColorModeValue('white', 'gray.800')}
                    borderColor={borderColor}
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    _hover={{ borderColor: 'gray.400' }}
                    _focus={{ borderColor: 'teal.500', boxShadow: `0 0 0 1px ${useColorModeValue('teal.500', 'teal.300')}` }}
                  >
                    {/* <option value="">Select Month</option> */}
                    {monthList?.map((m, index) => (
                        <option key={index} value={index + 1}>{m}</option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="year-select" color={textColor}>Select Year</FormLabel>
                  <Select 
                    id="year-select"
                    bg={useColorModeValue('white', 'gray.800')}
                    borderColor={borderColor}
                    value={currentYear}
                    onChange={(e) => setCurrentYear(e.target.value)}
                    _hover={{ borderColor: 'gray.400' }}
                    _focus={{ borderColor: 'teal.500', boxShadow: `0 0 0 1px ${useColorModeValue('teal.500', 'teal.300')}` }}
                  >
                    {/* <option value="">Select Year</option> */}
                    {years.map((y) => (
                    <option key={y} value={y}>
                        {y}
                    </option>
                    ))}
                  </Select>
                </FormControl>
              </GridItem>
            </Grid>
          </Box>

        {response?.loading ? (
          <Flex justify="center" align="center" h="300px">
            <VStack spacing={4}>
              <Icon as={FiLoader} w={10} h={10} className="animate-spin" color={gradientStart} />
              <Text color={textColor}>Loading trial balance...</Text>
            </VStack>
          </Flex>
        ) : (data?.length === 0 || !data) ? (
          <EmptyComponent message="No trial balance data found for the selected period." />
        ) : (
          <TableContainer borderWidth="1px" borderColor={borderColor} borderRadius="md">
            <Table variant="simple">
              <Thead bg={tableHeadBg}>
                <Tr>
                  <Th color={headingColor}>S/N</Th>
                  <Th color={headingColor}>Account Name</Th>
                  <Th color={headingColor} isNumeric>Opening Bal</Th>
                  <Th color={headingColor} isNumeric>Credit Amount</Th>
                  <Th color={headingColor} isNumeric>Debit Amount</Th>
                  <Th color={headingColor} isNumeric>Closing Bal</Th>
                </Tr>
              </Thead>
              <Tbody>
                {data?.map((e, index) => {
                  return (
                    <Tr 
                      key={index} 
                      bg={tableRowBg} 
                      _hover={{ bg: tableRowHoverBg, cursor: 'pointer' }}
                      borderBottomWidth="1px"
                      borderColor={borderColor}
                    >
                      <Td fontSize={"sm"} color={textColor}>
                        {index + 1}
                      </Td>
                      <Td fontSize={"sm"} color={textColor}>
                        {e?.accountName}
                      </Td>
                      <Td fontSize={"sm"} color={textColor} isNumeric>
                        {e?.openingBalance}
                      </Td>
                      <Td fontSize={"sm"} color={textColor} isNumeric>
                        {e?.creditAmount}
                      </Td>
                      <Td fontSize={"sm"} color={textColor} isNumeric>
                        {e?.debitAmount}
                      </Td>
                      <Td
                        fontSize={"sm"}
                        color={textColor}
                        isNumeric // Changed from textAlign: center to isNumeric for consistency
                      >
                        {e?.closingBalance}
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </TableContainer>
        )}
        </CardBody>
      </Card>
   </FiscialLayout>
  )
}

export default TrialBalance