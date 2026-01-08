import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Text,
  Grid,
  GridItem,
  useColorModeValue,
  VStack,
  Heading,
  ButtonGroup,
  Icon as ChakraIcon,
  Image,
} from "@chakra-ui/react";
import { FaChartPie, FaChartBar, FaCalendarAlt } from "react-icons/fa";
import Icon from "../../Assets/Icon.png";
import Icon2 from "../../Assets/Icon2.png";
import Icon3 from "../../Assets/Icon3.png";
import BudgetLayout from "../../Layout/BudgetLayout";
import BudgetAllocationChart from "../../components/Graphs/BudgetAllocationChart";
import StackBarChart from "../../components/Graphs/StackBarChart";
import { useDispatch, useSelector } from "react-redux";
import { fetchABudgetType, fetchBudgetCategory } from "../../redux/slices/budgetDbSlice";
import { formatBarData, formatchartData } from "../../utils/SelectFormat";
import { fetchBugdetReport } from "../../redux/slices/budgetReportSlice";
import { formatCurrency } from "../../utils/formatCurrency";

const BudgetOfficer = () => {
  const dispatch = useDispatch();
  const [filterType, setFilterType] = useState("yearly");
  const resReport = useSelector((state) => state.budgetReport);
  const res = useSelector((state) => state.budgetDashboard);
  const isLoading = resReport?.loading || res?.loading;
  
  // Background colors
  const bgMain = useColorModeValue("white", "gray.800");
  const bgCard = useColorModeValue("white", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const headingColor = useColorModeValue("green.700", "green.400");

  useEffect(() => {
    dispatch(fetchBugdetReport(filterType));
    dispatch(fetchBudgetCategory());
    dispatch(fetchABudgetType());
  }, [dispatch, filterType]);

  const reportResponse = resReport?.budgetReport?.returnedObject;
  const barchartResponse = res?.budget_category_chart?.returnedObject;
  const piechartResponse = res?.budget_type_chart?.returnedObject;
  const barchartData = formatBarData(barchartResponse);
  const piechartData = formatchartData(piechartResponse);

  // Filter buttons configuration
  const filterOptions = [
    { label: "Yearly", value: "yearly", icon: FaCalendarAlt },
    { label: "Monthly", value: "monthly", icon: FaCalendarAlt },
    { label: "Weekly", value: "weekly", icon: FaCalendarAlt },
    { label: "Daily", value: "daily", icon: FaCalendarAlt },
  ];

  // Custom card component for metric display
  const MetricCard = ({ title, value, subtitle, icon, gradientFrom, gradientTo, iconBg }) => {
    return (
      <Box
        borderRadius="lg"
        overflow="hidden"
        boxShadow="md"
        bg={bgCard}
        transition="transform 0.3s, box-shadow 0.3s"
        _hover={{ transform: "translateY(-5px)", boxShadow: "xl" }}
        height="100%"
      >
        <Box bgGradient={`linear(to-r, ${gradientFrom}, ${gradientTo})`} p={1} />
        <Flex p={5} alignItems="center">
          <Box 
            borderRadius="full" 
            bg={iconBg} 
            p={3} 
            mr={4}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {typeof icon === 'string' ? (
              <Image src={icon} alt={title} boxSize="24px" />
            ) : (
              <ChakraIcon as={icon} boxSize="24px" color="white" />
            )}
          </Box>
          <VStack alignItems="flex-start" spacing={0} flex={1}>
            <Text fontSize="sm" color="gray.500">
              {title}
            </Text>
            <Heading size="lg" color={gradientTo}>
              {value}
            </Heading>
            {subtitle && (
              <Text fontSize="xs" color="gray.500" mt={1}>
                {subtitle}
              </Text>
            )}
          </VStack>
        </Flex>
      </Box>
    );
  };

  // Format values for display
  const formattedRevenue = reportResponse?.totalRevenue ? formatCurrency(reportResponse.totalRevenue) : '₦0.00';
  const formattedExpenditure = reportResponse?.totalExpenditure ? formatCurrency(reportResponse.totalExpenditure) : '₦0.00';
  const formattedActualization = reportResponse?.percentageActualization ? `${reportResponse.percentageActualization}%` : '0%';

  return (
    <BudgetLayout>
      <VStack spacing={6} align="stretch" width="100%">
        {/* Header Section */}
        <Box 
          bg={bgMain} 
          p={6} 
          borderRadius="lg" 
          boxShadow="sm"
          borderLeft="4px solid"
          borderColor="green.500"
        >
          <Flex justifyContent="space-between" alignItems="center" mb={6}>
            <Heading as="h4" size="md" color={headingColor} fontWeight="600">
              Budget Dashboard
            </Heading>
            
            <ButtonGroup size="sm" isAttached variant="outline">
              {filterOptions.map((option) => (
                <Button
                  key={option.value}
                  leftIcon={<ChakraIcon as={option.icon} />}
                  colorScheme={filterType === option.value ? "green" : "gray"}
                  variant={filterType === option.value ? "solid" : "outline"}
                  onClick={() => setFilterType(option.value)}
                  fontWeight={filterType === option.value ? "bold" : "normal"}
                >
                  {option.label}
                </Button>
              ))}
            </ButtonGroup>
          </Flex>

          {/* Metrics Cards */}
          <Grid 
            templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} 
            gap={6}
          >
            <GridItem>
              <MetricCard
                title="Total Revenue"
                value={formattedRevenue}
                icon={Icon}
                gradientFrom="green.400"
                gradientTo="green.700"
                iconBg="green.500"
              />
            </GridItem>
            <GridItem>
              <MetricCard
                title="Total Expenditure"
                value={formattedExpenditure}
                icon={Icon2}
                gradientFrom="blue.400"
                gradientTo="blue.700"
                iconBg="blue.500"
              />
            </GridItem>
            <GridItem>
              <MetricCard
                title="Percentage Actualization"
                value={formattedActualization}
                subtitle="(Revenue and Expenditure summary)"
                icon={Icon3}
                gradientFrom="orange.400"
                gradientTo="red.500"
                iconBg="red.500"
              />
            </GridItem>
          </Grid>
        </Box>

        {/* Charts Section */}
        <Grid 
          templateColumns={{ base: "1fr", lg: "3fr 2fr" }} 
          gap={6}
        >
          {/* Bar Chart */}
          <GridItem>
            <Box 
              bg={bgMain} 
              p={6} 
              borderRadius="lg" 
              boxShadow="sm"
              position="relative"
              height="100%"
            >
              <Flex direction="column" height="100%">
                <Flex justifyContent="space-between" alignItems="center" mb={4}>
                  <Heading as="h5" size="sm" color={headingColor} display="flex" alignItems="center">
                    <ChakraIcon as={FaChartBar} mr={2} />
                    Budget Item Allocation
                  </Heading>
                </Flex>
                
                <Text fontSize="sm" color={headingColor} fontWeight="medium" mb={2}>
                  Amount (₦)
                </Text>
                
                <Box flex="1" minHeight="300px">
                  <StackBarChart data={barchartData} />
                </Box>
                
                <Text textAlign="center" fontSize="sm" color={headingColor} mt={2}>
                  Budget Item
                </Text>
              </Flex>
            </Box>
          </GridItem>
          
          {/* Pie Chart */}
          <GridItem>
            <Box 
              bg={bgMain} 
              p={6} 
              borderRadius="lg" 
              boxShadow="sm"
              height="100%"
            >
              <Flex direction="column" height="100%">
                <Heading as="h5" size="sm" color={headingColor} textAlign="center" mb={4} display="flex" alignItems="center" justifyContent="center">
                  <ChakraIcon as={FaChartPie} mr={2} />
                  Budget Allocation
                </Heading>
                
                <Text fontSize="sm" color={headingColor} fontWeight="medium" mb={2}>
                  Actual Budget (₦)
                </Text>
                
                <Box flex="1" display="flex" alignItems="center" justifyContent="center" minHeight="300px">
                  <BudgetAllocationChart data={piechartData} type={"value"} />
                </Box>
              </Flex>
            </Box>
          </GridItem>
        </Grid>
      </VStack>
    </BudgetLayout>
  );
};

export default BudgetOfficer;
