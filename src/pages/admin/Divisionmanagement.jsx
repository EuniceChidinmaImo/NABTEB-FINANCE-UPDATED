import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardHeader,
  CardBody,
  Container,
  Flex,
  HStack,
  Heading,
  Icon,
  InputGroup,
  InputLeftElement,
  Input,
  Badge,
  Button,
  Text,
  useDisclosure,
  useColorModeValue,
  SimpleGrid,
} from "@chakra-ui/react";
import DashboardLayout from "../../Layout/DashboardLayout";
import Division from "../../components/Division";
import { useDispatch, useSelector } from "react-redux";
import { fetchDivisions } from "../../redux/slices/divisionSlice";
import AddDivisionModal from "../../Modals/AddDivisionModal";
import { FiSearch, FiPlus, FiDownload, FiRefreshCw, FiUsers, FiLoader } from "react-icons/fi";
import EmptyComponent from "../../components/EmptyComponent";
import { downloadCSV } from "../../services/downloadService";

const DivisionManagement = () => {
  
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  const [searchTerms, setSearchTerms] = useState("");
  const res = useSelector((state) => state.divisions);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Visual theme settings
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const headerColor = useColorModeValue('gray.700', 'white');

  useEffect(() => {
    dispatch(fetchDivisions(''));
  }, [dispatch]);

  const data = res?.division?.returnedObject?.data || [];
  
  // Calculate metrics
  const totalDivisions = data?.length || 0;
  
  const handleChange = (value) => {
    setSearchTerms(value);
    if (value === "") {
      dispatch(fetchDivisions(''));
    }
  };

  const handleSearch = () => {
    if (searchTerms.trim()) {
      dispatch(fetchDivisions(searchTerms));
    }
  };
  
  const handleReset = () => {
    setSearchTerms("");
    dispatch(fetchDivisions(''));
  };
  
  const handleDownload = async () => {
    try {
      const response = await downloadCSV('Division');
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', "divisions.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Failed to download CSV:", error);
    }
  };

  return (
    <DashboardLayout>
      <Container maxW="full" p={0}>
        {/* Main Division Card */}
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
                <Icon as={FiUsers} boxSize={5} color="green.600" />
                <Heading size="md" color={headerColor}>
                  Manage Divisions
                </Heading>
              </HStack>
              <Badge colorScheme="green" fontSize="sm" borderRadius="full" px={3} py={1}>
                {/* {totalDivisions}  */}
                0 Divisions
              </Badge>
            </Flex>
          </CardHeader>
          
          <CardBody pt={0} px={6} pb={6}>
            {/* <Flex 
              justifyContent="space-between" 
              alignItems="center" 
              mb={6} 
              mt={2}
              flexDir={{ base: "column", md: "row" }}
              gap={{ base: 4, md: 0 }}
            >
              <InputGroup maxW={{ base: "100%", md: "320px" }} size="md">
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search divisions by name or code"
                  value={searchTerms}
                  onChange={(e) => handleChange(e.target.value)}
                  borderColor="gray.300"
                  _hover={{ borderColor: "gray.400" }}
                  _focus={{ borderColor: "green.500", boxShadow: "0 0 0 1px var(--chakra-colors-green-500)" }}
                />
              </InputGroup>
            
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
                  isLoading={res?.loading}
                >
                  Search
                </Button>
                <Button
                  size="md"
                  variant="outline"
                  leftIcon={<Icon as={FiDownload} />}
                  colorScheme="blue"
                  onClick={handleDownload}
                >
                  Export CSV
                </Button>
                <Button
                  size="md"
                  variant="solid"
                  leftIcon={<Icon as={FiPlus} />}
                  colorScheme="green"
                  onClick={onOpen}
                >
                  New Division
                </Button>
              </HStack>
            </Flex> */}
            
            {/* Division Table */}
            {/* <Box 
              borderRadius="lg" 
              overflow="hidden" 
              boxShadow="sm"
              borderWidth="1px"
              borderColor={borderColor}
            >
              {res?.loading ? (
                <Flex justify="center" align="center" minH="400px" direction="column">
                  <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
                  <Text mt={2} color="gray.500">Loading divisions data...</Text>
                </Flex>
              ) : data?.length === 0 ? (
                <Box py={6}>
                  <EmptyComponent />
                </Box>
              ) : (
                <Division 
                  data={data}
                  setSelectedItem={setSelectedItem}
                  onOpenDivision={onOpen}
                  setIsEditing={setIsEditing}
                />
              )}
            </Box> */}
         
            <Flex 
              direction="column" 
              align="center" 
              justify="center" 
              minH="400px" 
              py={12}
              textAlign="center"
            >
              {/* Main Icon */}
              <Box
                p={8}
                borderRadius="full"
                bg={useColorModeValue('green.50', 'green.900')}
                mb={6}
                position="relative"
              >
                <Icon 
                  as={FiUsers} 
                  boxSize={16} 
                  color={useColorModeValue('green.500', 'green.300')}
                />
                {/* Decorative rings */}
                <Box
                  position="absolute"
                  top="-2"
                  left="-2"
                  right="-2"
                  bottom="-2"
                  borderRadius="full"
                  border="2px dashed"
                  borderColor={useColorModeValue('green.200', 'green.600')}
                  animation="spin 20s linear infinite"
                />
              </Box>

              {/* Coming Soon Text */}
              <Heading 
                size="xl" 
                color={useColorModeValue('gray.700', 'white')}
                mb={4}
                fontWeight="bold"
              >
                Coming Soon
              </Heading>
              
              <Text 
                fontSize="lg" 
                color={useColorModeValue('gray.600', 'gray.300')}
                mb={2}
                maxW="md"
              >
                Division Management System
              </Text>
              
              <Text 
                fontSize="md" 
                color={useColorModeValue('gray.500', 'gray.400')}
                mb={8}
                maxW="lg"
                lineHeight="1.6"
              >
                We're working hard to bring you a comprehensive division management experience. 
                Stay tuned for features like division creation, editing, and advanced analytics.
              </Text>
            </Flex>
          </CardBody>
        </Card>
      </Container>
      
      {/* Modals */}
      <AddDivisionModal 
        isOpen={isOpen} 
        onClose={onClose} 
      />
    </DashboardLayout>
  );
};

export default DivisionManagement;
