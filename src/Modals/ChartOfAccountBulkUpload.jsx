import { useState } from "react";
import { Button, Center, Flex, Icon, Text, useToast, VStack } from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import CustomModal from "./CustomModal";
import { IoCloudUploadOutline } from "react-icons/io5";
import { FaRegCircleCheck } from "react-icons/fa6";
import { fetchAllChartAccounts } from "../redux/slices/chartofAccountSlice";
import { uploadAccountChart } from "../services/accountChartService";


const ChartOfAccountBulkUpload = ({isOpen, onClose}) => {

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

    const handleUpload = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            const response = await uploadAccountChart(formData);
            if(response?.isSuccessful){
                toast({
                    title: 'Upload Successful.',
                    description: response?.message,
                    status: 'success',
                    duration: 2000,
                    position: "top"
                })
                setImage("");
                setfile("");
                setLoading(false);
                onClose();
                dispatch(fetchAllChartAccounts({
                    pageNumber: 1,
                    pageLimit: 20,
                  }));
            }else{
                setLoading(false)
                toast({
                    title: 'Action Failed.',
                    description: response?.message,
                    status: 'error',
                    duration: 2000,
                    position: "top"
                })
            }
        } catch (error) {
            console.error(error);
        }
    }

    return (
     <CustomModal isOpen={isOpen} onClose={onClose}>
        <Text textAlign={"center"} fontSize={"xl"} fontWeight={"semibold"} color={"green.500"}>Chart of Account Upload</Text>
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
        onClick={() => handleUpload()} 
        width={"100%"} 
        mt={6} 
        _hover={{background: "green.500", color: "white"}}>
            Submit
        </Button>
    </CustomModal>
  )
}

export default ChartOfAccountBulkUpload;