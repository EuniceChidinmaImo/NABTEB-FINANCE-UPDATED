import React, { useEffect } from 'react'
import RevenueLayout from '../../Layout/RevenueLayout'
import { Stack, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRevenueLedger } from '../../redux/slices/ledgerSlice'

const LedgerDetails = () => {

    const dispatch = useDispatch();
    const res = useSelector((state) => state.ledger);

    useEffect(() => {
        dispatch(fetchRevenueLedger());
    },[dispatch])

  return (
    <RevenueLayout>
        <Stack>
            <Stack mb={2} mt={4}>
                <Text fontWeight={"semibold"} color={"gray.600"}>General Ledger - May 2024</Text>
                <Text color={"gray.500"} fontSize={"14px"}>Opening Balance:    200,000.00</Text>
            </Stack>
            <TableContainer mt={5}>
                <Table variant='simple'>
                <Thead bg={"gray.50"}>
                    <Tr>
                        <Th>S/N</Th>
                        <Th>Payment Date</Th>
                        <Th>Account</Th>
                        <Th>Revenue Head</Th>
                        <Th>Debit</Th>
                        <Th>Credit</Th>
                        {/* <Th isNumeric>Action</Th> */}
                    </Tr>
                </Thead>
                <Tbody bg={'white'}>
                    {
                        data2.map((e) => (
                            <Tr key={e.id}>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.id}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.date}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.account}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.head}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.debit}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>{e.credit}</Td>
                                {/* <Td isNumeric>
                                    <Icon as={BsThreeDots} w={5} h={5}/>
                                </Td> */}
                            </Tr>
                        ))
                    } 
                </Tbody>
                </Table>
            </TableContainer>
        </Stack>
    </RevenueLayout>
  )
}

export default LedgerDetails