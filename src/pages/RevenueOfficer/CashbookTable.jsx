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
import { formatDateString } from '../../utils/formatdate';

const CashbookTable = ({data}) => {
    const paymentDate = formatDateString(data?.paymentDate);
    return (
    <Stack>
    <Text fontWeight={600}>Approval Details</Text>
        <TableContainer mt={5}>
            <Table variant="simple">
            <Thead bg={"gray.50"}>
                <Tr>
                <Th>Payment Date</Th>
                <Th>Beneficiary Name</Th>
                <Th>Amount</Th>
                <Th>RRR</Th>
                <Th>Revenue Name</Th>
                <Th>Revenue Code</Th>
                <Th>Payment Type</Th>
                <Th>Can Edit</Th>
                </Tr>
            </Thead>
            <Tbody bg={"white"}>
                <Tr>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {paymentDate}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.beneficiaryName}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.amount}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.rrr}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.revenueSource?.name}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.revenueSource?.code}
                    </Td>
                    <Td fontSize={"14px"} color={"gray.600"}>
                    {data?.paymentType}
                    </Td>
                    <Td 
                    fontSize={"14px"} 
                    color={data?.canEdit ? "green.700" : "orange.500"} 
                    textAlign={"center"}>
                    {data?.canEdit ? "Yes" : "No"}
                    </Td>
                </Tr>
            </Tbody>
            </Table>
        </TableContainer>
   </Stack>
  )
}

export default CashbookTable