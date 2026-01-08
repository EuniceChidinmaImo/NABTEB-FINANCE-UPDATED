import React, { useEffect, useState } from "react";
import DashboardLayout from "../../Layout/DashboardLayout";
import MgtComponent from "../../components/MgtComponent";
import { userMgtDataHead } from "../../MockData/data";
import HeaderComponent from "../../components/HeaderComponent";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserList } from "../../redux/slices/userSlice";
import { downloadCSV } from "../../services/downloadService";
import { 
  Box, 
  Card, 
  CardHeader, 
  CardBody, 
  Flex, 
  Heading, 
  Icon, 
  Text, 
  HStack, 
  useColorModeValue,
  InputGroup,
  InputLeftElement,
  Input,
  Button,
  Badge
} from "@chakra-ui/react";
import { FiLoader, FiUsers, FiSearch, FiDownload } from "react-icons/fi";
import EmptyComponent from '../../components/EmptyComponent';
import { IoReload } from "react-icons/io5";

const UserManagement = () => {
  const dispatch = useDispatch();
  const [searchTerms, setSearchTerms] = useState("");
  const users = useSelector((state) => state.users);

  // Visual colors
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const headingColor = useColorModeValue('gray.700', 'white');
  
  // Gradient colors
  const gradientStart = useColorModeValue('green.400', 'green.500');
  const gradientEnd = useColorModeValue('green.600', 'green.700');

  useEffect(() => {
    dispatch(fetchUserList(''));
  },[dispatch]);

  const data = users?.userlist?.returnedObject?.data;
  
  // Search handler
  const handleSearch = () => {
    dispatch(fetchUserList(searchTerms));
  };
  
  // Reset search
  const handleReset = () => {
    setSearchTerms("");
    dispatch(fetchUserList(''));
  };
  
  // Download CSV
  const handleDownload = async () => {
    try {
      const response = await downloadCSV('Account');
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', "users.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Failed to download CSV:", error);
    }
  };

  return (
    <DashboardLayout>
      <Card 
        boxShadow="sm" 
        borderRadius="lg" 
        overflow="hidden"
        borderColor={borderColor}
        bg={cardBg}
        mb={6}
      >
        <Box bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`} p={1} />
        <CardHeader py={4} px={6}>
          <Flex justifyContent="space-between" alignItems="center">
            <HStack spacing={3}>
              <Icon as={FiUsers} boxSize={5} color="green.600" />
              <Heading size="md" color={headingColor}>
                Manage Users
              </Heading>
            </HStack>
            <Badge colorScheme="green" fontSize="sm" borderRadius="full" px={3} py={1}>
              {data?.length || 0} Users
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
                placeholder="Search users by name or email"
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
                leftIcon={<Icon as={IoReload} />}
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
                isLoading={users?.loading}
              >
                Search
              </Button>
              <Button
                size="md"
                variant="solid"
                leftIcon={<Icon as={FiDownload} />}
                colorScheme="green"
                onClick={handleDownload}
              >
                Export CSV
              </Button>
            </HStack>
          </Flex>
          
          {/* User Management Table */}
          {users?.loading ? (
            <Flex justify="center" align="center" minH="400px" direction="column">
              <Icon as={FiLoader} w={8} h={8} className="animate-spin" color="green.500" />
              <Text mt={2} color="gray.500">Loading user data...</Text>
            </Flex>
          ) : data?.length === 0 ? (
            <Box py={6}>
              <EmptyComponent />
            </Box>
          ) : (
            <Box overflow="hidden" borderRadius="lg" boxShadow="sm">
              <MgtComponent
                head={userMgtDataHead}
                data={data}
                hasAction={true}
              />
            </Box>
          )}
        </CardBody>
      </Card>
    </DashboardLayout>
  );
};
export default UserManagement;
