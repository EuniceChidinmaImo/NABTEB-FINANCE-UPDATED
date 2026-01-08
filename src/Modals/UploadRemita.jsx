/* eslint-disable react/prop-types */
import { Button, Center, Flex, Icon, Text, VStack, useToast } from '@chakra-ui/react'
import CustomModal from './CustomModal'
import { FaRegCircleCheck } from 'react-icons/fa6'
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { IoCloudUploadOutline } from 'react-icons/io5';
import { uploadRemitta } from '../services/uploadService';

const UploadRemita = ({isOpen, onClose, fetchRemittaPayment}) => {

    const toast = useToast();
    const dispatch = useDispatch();
    const [image, setImage] = useState("");
    const [file, setfile] = useState("");
    const [loading, setLoading] = useState(false);

    const onLoadImage = (event) => {
        if (!event.target.files) return;
        if (event.target.files[0].size >= 5 * 1024 * 1024)
          return toast({
            title: "Warning",
            status: "warning",
            description: "A file selected is larger than the maximum 5MB limit, Please select a file smaller than 5MB.",
            duration: 2000,
            position: "bottom"
        })
        const inputFile = event.target.files[0];
        setfile(inputFile);
        if (inputFile) {
            const reader = new FileReader();
            reader.onload = () => {
                setImage({
                name: inputFile.name,
                extension: ".jpg",
                data: reader.result,
                });
            };
            reader.readAsDataURL(inputFile);
        }
    };

    const UPLOAD_REMITTA = async () => {
        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);
        const res = await uploadRemitta(formData);
        if(res?.isSuccessful){
            toast({
              title: 'Uploaded Successful.',
              description: res.message,
              status: 'success',
              duration: 2000,
              position: "top"
            })
            dispatch(
                fetchRemittaPayment({
                pageNumber: 1,
                pageLimit: 10,
                startDate: '',
                endDate: '',
                sourceName: '',
                filterByRRR: '',
                status: 0
              }))
            setLoading(false);
            onClose();
          }else{
            setLoading(false)
            toast({
              description: res.Message,
              status: 'error',
              duration: 2000,
              position: "top"
            })
        }
    }

  return (
   <CustomModal isOpen={isOpen} onClose={onClose}>
    <Text textAlign={"center"} fontSize={"xl"} fontWeight={"semibold"} color={"green.500"}>Upload Remitta</Text>
    <Center 
        mt={3}
        as="button" 
        py={4}
        border={"1px dashed rgb(238, 238, 238)"} 
        w={"full"} 
        rounded={"md"} 
        flexDir={"column"} 
        pos={"relative"} 
        overflow={"hidden"}
        >
        <input
        type="file"
        id="image_uploads"
        name="image"
        onChange={onLoadImage}
        accept=".csv, .xls, .xlsx"
        style={{
            opacity: "0",
            position: "absolute",
            width: "100%",
            height: "100%",
            cursor: "pointer",
        }}
        />
        <VStack>
            <IoCloudUploadOutline/>
            <Text my="6px" fontSize={"13px"}>Select file to upload.</Text>
            <Text opacity={0.5} fontSize={"13px"}>{` Max file size of 5MB.`}</Text>
        </VStack>
    </Center>
    {
        image && 
        <Flex gap={2} alignItems={"center"} mt={3}>
            <Icon as={FaRegCircleCheck} w={4} h={4} color={"green"}/>
            <Text className='text-sm'>{image?.name}</Text>
        </Flex>
    }
    <Button 
    isLoading={loading}
    loadingText={"Uploading..."}
    onClick={() => UPLOAD_REMITTA()} 
    width={"100%"} 
    mt={6} 
    _hover={{background: "green.500", color: "white"}}>
        Upload
    </Button>
   </CustomModal>
  )
}

export default UploadRemita