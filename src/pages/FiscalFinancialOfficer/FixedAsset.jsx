import { 
    Button, 
    HStack, 
    Stack, 
    Text, 
    TableContainer,
    Table,
    Thead,
    Tr,
    Th,
    Tbody,
    Td,
    Icon,
    Box,
    Card,
    CardHeader,
    CardBody,
    Flex,
    Heading,
    VStack,
    useColorModeValue,
    Input,
    InputGroup,
    InputLeftElement,
    Button as ChakraButton,
 } from '@chakra-ui/react'
import FiscialLayout from '../../Layout/FiscialLayout'
import { FiLoader, FiSearch, FiPlusCircle } from 'react-icons/fi'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchFixedAssetRegister } from '../../redux/slices/fiscalSlice'
import EmptyComponent from '../../components/EmptyComponent'

const FixedAsset = () => {

    const dispatch = useDispatch();
    const response = useSelector((state) => state.fiscal);
    const [searchTerm, setSearchTerm] = useState("");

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
    const iconColor = useColorModeValue("gray.500", "gray.400");

    useEffect(() => {
        dispatch(fetchFixedAssetRegister({usefulLife: 5, residualValue: 0}))
    }, [dispatch]) 

    const data = response?.fixedAssetRegister;
    
    const filteredData = data?.journalReports?.filter(item => 
        item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.accountNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <FiscialLayout>
      <Card bg={cardBg} shadow="lg" borderRadius="lg">
        <CardHeader
          bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
          borderTopRadius="lg"
          py={4}
          px={6}
        >
          <Flex justify="space-between" align="center">
            <Heading as="h2" size="lg" color="white">
              Fixed Asset Register
            </Heading>
            <ChakraButton 
                leftIcon={<FiPlusCircle />} 
                colorScheme="whiteAlpha" 
                variant="outline"
                _hover={{ bg: "whiteAlpha.300" }}
            >
                Add New Asset
            </ChakraButton>
          </Flex>
        </CardHeader>
        <CardBody p={6}>
            <Box bg={filterBg} p={4} borderRadius="md" shadow="sm" mb={6}>
                <InputGroup>
                    <InputLeftElement pointerEvents="none">
                        <Icon as={FiSearch} color={iconColor} />
                    </InputLeftElement>
                    <Input 
                        type="text" 
                        placeholder="Search assets by name, code, or account number..." 
                        bg={useColorModeValue('white', 'gray.800')}
                        borderColor={borderColor}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        _hover={{ borderColor: 'gray.400' }}
                        _focus={{ borderColor: 'cyan.500', boxShadow: `0 0 0 1px ${useColorModeValue('cyan.500', 'cyan.300')}` }}
                    />
                </InputGroup>
            </Box>

        {response?.loading ? (
          <Flex justify="center" align="center" h="300px">
            <VStack spacing={4}>
                <Icon as={FiLoader} w={10} h={10} className="animate-spin" color={gradientStart} />
                <Text color={textColor}>Loading fixed assets...</Text>
            </VStack>
          </Flex>
        ) : (filteredData?.length === 0) ? (
          <EmptyComponent message={searchTerm ? "No assets found matching your search." : "No fixed assets available."} />
        ) : (
          <TableContainer borderWidth="1px" borderColor={borderColor} borderRadius="md">
            <Table variant="simple" size="sm">
              <Thead bg={tableHeadBg}>
                <Tr>
                  <Th color={headingColor}>S/N</Th>
                  <Th color={headingColor}>Name</Th>
                  <Th color={headingColor}>Code</Th>
                  <Th color={headingColor}>Account Number</Th>
                  <Th color={headingColor} isNumeric>Purchase Value</Th>
                  <Th color={headingColor} isNumeric>Depreciation Value</Th>
                  <Th color={headingColor} isNumeric>Netbook Value</Th>
                  <Th color={headingColor}>Purchase Date</Th>
                  <Th color={headingColor}>Location</Th>
                  <Th color={headingColor}>Voucher Number</Th>
                </Tr>
              </Thead>
              <Tbody>
                {
                filteredData?.map((e, index) => {
                  return (
                    <Tr 
                        key={e?.id || index}
                        bg={tableRowBg} 
                        _hover={{ bg: tableRowHoverBg, cursor: 'pointer' }}
                        borderBottomWidth="1px"
                        borderColor={borderColor}
                    >
                      <Td fontSize={"xs"} color={textColor}>{index + 1}</Td>
                      <Td fontSize={"xs"} color={textColor}>{e?.description || e?.name || 'N/A'}</Td> 
                      <Td fontSize={"xs"} color={textColor}>{e?.code || 'N/A'}</Td>
                      <Td fontSize={"xs"} color={textColor}>{e?.accountNumber || 'N/A'}</Td>
                      <Td fontSize={"xs"} color={textColor} isNumeric>{e?.purchaseValue || 0}</Td>
                      <Td fontSize={"xs"} color={textColor} isNumeric>{e?.depreciationValue || 0}</Td>
                      <Td fontSize={"xs"} color={textColor} isNumeric>{e?.netBookValue || e?.netBalance || 0}</Td>
                      <Td fontSize={"xs"} color={textColor}>{e?.purchaseDate || 'N/A'}</Td>
                      <Td fontSize={"xs"} color={textColor}>{e?.location || 'N/A'}</Td>
                      <Td fontSize={"xs"} color={textColor}>{e?.voucherNumber || 'N/A'}</Td>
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

export default FixedAsset