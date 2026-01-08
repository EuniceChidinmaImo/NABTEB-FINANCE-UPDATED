import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalCloseButton,
    Box,
    Text,
    Stack,
    Flex,
    Button,
    Table, 
    TableContainer,
    Tbody, 
    Td, 
    Th, 
    Thead, 
    Tr, 
  } from '@chakra-ui/react'
import { convertDate, monthList } from '../utils/formatdate'

const VoucherDetails = ({isOpen, onClose, data}) => {

    const totalAmount = data?.accounts?.reduce((sum, item) => sum + item.amount, 0 )
    return (
    <Modal isOpen={isOpen} onClose={onClose} size={"2xl"} closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Logged Voucher</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box p={4} bg={'green.100'}>
                <Text fontSize={"14px"} color={"green.700"}>Voucher Details</Text>
            </Box>
            <Stack mt={4} gap={6} pb={6}>
                <Flex gap={6}>
                    <Text fontSize={"14px"} color={"gray.600"} w={"150px"} fontWeight={"semibold"}>Payee:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.payee}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Addresss:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.address}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Amount:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{totalAmount?.toLocaleString()}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Description:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.description?.detailedDescription}</Text>
                </Flex>
                {/* <Flex gap={6}>
                    <Text fontSize={"14px"} w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Expenditure Name:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.expenditure?.name}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Expenditure Code:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.expenditure?.code}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Account Number:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.expenditure?.accountNumber}</Text>
                </Flex> */}
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Prepared By:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.preparedBy}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Voucher Number:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.voucherNumber}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Vouchering Unit Number:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{data?.voucherUnitNumber}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Voucher Date:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{convertDate(data?.voucheringDate)}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Month:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{monthList[data?.month - 1]}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"150px"} color={"gray.600"} fontWeight={"semibold"}>Audited:</Text>
                    <Text fontSize={"14px"} color={data?.isAudited ? "green.600": "orange.500"}>{data?.isAudited ? "Yes" : "No"}</Text>
                </Flex>
            </Stack>
            <Stack mb={5}>
                <Text color={"gray.700"} fontWeight={"semibold"}>Accounts</Text>
                <TableContainer mt={1}>
                    <Table variant='simple'>
                        <Thead bg={"gray.50"}>
                            <Tr>
                                <Th>Account Number</Th>
                                <Th>Amount</Th>
                                <Th isNumeric>Net Amount</Th>
                                <Th isNumeric>Approved Amount</Th>
                            </Tr>
                        </Thead>
                        <Tbody bg={'white'}>
                            {
                                data?.accounts?.map((item, index) => (
                                    <Tr key={index}>
                                        <Td fontSize={"14px"} color={"gray.600"}>{item.accountNumber}</Td>
                                        <Td fontSize={"14px"} color={"gray.600"}>
                                            {item?.amount.toLocaleString()}
                                        </Td>
                                        <Td textAlign={"center"} fontSize={"14px"} color={"gray.600"}>
                                            {item?.netAmount.toLocaleString()}
                                        </Td>
                                        <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>
                                            {item?.netAmount.toLocaleString()}
                                        </Td>
                                    </Tr>
                                ))
                            }
                        </Tbody>
                    </Table>
                </TableContainer>
            </Stack>
            <Stack>
                <Text color={"gray.700"} fontWeight={"semibold"}>Specific Details</Text>
                <TableContainer mt={1}>
                    <Table variant='simple'>
                        <Thead bg={"gray.50"}>
                            <Tr>
                                <Th>Info</Th>
                                <Th>Type</Th>
                                <Th isNumeric>Additional Amount</Th>
                            </Tr>
                        </Thead>
                        <Tbody bg={'white'}>
                            <Tr>
                                <Td fontSize={"14px"} color={"gray.600"}>{data?.specificDetailsForStaffType?.additionalInfo}</Td>
                                <Td fontSize={"14px"} color={"gray.600"}>
                                    {data?.specificDetailsForStaffType?.loanOrAdvanceOrClaimType === 0 ? "Loan" 
                                    : data?.specificDetailsForStaffType?.loanOrAdvanceOrClaimType === 1 ? "Advance" 
                                    : "Claim"}
                                    </Td>
                                <Td fontSize={"14px"} color={"gray.600"} textAlign={"center"}>{data?.specificDetailsForStaffType?.additionalAmount || 0}</Td>
                            </Tr>
                        </Tbody>
                    </Table>
                </TableContainer>
            </Stack>
            <Button my={5} onClick={onClose} variant={"outline"} fontSize={"14px"} w={"full"}>Close</Button>
          </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default VoucherDetails;