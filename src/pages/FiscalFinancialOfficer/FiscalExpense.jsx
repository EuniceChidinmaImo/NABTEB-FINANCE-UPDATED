import { useEffect, useState } from "react";
import FiscialLayout from "../../Layout/FiscialLayout";
import {
  HStack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Icon,
  Select,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Box,
  useColorModeValue,
  Spinner,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllFiscalExpenses } from "../../redux/slices/fiscalSlice";
import EmptyComponent from "../../components/EmptyComponent";

const FiscalExpense = () => {

  const dispatch = useDispatch();
  const response = useSelector((state) => state.fiscal);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    dispatch(fetchAllFiscalExpenses(currentYear));
  }, [dispatch, currentYear]);

  const data = response?.fiscalExpense?.returnedObject;
  const newYear = new Date().getFullYear();
  const years = [];

  for (let year = 2020; year <= newYear; year++) {
    years.push(year);
  }

  const cardBg = useColorModeValue("white", "gray.800");
  const headerColor = useColorModeValue("gray.600", "gray.200");
  const tableHeaderBg = useColorModeValue("gray.50", "gray.700");
  const tableRowHoverBg = useColorModeValue("gray.100", "gray.700");
  const textColor = useColorModeValue("gray.600", "gray.300");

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
          <HStack justify={"space-between"} align="center">
            <Heading as="h2" size="lg">
              All Expenses
            </Heading>
            <Select
              value={currentYear}
              onChange={(e) => setCurrentYear(parseInt(e.target.value, 10))}
              id="year"
              placeholder="Select year"
              bg={useColorModeValue("white", "gray.700")}
              color={useColorModeValue("gray.800", "white")}
              borderColor={useColorModeValue("gray.300", "gray.600")}
              w="150px"
              focusBorderColor="pink.500"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </Select>
          </HStack>
        </CardHeader>
        <CardBody px={0} py={0}>
          {response?.loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              h="300px"
            >
              <Spinner
                thickness="4px"
                speed="0.65s"
                emptyColor="gray.200"
                color="pink.500"
                size="xl"
              />
            </Box>
          ) : data?.length === 0 ? (
            <Box p={6}>
              <EmptyComponent message="No expenses found for the selected year." />
            </Box>
          ) : (
            <TableContainer>
              <Table variant="simple">
                <Thead bg={tableHeaderBg}>
                  <Tr>
                    <Th color={headerColor}>S/N</Th>
                    <Th color={headerColor}>Beneficiary Name</Th>
                    <Th color={headerColor}>Account No</Th>
                    <Th color={headerColor}>Voucher Number</Th>
                    <Th color={headerColor}>Description</Th>
                    <Th color={headerColor} isNumeric>
                      Amount
                    </Th>
                    <Th color={headerColor} textAlign="center">
                      Vouchering Date
                    </Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {data?.map((e, index) => {
                    return (
                      <Tr
                        key={index}
                        _hover={{ bg: tableRowHoverBg, cursor: "pointer" }}
                      >
                        <Td fontSize={"sm"} color={textColor}>
                          {index + 1}
                        </Td>
                        <Td fontSize={"sm"} color={textColor}>
                          {e?.beneficiaryName}
                        </Td>
                        <Td fontSize={"sm"} color={textColor}>
                          {e?.code}
                        </Td>
                        <Td fontSize={"sm"} color={textColor}>
                          {e?.voucherNumber}
                        </Td>
                        <Td
                          fontSize={"sm"}
                          color={textColor}
                          maxW="200px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {e?.expenditureHead}
                        </Td>
                        <Td fontSize={"sm"} color={textColor} isNumeric>
                          {e?.totalAmount?.toLocaleString(undefined, {
                            style: "currency",
                            currency: "NGN",
                          })}
                        </Td>
                        <Td
                          fontSize={"sm"}
                          color={textColor}
                          textAlign={"center"}
                        >
                          {new Date(e?.voucheringDate).toLocaleDateString()}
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
  );
};

export default FiscalExpense;
