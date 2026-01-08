import { useState } from "react";
import RevenueLayout from "../../Layout/RevenueLayout";
import {
  Box,
  Button,
  Divider,
  Flex,
  Icon,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Textarea,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { FiArrowLeftCircle, FiLoader } from "react-icons/fi";
import EmptyComponent from "../../components/EmptyComponent";
import { monthList } from "../../utils/formatdate";
import { useNavigate } from "react-router";
import { getCurrentMonthJournal } from "../../services/journalService";

const JournalDetail = () => {

  const toast = useToast();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [sourceName, setSourceName] = useState("");
  const [sourceCode, setSourceCode] = useState("");
  const [startDate, setStartDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const res = useSelector((state) => state.journal);

  const handleSubmit = async () => {
    const journalObj = {
      description,
      startDate,
      sourceCode,
      sourceName,
    };
    if (description !== "") {
      setLoading(true);
      const res = await getCurrentMonthJournal(journalObj);
      if(res?.isSuccessful) {
        setRecords(res?.returnedObject);
        setLoading(false);
      }else{
        setLoading(false);
        toast({
          description: res.Message,
          status: "error",
          duration: 2000,
          position: "top",
        });
      }
    }
  };

  const currentMonth = new Date().getMonth();
  return (
    <RevenueLayout>
      <Box bg={"white"} p={3}>
        <Flex cursor={"pointer"} gap={1} onClick={() => navigate(-1)} mb={4}>
          <Icon as={FiArrowLeftCircle} color="green" w={6} />
          <Text fontSize={"small"}>Go back</Text>
        </Flex>
      </Box>
      <Stack bg={"white"} p={3}>
        <Text fontSize="lg" fontWeight="bold" color="gray.600">
          {`Generate Journal Report for the month of ${monthList[currentMonth]}`}
        </Text>
        <Textarea
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter comment"
          w="30%"
        />
        <Button
          isLoading={loading}
          onClick={() => handleSubmit()}
          mt={3}
          disabled={description === "" ? true : false}
          bgColor="green.600"
          w="20%"
          color="white"
        >
          Save
        </Button>
        <Divider paddingBottom={2} />
        <Stack mt={5}>
          <Text fontWeight={"semibold"} mb={2}>Generated Report</Text>
          {res?.loading ? (
            <div className="w-full h-[300px] flex flex-col items-center justify-center">
              <Icon as={FiLoader} w={6} h={6} className="animate-spin" />
            </div>
            ) : records?.length === 0 ? (
              <EmptyComponent />
            ) : (
              <TableContainer mt={5}>
                <Table variant="simple">
                  <Thead bg={"gray.50"}>
                    <Tr>
                      <Th>S/N</Th>
                      <Th>Date</Th>
                      <Th>Revenue Source</Th>
                      <Th>Revenue Code</Th>
                      <Th>Debit</Th>
                      <Th>Credit</Th>
                    </Tr>
                  </Thead>
                  <Tbody bg={"white"}>
                    {records?.map((e, index) => (
                      <Tr key={index}>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {index + 1}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.date}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.revenueResource}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.revenueCode}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.debit}
                        </Td>
                        <Td fontSize={"14px"} color={"gray.600"}>
                          {e?.credit}
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            )
          }
        </Stack>
      </Stack>

    </RevenueLayout>
  );
};

export default JournalDetail;
