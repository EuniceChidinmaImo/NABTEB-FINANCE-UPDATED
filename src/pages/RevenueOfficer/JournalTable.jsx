import { 
    Stack, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Text, 
    Th, 
    Thead, 
    Tr 
 } from '@chakra-ui/react'
import { monthList } from '../../utils/formatdate';

const JournalTable = ({data}) => {
  return (
    <Stack>
    <Text fontWeight={600}>Approval Details</Text>
        <TableContainer mt={5}>
            <Table variant="simple">
            <Thead bg={"gray.50"}>
                <Tr>
                <Th>Name</Th>
                <Th>Account No</Th>
                <Th>Credit Bal</Th>
                <Th>Debit Bal</Th>
                <Th>Type</Th>
                <Th>Month</Th>
                <Th>Year</Th>
                </Tr>
            </Thead>
            <Tbody bg={"white"}>
                <Tr>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.account?.name}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.account?.accountNumber}
                    </Td>
                    <Td textAlign={"center"} fontSize={"14px"} color={"gray.600"}>
                    {data?.account.debitBalance}
                    </Td>
                    <Td textAlign={"center"} fontSize={"14px"} color={"gray.600"}>
                    {data?.account.creditBalance}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.account.type}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {monthList[data?.month - 1]}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.year}
                    </Td>
                </Tr>
            </Tbody>
            </Table>
        </TableContainer>
   </Stack>
  )
}

export default JournalTable