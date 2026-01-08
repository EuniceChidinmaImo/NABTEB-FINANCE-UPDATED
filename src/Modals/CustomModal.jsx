import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay } from '@chakra-ui/modal'
import { Stack } from '@chakra-ui/react';

const CustomModal = ({children, isOpen, onClose, size="md"}) => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose} size={size} closeOnOverlayClick={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalCloseButton />
        <ModalBody>
            <Stack py={5}>
            {children}
            </Stack>
        </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default CustomModal;