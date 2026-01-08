import { Box, HStack, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import shape from '../Assets/Icon.svg';

const Metrics = ({data}) => {
  return (
    <Box p={4} bg={"white"}>
        <Text fontWeight={"semibold"} fontSize={"lg"} color={"green.600"} mb={4}>Dashboard</Text>
        <SimpleGrid columns={3} gap={6} mb={6}>
            <HStack gap={10} p={8} bg={"#D3DBFF40"}>
                <Image src={shape} alt=''/>
                <Stack>
                    <Text color={"green.600"} fontWeight={"semibold"}>{data?.totalVouchersRaised} Vouchers</Text>
                    <Text color={"gray.500"}>Total No of Vouchers Raised</Text>
                </Stack>
            </HStack>
            <HStack gap={10} p={8} bg={"#EFFFF4"}>
                <Image src={shape} alt=''/>
                <Stack>
                    <Text color={"green.600"} fontWeight={"semibold"}>{data?.totalExpenseCodes} Code</Text>
                    <Text color={"gray.500"}>Total No Of Expense Codes</Text>
                </Stack>
            </HStack>
            <HStack gap={10} p={8} bg={"#FFF9EC"}>
                <Image src={shape} alt=''/>
                <Stack>
                    <Text color={"red.600"} fontWeight={"semibold"}>{data?.totalExpenseHeads} Head</Text>
                    <Text color={"gray.500"}>Total No of Expense Heads</Text>
                </Stack>
            </HStack>
        </SimpleGrid>
    </Box>
  )
}

export default Metrics