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
  useDisclosure,
  useColorModeValue,
} from "@chakra-ui/react";
import DashboardLayout from "../../Layout/DashboardLayout";
import ApprovalFlow from '../../components/Approvalflow';
import { useDispatch, useSelector } from "react-redux";
import { fetchGetWorkFlow, getAllApprovalProcess } from "../../redux/slices/workflowSlice";
import { fetchDivisions } from "../../redux/slices/divisionSlice";
import AddApprovalModal from "../../Modals/AddApproval";
import { FiSearch, FiDownload, FiRefreshCw, FiSettings } from "react-icons/fi";
import { downloadCSV } from "../../services/downloadService";

const ApprovedWork = () => {
  const dispatch = useDispatch();
  const [searchTerms, setSearchTerms] = useState("");
  const { isOpen, onClose, onOpen } = useDisclosure();
  const res = useSelector((state) => state.workflow);
  const divisions = useSelector((state) => state.divisions);

  // Visual theme settings
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const headerColor = useColorModeValue('gray.700', 'white');

  useEffect(() => {
    dispatch(fetchGetWorkFlow(''));
    dispatch(getAllApprovalProcess());
    dispatch(fetchDivisions(''));
  },[dispatch]);

  const data = res?.workflow?.returnedObject;
  const allApprovalProcess = res?.allApprovalProcess?.returnedObject;
  
  // Calculate metrics
  const totalWorkflows = data?.length || 0;
  
  const handleChange = (value) => {
    setSearchTerms(value);
    if (value === "") {
      dispatch(fetchGetWorkFlow(''));
    }
  };

  const handleSearch = () => {
    if (searchTerms.trim()) {
      dispatch(fetchGetWorkFlow(searchTerms));
    }
  };
  
  const handleReset = () => {
    setSearchTerms("");
    dispatch(fetchGetWorkFlow(''));
  };
  
  const handleDownload = async () => {
    try {
      const response = await downloadCSV('Aproval');
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', "approval-workflows.csv");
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
        {/* Main Workflow Card */}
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
                <Icon as={FiSettings} boxSize={5} color="green.600" />
                <Heading size="md" color={headerColor}>
                  Approval Workflows
                </Heading>
              </HStack>
              <Badge colorScheme="green" fontSize="sm" borderRadius="full" px={3} py={1}>
                {totalWorkflows} Workflows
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
                  placeholder="Search workflows by name"
                  value={searchTerms}
                  onChange={(e) => handleChange(e.target.value)}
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
                {/* <Button
                  size="md"
                  variant="solid"
                  leftIcon={<Icon as={FiPlus} />}
                  colorScheme="green"
                  onClick={onOpen}
                >
                  Add Workflow
                </Button> */}
              </HStack>
            </Flex>
            
            {/* Approval Flow Table */}
            <Box 
              borderRadius="lg" 
              overflow="hidden" 
              boxShadow="sm"
              borderWidth="1px"
              borderColor={borderColor}
            >
              <ApprovalFlow 
                data={data} 
                isLoading={res?.loading}
                allApprovalProcess={allApprovalProcess}
                divisions={divisions?.division?.returnedObject}
              />
            </Box>
          </CardBody>
        </Card>
      </Container>
      
      {/* Modals */}
      <AddApprovalModal
        isMainOpen={isOpen}
        onMainClose={onClose}
        allApprovalProcess={allApprovalProcess}
        divisions={divisions?.division?.returnedObject}
      />
    </DashboardLayout>
  );
};

export default ApprovedWork;
