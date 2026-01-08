import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Stack,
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
  InputGroup,
  InputLeftElement,
  Input,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  useColorModeValue,
  StatLabel,
  StatNumber,
  StatHelpText,
  Divider,
  VStack, // Added VStack
} from "@chakra-ui/react";
import {
  FiLoader,
  FiSearch,
  FiCalendar,
  FiFileText,
  FiDollarSign,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { fetchRevenueLedger } from "../../redux/slices/ledgerSlice";
import { convertDateFormat, monthList } from "../../utils/formatdate";
import EmptyComponent from "../../components/EmptyComponent";
import FiscialLayout from "../../Layout/FiscialLayout";

const GeneralLedger = () => {
  let today = new Date();
  const dispatch = useDispatch();
  const res = useSelector((state) => state.ledger);

  // Visual theme settings
  const cardBg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const tableHeadBg = useColorModeValue("gray.50", "gray.700");
  const tableRowBg = useColorModeValue("white", "gray.800"); // Will be used for Tbody Tr
  const tableRowHoverBg = useColorModeValue("gray.100", "gray.700"); // Adjusted for better hover
  const headingColor = useColorModeValue("gray.700", "white");
  const textColor = useColorModeValue("gray.600", "gray.400"); // Adjusted for general text
  const filterBg = useColorModeValue("gray.50", "gray.700");
  const gradientStart = useColorModeValue("green.400", "green.500");
  const gradientEnd = useColorModeValue("green.600", "green.700");
  const iconColor = useColorModeValue("gray.500", "gray.400"); // For icons in input fields

  useEffect(() => {
    dispatch(fetchRevenueLedger({ date: "", head: "", code: "" }));
  }, [dispatch]);

  const [filterData, setFilterData] = useState({
    date: new Date(today.getFullYear(), today.getMonth(), 1),
    head: "",
    code: "",
  });

  const newDate = new Date();
  const data = res?.ledger?.returnedObject;
  const [month, year] = [newDate.getMonth(), newDate.getFullYear()];
  const renderMonthYear = `${monthList[month]} ${year}`;

  const handleFilter = async () => {
    const formattedDate = convertDateFormat(filterData?.date);
    if (
      formattedDate !== "" &&
      filterData?.code !== "" &&
      filterData?.head !== ""
    ) {
      dispatch(fetchRevenueLedger({ ...filterData, date: formattedDate }));
    }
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
            General Ledger
          </Heading>
        </CardHeader>
        <CardBody p={6}>
          <Box
            bg={filterBg}
            p={6}
            borderRadius="md"
            shadow="sm"
            mb={6}
            borderWidth="1px"
            borderColor={borderColor}
          >
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(3, 1fr) auto" }}
              gap={6}
              alignItems="flex-end"
            >
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="start-date" color={textColor}>
                    Start Date{" "}
                    <Text as="span" color="red.500">
                      *
                    </Text>
                  </FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FiCalendar} color={iconColor} />
                    </InputLeftElement>
                    <Input
                      id="start-date"
                      type="date"
                      bg={useColorModeValue("white", "gray.800")}
                      borderColor={borderColor}
                      defaultValue={
                        filterData.date instanceof Date
                          ? filterData.date.toISOString().split("T")[0]
                          : filterData.date
                      }
                      onChange={(e) => {
                        setFilterData({ ...filterData, date: e.target.value });
                      }}
                      _hover={{ borderColor: "gray.400" }}
                      _focus={{
                        borderColor: "green.500",
                        boxShadow: `0 0 0 1px ${useColorModeValue(
                          "green.500",
                          "green.300"
                        )}`,
                      }}
                    />
                  </InputGroup>
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="revenue-head" color={textColor}>
                    Revenue Head
                  </FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FiFileText} color={iconColor} />
                    </InputLeftElement>
                    <Input
                      id="revenue-head"
                      type="text"
                      placeholder="Enter head"
                      bg={useColorModeValue("white", "gray.800")}
                      borderColor={borderColor}
                      onChange={(e) =>
                        setFilterData({ ...filterData, head: e.target.value })
                      }
                      _hover={{ borderColor: "gray.400" }}
                      _focus={{
                        borderColor: "green.500",
                        boxShadow: `0 0 0 1px ${useColorModeValue(
                          "green.500",
                          "green.300"
                        )}`,
                      }}
                    />
                  </InputGroup>
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl>
                  <FormLabel htmlFor="revenue-code" color={textColor}>
                    Revenue Code
                  </FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FiDollarSign} color={iconColor} />
                    </InputLeftElement>
                    <Input
                      id="revenue-code"
                      type="text"
                      placeholder="Enter code"
                      bg={useColorModeValue("white", "gray.800")}
                      borderColor={borderColor}
                      onChange={(e) =>
                        setFilterData({ ...filterData, code: e.target.value })
                      }
                      _hover={{ borderColor: "gray.400" }}
                      _focus={{
                        borderColor: "green.500",
                        boxShadow: `0 0 0 1px ${useColorModeValue(
                          "green.500",
                          "green.300"
                        )}`,
                      }}
                    />
                  </InputGroup>
                </FormControl>
              </GridItem>
              <GridItem>
                <Button
                  leftIcon={<FiSearch />}
                  bgGradient={`linear(to-r, ${gradientStart}, ${gradientEnd})`}
                  color={"white"}
                  onClick={() => handleFilter()}
                  _hover={{
                    bgGradient: `linear(to-r, ${gradientEnd}, ${gradientStart})`,
                    shadow: "md",
                  }}
                  w="full"
                  h="3rem" // Match input height
                >
                  Search
                </Button>
              </GridItem>
            </Grid>
          </Box>

          {res?.loading ? (
            <Flex justify="center" align="center" h="300px">
              <VStack spacing={4}>
                <Icon
                  as={FiLoader}
                  w={10}
                  h={10}
                  className="animate-spin"
                  color={gradientStart}
                />
                <Text color={textColor}>Loading data...</Text>
              </VStack>
            </Flex>
          ) : data?.length === 0 || !data ? (
            <EmptyComponent message="No ledger data found for the selected criteria." />
          ) : (
            <>
              <VStack spacing={4} align="stretch" mb={6}>
                <Heading as="h3" size="md" color={headingColor}>
                  {`General Ledger - ${renderMonthYear}`}
                </Heading>
                <HStack
                  spacing={8}
                  justify="space-between"
                  p={4}
                  borderWidth="1px"
                  borderColor={borderColor}
                  borderRadius="md"
                  bg={useColorModeValue("gray.50", "gray.700")}
                >
                  <Stat>
                    <StatLabel color={textColor}>Opening Balance</StatLabel>
                    <StatNumber color={headingColor} fontSize="2xl">
                      {data?.openingBalance || "N/A"}
                    </StatNumber>
                    <StatHelpText color={textColor}>
                      (Closing balance from previous month)
                    </StatHelpText>
                  </Stat>
                  <Divider orientation="vertical" />
                  <Stat textAlign="right">
                    <StatLabel color={textColor}>Closing Balance</StatLabel>
                    <StatNumber color={headingColor} fontSize="2xl">
                      {data?.closingBalance || "N/A"}
                    </StatNumber>
                  </Stat>
                </HStack>
              </VStack>

              <TableContainer
                borderWidth="1px"
                borderColor={borderColor}
                borderRadius="md"
              >
                <Table variant="simple">
                  <Thead bg={tableHeadBg}>
                    <Tr>
                      <Th color={headingColor}>S/N</Th>
                      <Th color={headingColor}>Payment Date</Th>
                      <Th color={headingColor}>Account</Th>
                      <Th color={headingColor}>Revenue Head</Th>
                      <Th color={headingColor} isNumeric>
                        Debit
                      </Th>
                      <Th color={headingColor} isNumeric>
                        Credit
                      </Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {data?.generalLedgerEntries?.map((e, index) => (
                      <Tr
                        key={e.id}
                        bg={tableRowBg}
                        _hover={{ bg: tableRowHoverBg, cursor: "pointer" }}
                        borderBottomWidth="1px"
                        borderColor={borderColor}
                      >
                        <Td fontSize="sm" color={textColor}>
                          {index + 1}
                        </Td>
                        <Td fontSize="sm" color={textColor}>
                          {`${e.month} ${e.year}`}
                        </Td>
                        <Td fontSize="sm" color={textColor}>
                          {e?.accountNumber}
                        </Td>
                        <Td fontSize="sm" color={textColor}>
                          {e?.revenueSource?.name}
                        </Td>
                        <Td fontSize="sm" color={textColor} isNumeric>
                          {e?.totalDebit}
                        </Td>
                        <Td fontSize="sm" color={textColor} isNumeric>
                          {e?.totalCredit}
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            </>
          )}
        </CardBody>
      </Card>
    </FiscialLayout>
  );
};

export default GeneralLedger;
