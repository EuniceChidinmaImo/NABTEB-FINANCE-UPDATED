import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay } from '@chakra-ui/modal'
import { Button, HStack, Image, Stack, Text } from '@chakra-ui/react';
import questionMark from '../Assets/questionmark.svg';

const PaymentVerfication = () => {
  return (
    <Modal isCentered>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <Image src={questionMark} alt='' w={20} h={20} mx={"auto"}/>
                    <Text fontSize={"18px"} fontWeight={"600"}> Payment Verfifcation </Text>
                    <Text>The amount doesnt tally do you still want to proceed in verfying the payment?</Text>
                    <HStack mt={5}>
                        <Button bg={"green.700"} color={"white"} w={"100%"}>
                            Yes, Proceed
                        </Button>
                        {/* <Button onClick={onClose} w={"100%"}>Cancel</Button> */}
                    </HStack>
                </Stack>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default PaymentVerfication