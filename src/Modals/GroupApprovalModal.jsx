import { Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay } from '@chakra-ui/modal'
import { Button, HStack, Image, Stack, Text, Textarea, useToast } from '@chakra-ui/react';
import questionMark from '../Assets/questionmark.svg';
import { processMultipleApproval } from '../services/approvalService';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllApproval } from '../redux/slices/approvalSlice';

const GroupApprovalModal = ({isOpen, onClose, data, pagePage, pageLimit, setGroupRow}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const user = useSelector((state) => state.auth.user);

    const handleGroupConfirmation = async () => {
        if(!comment) return;
        const formData = data?.map((item) => {
            return{
                "approvalId": item?.id,
                "approverRole": item?.requiredAprovalRole,
                "isApproved": true,
                "comment": comment,
                "approverId": user?.id
            }
        })
        try {
            setLoading(true);
            const response = await processMultipleApproval(formData)
            if(response.isSuccessful){
                toast({
                    title: 'Created Successful.',
                    description: response.Message,
                    status: 'success',
                    duration: 2000,
                    position: "top"
                })
                setGroupRow([]);
                dispatch(fetchAllApproval({page: pagePage, limit: pageLimit}));
                setLoading(false);
                onClose();
            }else{
                toast({
                title: '',
                description: response.Message,
                status: 'error',
                duration: 2000,
                position: "top"
                })
                setLoading(false)
            }
        } catch (error) {
            console.log(error)
        }
    };
  return (
    <Modal closeOnOverlayClick={false} isCentered isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
            <ModalCloseButton />
            <ModalBody>
                <Stack textAlign={"center"} py={5}>
                    <Image src={questionMark} alt='' w={20} h={20} mx={"auto"}/>
                    <Text color={"gray.600"} fontSize={"18px"} fontWeight={"600"}>{"Multiple Approvals"}</Text>
                    <Text px={5} color={"gray.500"}>{"By clicking Proceed you want to approve all the selected workflow"}</Text>
                    <Textarea 
                    onChange={(e) => setComment(e.target.value)} 
                    mt={2} 
                    placeholder='Enter comment here' 
                    required
                    />
                    <HStack mt={5}>
                        <Button 
                        isLoading={loading} 
                        disabled={loading} 
                        loadingText={"Submitting..."} 
                        onClick={handleGroupConfirmation} 
                        bg={"green.700"} 
                        color={"white"} 
                        w={"100%"}>
                            Proceed
                        </Button>
                        <Button disabled={loading} onClick={onClose} w={"100%"}>Cancel</Button>
                    </HStack>
                </Stack>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default GroupApprovalModal