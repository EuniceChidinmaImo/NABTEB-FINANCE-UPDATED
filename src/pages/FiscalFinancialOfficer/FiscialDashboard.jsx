import {
  Box,
  Button,
  HStack,
  Grid,
  SimpleGrid,
  Text,
  useColorModeValue,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Icon,
} from "@chakra-ui/react";
import BudgetAllocationChart from "../../components/Graphs/BudgetAllocationChart";
import StackBarChart from "../../components/Graphs/StackBarChart";
import FiscialLayout from "../../Layout/FiscialLayout";
import { FiDollarSign, FiTrendingUp, FiActivity } from "react-icons/fi";

const mockReportResponse = {
  totalRevenue: 500000,
  totalExpenditure: 350000,
  percentageActualization: 70,
};

const FisicalDashboard = () => {

  // const dispatch = useDispatch();
  // const resReport = useSelector((state) => state.budgetReport);
  // const res = useSelector((state) => state.budgetDashboard);

  // useEffect(() => {
  //   dispatch(fetchBugdetReport());
  //   dispatch(fetchBudgetCategory());
  //   dispatch(fetchABudgetType());
  // },[dispatch])

  // const reportResponse = resReport?.budgetReport?.returnedObject || mockReportResponse;
  // const barchartResponse = res?.budget_category_chart?.returnedObject;
  // const piechartResponse = res?.budget_type_chart?.returnedObject;
  // const barchartData = formatBarData(barchartResponse); // Ensure formatBarData is defined if used
  // const piechartData = formatchartData(piechartResponse); // Ensure formatchartData is defined if used
  
  // Using mock data for now
  const reportResponse = mockReportResponse;

  const cardBg = useColorModeValue("white", "gray.800");
  const textColor = useColorModeValue("gray.600", "gray.300");
  const statLabelColor = useColorModeValue("gray.500", "gray.400");
  const chartCardBg = useColorModeValue("white", "gray.700");
  const buttonColorScheme = "green";

  return (
    <FiscialLayout>
      <Card borderRadius="lg" boxShadow="lg" bg={cardBg} m={4}>
        <CardHeader
          bgGradient="linear(to-r, green.400, green.600)"
          color="white"
          py={4}
          px={6}
          borderTopRadius="lg"
        >
          <Heading as="h2" size="lg">
            Fiscal Dashboard
          </Heading>
        </CardHeader>
        <CardBody p={6}>
          <HStack spacing={4} mb={6}>
            {["Yearly", "Monthly", "Weekly", "Daily"].map((period) => (
              <Button
                key={period}
                colorScheme={buttonColorScheme}
                variant="outline"
                _hover={{ bg: useColorModeValue(`${buttonColorScheme}.50`, `${buttonColorScheme}.700`) }}
              >
                {period}
              </Button>
            ))}
          </HStack>

          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={6}>
            <StatCard
              icon={FiDollarSign}
              label="Total Revenue"
              amount={reportResponse?.totalRevenue}
              currency="NGN"
              bgColor={useColorModeValue("green.50", "green.800")}
              iconColor="green.500"
            />
            <StatCard
              icon={FiTrendingUp}
              label="Total Expenditure"
              amount={reportResponse?.totalExpenditure}
              currency="NGN"
              bgColor={useColorModeValue("red.50", "red.800")}
              iconColor="red.500"
            />
            <StatCard
              icon={FiActivity}
              label="Percentage Actualization"
              amount={reportResponse?.percentageActualization}
              unit="%"
              description="(Revenue and Expenditure summary)"
              bgColor={useColorModeValue("purple.50", "purple.800")}
              iconColor="purple.500"
            />
          </SimpleGrid>

          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
            <Card borderRadius="md" boxShadow="sm" bg={chartCardBg}>
              <CardHeader>
                <Heading size="md" color={textColor}>Budget Item Allocation</Heading>
              </CardHeader>
              <CardBody>
                <Text fontSize="sm" color={statLabelColor} mb={1}>Amount (#)</Text>
                <Box h="300px">
                  <StackBarChart data={[]} />
                </Box>
                <Text fontSize="sm" color={statLabelColor} textAlign="center" mt={2}>Budget Item</Text>
              </CardBody>
            </Card>
            <Card borderRadius="md" boxShadow="sm" bg={chartCardBg}>
              <CardHeader>
                <Heading size="md" color={textColor} textAlign="center">Budget Allocation</Heading>
              </CardHeader>
              <CardBody>
                <Text fontSize="sm" color={statLabelColor}>Actual Budget (#)</Text>
                <Box h="300px">
                  <BudgetAllocationChart data={[]} type={"value"} />
                </Box>
              </CardBody>
            </Card>
          </Grid>
        </CardBody>
      </Card>
    </FiscialLayout>
  );
};

const StatCard = ({ icon, label, amount, currency, unit, description, bgColor, iconColor }) => {
  const amountColor = useColorModeValue("gray.700", "white");
  const labelColor = useColorModeValue("gray.500", "gray.400");
  const descriptionColor = useColorModeValue("gray.400", "gray.500");

  return (
    <Card bg={bgColor} borderRadius="md" p={5} boxShadow="sm">
      <HStack spacing={4} align="center">
        <Icon as={icon} w={8} h={8} color={iconColor} />
        <Box>
          <Stat>
            <StatLabel color={labelColor} fontSize="sm">{label}</StatLabel>
            <StatNumber color={amountColor} fontSize="2xl" fontWeight="bold">
              {currency && amount?.toLocaleString(undefined, { style: 'currency', currency: currency, minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              {!currency && amount?.toLocaleString()}
              {unit}
            </StatNumber>
            {description && <StatHelpText color={descriptionColor} fontSize="xs">{description}</StatHelpText>}
          </Stat>
        </Box>
      </HStack>
    </Card>
  );
};

export default FisicalDashboard;
