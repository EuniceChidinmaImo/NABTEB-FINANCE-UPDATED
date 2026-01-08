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
    HStack,
    Button,
    useToast,
    Divider,
  } from '@chakra-ui/react'
import { convertDate } from '../utils/formatdate'
import { useDispatch } from 'react-redux';
import { MarkPaymentAsChecked } from '../services/paymentService';
import { fetchRemittaPayment } from '../redux/slices/paymentSlice';
import { useState } from 'react';

const ViewTransactions = ({isOpen, onClose, selectedItem, pagePage, startDate, endDate, pageLimit, filterByRRR, status}) => {
    
    let today = new Date();
    const toast = useToast();
    const dispatch = useDispatch();
    // let startDate = new Date(today.getFullYear(), today.getMonth(), 1);
  
    const [loading, setLoading] = useState(false);
    const formattedDate = convertDate(selectedItem?.createdDate);

    const MARK_PAYMENT_AS_CHECKED = async () => {
        setLoading(true)
        const res = await MarkPaymentAsChecked(selectedItem?.id);
        if(res?.isSuccessful){
            toast({
              title: 'Checked Successful.',
              description: res.message,
              status: 'success',
              duration: 2000,
              position: "top"
            })
          
            dispatch(
                fetchRemittaPayment({
                pageNumber: pagePage,
                pageLimit: pageLimit,
                startDate: startDate,
                endDate: endDate,
                sourceName: '',
                filterByRRR: filterByRRR,
                status: status
            }))        
            setLoading(false);
            onClose();
        }else{
            setLoading(false)
            toast({
              title: 'Error.',
              description: res.message,
              status: 'error',
              duration: 2000,
              position: "top"
            })
        }
    }

  return (
    <Modal size={"xl"} isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>View Transaction</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box p={4} bg={'green.100'}>
                <Text fontSize={"14px"} color={"green.700"}>Revenue Transaction</Text>
            </Box>
            <Stack mt={4} gap={6} pb={6}>
                <Flex gap={6}>
                    <Text fontSize={"14px"} color={"gray.600"} w={"120px"} fontWeight={"semibold"}>Date:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{formattedDate}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Revenue Head:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.revenueSource?.name}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Payee:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.nameOfPayer}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>RRR:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.rrr}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Transaction Ref:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.transactionRef}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Description:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.paymentDescription}</Text>
                </Flex>
                {/* <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Email:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.email}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Bank:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.bank}</Text>
                </Flex> */}
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Net Amount:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.netAmount}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Fee:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.totalFee}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"} w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Total Payment:</Text>
                    <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.amount}</Text>
                </Flex>
                <Flex gap={6}>
                    <Text fontSize={"14px"}  w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Status:</Text>
                    <Text fontSize={"14px"} color={selectedItem?.status === "Checked" ? "green.500" : "orange.500"}>{selectedItem?.status}</Text>
                </Flex>
                {
                    selectedItem?.isReceiptIssued &&
                    <>
                        <Flex gap={6}>
                            <Text fontSize={"14px"}  w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Receipt generated by:</Text>
                            <Text fontSize={"14px"} color={"gray.500"}>{selectedItem?.recieptGeneratedBy}</Text>
                        </Flex>
                        <Flex gap={6}>
                            <Text fontSize={"14px"}  w={"120px"} color={"gray.600"} fontWeight={"semibold"}>Receipt generated on:</Text>
                            <Text fontSize={"14px"} color={"gray.500"}>{convertDate(selectedItem?.receiptGeneratedDate)}</Text>
                        </Flex>
                    </>
                }
            </Stack>
            <Divider />
            <HStack my={6} justify={"center"}>
                {
                    selectedItem?.status === "Un Checked" &&
                    <HStack my={6} justify={"center"}>    
                        <Button 
                        isLoading={loading}
                        onClick={() => MARK_PAYMENT_AS_CHECKED()} 
                        colorScheme='green' 
                        fontSize={"14px"} 
                        w={"120px"}>
                            Check
                        </Button>
                        <Button 
                        onClick={onClose} 
                        border={"1px solid red"}
                        color={"red.500"}
                        bg={"transparent"}
                        _hover={{bg: "red.500", color: "white"}}
                        fontSize={"14px"} 
                        w={"120px"}>
                            Decline
                        </Button>
                    </HStack>
                }
            </HStack>
          </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default ViewTransactions