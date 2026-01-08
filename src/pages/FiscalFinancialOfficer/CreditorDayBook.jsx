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
  Box,
  Button,
  Card,
  CardHeader,
  CardBody,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react'
import { FiLoader, FiCalendar } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCreditorDayBook } from '../../redux/slices/fiscalSlice'
import EmptyComponent from '../../components/EmptyComponent'

const CreditorDayBook = () => {

  let today = new Date();
  let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  
  // Initialize state with formatted default dates
  const [startDate, setStartDate] = useState(currentMonth.toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(today.toISOString().split('T')[0]);

  // Visual theme settings
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const tableHeadBg = useColorModeValue('gray.50', 'gray.700');
  const tableRowBg = useColorModeValue('white', 'gray.800');
  const tableRowHoverBg = useColorModeValue('gray.100', 'gray.700');
  const headingColor = useColorModeValue('gray.700', 'white');
  const textColor = useColorModeValue('gray.600', 'gray.400');
  const filterBg = useColorModeValue('gray.50', 'gray.700');
  const gradientStart = useColorModeValue('green.400', 'green.500'); // Changed to green gradient
  const gradientEnd = useColorModeValue('green.600', 'green.700');   // Changed to green gradient
  const iconColor = useColorModeValue("gray.500", "gray.400");

  const dispatch = useDispatch();
  const response = useSelector((state) => state.fiscal);

  useEffect(() => {
    // Fetch data when startDate or endDate changes
    dispatch(fetchCreditorDayBook({ startDate, endDate }));
  },[dispatch, startDate, endDate])

  const data = response?.creditorDaybook;

  const handleFilter = () => {
    // This function can be used if we add an explicit search button
    // For now, useEffect handles refetching on date change
    dispatch(fetchCreditorDayBook({ startDate, endDate }));
  };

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
            Creditor Daybook
          </Heading>
        </CardHeader>
        <CardBody p={6}>
          <Box bg={filterBg} p={6} borderRadius="md" shadow="sm" mb={6}>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr) auto" }} gap={6} alignItems="flex-end">
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="start-date" color={textColor}>Start Date</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FiCalendar} color={iconColor} />
                    </InputLeftElement>
                    <Input
                      id="start-date"
                      type="date"
                      bg={useColorModeValue('white', 'gray.800')}
                      borderColor={borderColor}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      _hover={{ borderColor: 'gray.400' }}
                      _focus={{ borderColor: 'blue.500', boxShadow: `0 0 0 1px ${useColorModeValue('blue.500', 'blue.300')}` }}
                    />
                  </InputGroup>
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="end-date" color={textColor}>End Date</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FiCalendar} color={iconColor} />
                    </InputLeftElement>
                    <Input
                      id="end-date"
                      type="date"
                      bg={useColorModeValue('white', 'gray.800')}
                      borderColor={borderColor}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      _hover={{ borderColor: 'gray.400' }}
                      _focus={{ borderColor: 'blue.500', boxShadow: `0 0 0 1px ${useColorModeValue('blue.500', 'blue.300')}` }}
                    />
                  </InputGroup>
                </FormControl>
              </GridItem>
              {/* Optional: Add a search button if needed later
              <GridItem>
                <Button
                  leftIcon={<FiSearch />}
                  bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
                  color={"white"}
                  onClick={handleFilter}
                  _hover={{ bgGradient: \`linear(to-r, ${gradientEnd}, ${gradientStart})\`, shadow: "md" }}
                  w="full"
                  h="3rem" 
                >
                  Search
                </Button>
              </GridItem>
              */}
            </Grid>
          </Box>

          {response?.loading ? (
            <Flex justify="center" align="center" h="300px">
              <VStack spacing={4}>
                <Icon as={FiLoader} w={10} h={10} className="animate-spin" color={gradientStart} />
                <Text color={textColor}>Loading creditor data...</Text>
              </VStack>
            </Flex>
          ) : (data?.length === 0 || !data) ? (
            <EmptyComponent message="No creditor daybook entries found for the selected period." />
          ) : (
            <TableContainer borderWidth="1px" borderColor={borderColor} borderRadius="md">
              <Table variant="simple">
                <Thead bg={tableHeadBg}>
                  <Tr>
                    <Th color={headingColor}>S/N</Th>
                    <Th color={headingColor}>Beneficiary Name</Th>
                    <Th color={headingColor}>Voucher Number</Th>
                    <Th color={headingColor}>Description</Th>
                    <Th color={headingColor} isNumeric>Amount</Th>
                    <Th color={headingColor} textAlign="center">Vouchering Date</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {data?.map((e, index) => (
                    <Tr 
                      key={index} 
                      bg={tableRowBg} 
                      _hover={{ bg: tableRowHoverBg, cursor: 'pointer' }}
                      borderBottomWidth="1px"
                      borderColor={borderColor}
                    >
                      <Td fontSize="sm" color={textColor}>{index + 1}</Td>
                      <Td fontSize="sm" color={textColor}>{e?.beneficiaryName}</Td>
                      <Td fontSize="sm" color={textColor}>{e?.voucherNumber}</Td>
                      <Td fontSize="sm" color={textColor}>{e?.description}</Td>
                      <Td fontSize="sm" color={textColor} isNumeric>{e?.totalAmount}</Td>
                      <Td fontSize="sm" color={textColor} textAlign="center">{e?.voucheringDate}</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          )}
        </CardBody>
      </Card>
   </FiscialLayout>
  )
}

export default CreditorDayBook