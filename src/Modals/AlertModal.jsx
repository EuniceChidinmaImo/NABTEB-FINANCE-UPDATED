import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay } from '@chakra-ui/modal'
import { Button, HStack, Image, Stack, Text } from '@chakra-ui/react';
import questionMark from '../Assets/questionmark.svg';

const AlertModal = ({isOpen, onClose, heading, content, actionFn}) => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} closeOnOverlayClick={false}>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <Image src={questionMark} alt='' w={20} h={20} mx={"auto"}/>
                    <Text fontSize={"18px"} fontWeight={"600"}>{heading}</Text>
                    <Text>{content}</Text>
                    <HStack mt={5}>
                        <Button onClick={() => actionFn()} bg={"green.700"} color={"white"} w={"100%"}>
                            Confirm
                        </Button>
                        <Button onClick={onClose} w={"100%"}>Cancel</Button>
                    </HStack>
                </Stack>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default AlertModal