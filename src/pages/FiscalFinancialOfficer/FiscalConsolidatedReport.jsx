import {
  Text,
  Stack,
  HStack,
  TableContainer,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Icon,
  SimpleGrid,
  Select
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import FiscialLayout from "../../Layout/FiscialLayout";
import EmptyComponent from "../../components/EmptyComponent";
import { fetchConsolidatedReport } from "../../redux/slices/fiscalSlice";
import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";
import FiscalCard from "../../components/FiscalCard";

import icon from "../../Assets/Icon.svg";
import icon2 from "../../Assets/Icon2.png";
import icon3 from "../../Assets/Icon3.png";
import { monthList } from "../../utils/formatdate";

const FiscalConsolidatedReport = () => {

  const dispatch = useDispatch();
  const newYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  const [month, setMonth] = useState(currentMonth);
  const [currentYear, setCurrentYear] = useState(newYear);
  const response = useSelector((state) => state.fiscal);

  useEffect(() => {
    if(!month || !currentYear ) return;
    dispatch(fetchConsolidatedReport({year: currentYear, month: month}));
  },[dispatch, month, currentYear])

  const data = response?.consolidateReport;
  
  const years = [];

  // Generate an array of years (e.g., 1900 to the current year)
  for (let year = 2020; year <= newYear; year++) {
    years.push(year);
  }

  return(
    <FiscialLayout>
      <Stack bg={"white"} px={4} py={10}>
        <HStack justify={"space-between"}>
          <Text fontSize={"xl"} fontWeight={'bold'} color={"gray.600"}>All Consolidated Reports</Text>
          <HStack>
              <Select value={month} onChange={(e) => setMonth(e.target.value)}>
                <option value="">Select Month</option>
                {
                  monthList?.map((month, index) => (
                    <option key={index} value={index + 1}>{month}</option>
                  ))
                }
              </Select>
              <Select value={currentYear} onChange={(e) => setCurrentYear(e.target.value)} id="year" placeholder="Select year">
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </Select>
          </HStack>
        </HStack>
        {
          data && 
          <HStack>
            <Text fontWeight={"600"}>{data?.month}</Text>
            <Text fontWeight={"600"}>{data?.year}</Text>
          </HStack>
        }
      </Stack>
      <SimpleGrid mt={3} gap={5} columns={[1, 3]}>
        <FiscalCard 
          data={data?.totalRevenue}
          imageUrl={icon}
          title="Total Revenue"
        />
        <FiscalCard 
          data={data?.totalExpenses}
          imageUrl={icon3}
          title="Total Expenses"
        />
        <FiscalCard 
          data={data?.netBalance}
          imageUrl={icon2}
          title="Total Balance"
        />
      </SimpleGrid>
      <Stack>
        {response?.loading ? (
          <div className="w-full h-[300px] flex flex-col items-center justify-center">
            <Icon as={FiLoader} w={6} h={6} className="animate-spin" />
          </div>
        ) : data?.length === 0 ? (
          <EmptyComponent />
        ) : (!data?.IsSuccessful && data?.Message) ? (
          <div className="w-full h-[300px] bg-white mt-5 flex flex-col items-center justify-center">
            <Text fontSize={"lg"} color={"gray.600"}>{data?.Message}</Text>
          </div>
        ) :
        (
          <TableContainer mt={5}>
            <Table variant="simple">
              <Thead bg={"gray.50"}>
                <Tr>
                  <Th>S/N</Th>
                  <Th>Description</Th>
                  <Th>Net Balance</Th>
                  <Th>Total Payable</Th>
                  <Th>Total Revenues</Th>
                </Tr>
              </Thead>
              <Tbody bg={"white"}>
                {
                data?.journalReports?.map((e, index) => {
                  return (
                    <Tr key={index}>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {index + 1}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.description}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.netBalance}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.totalPayables}
                      </Td>
                      <Td fontSize={"14px"} color={"gray.600"}>
                        {e?.totalRevenue}
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </TableContainer>
        )}
      </Stack>
    </FiscialLayout>
  )
}
 

export default FiscalConsolidatedReport;
