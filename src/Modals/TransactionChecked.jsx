import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay } from '@chakra-ui/modal'
import { Button, HStack, Stack, Text } from '@chakra-ui/react';

const TransactionChecked = () => {
  return (
    <Modal isCentered>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <Text fontSize={"18px"} fontWeight={"600"}> Transaction Checked </Text>
                    <Text>Transcation has been sent for approval</Text>
                    <HStack mt={5}>
                        <Button bg={"green.700"} color={"white"} w={"100%"}>
                            Okay
                        </Button>
                        {/* <Button onClick={onClose} w={"100%"}>Cancel</Button> */}
                    </HStack>
                </Stack>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default TransactionChecked