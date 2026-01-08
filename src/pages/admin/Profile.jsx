import { Box, Divider, HStack, Icon, Image, SimpleGrid, Stack, Text, VStack } from "@chakra-ui/react"
import DashboardLayout from "../../Layout/DashboardLayout"
import { FiArrowLeftCircle } from "react-icons/fi"
import { useNavigate } from "react-router"
import image from '../../Assets/Vector.svg'
import { useSelector } from "react-redux"

const Profile = () => {

    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);
  return (
    <DashboardLayout>
      <div className="p-4 bg-white mb-6">
        <Icon cursor={"pointer"} onClick={() => navigate(-1)} as={FiArrowLeftCircle} color="green" w={6}/>
        <HStack justify={"space-between"} align={"center"} gap={4}>
          <Text className="text-xl text-gray-500 font-semibold mt-[20px]">Profile</Text>
          <HStack>
            <button
              type="submit"
              className="bg-green-300  mr-5 p-2 rounded-sm flex items-center text-[#0C1F4B] text-sm"
            >
              Save Changes
            </button>
            <button
              className="bg-white border-solid border border-[#E3E6EB solid] text-[#FF0000] px-5 py-1 rounded-sm flex items-center text-sm"
            >
              Cancel
            </button>
          </HStack>
        </HStack>
      </div>
      <Box
        p={8}
        W="100%"
        overflow=""
        background={"#FFFFFF"}
        h={"600px"}
      >
        <Stack spacing={4}>
          <HStack spacing={24} >
            <VStack justify={"center"} bg={"#F3F3F3"} w="200px" h={"350px"}>
              <Image
              backgroundColor={"#F3F3F3"}
              src={image}
              alt=""
              />
            </VStack>
            <Stack flex={1}>
              <SimpleGrid columns={3} columnGap={8} rowGap={5} width="100%">
                <Stack>
                    <Text>
                        First Name
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {user?.firstName}
                    </Text>
                </Stack>
                <Stack>
                    <Text>
                        Last Name
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {user?.lastname}
                    </Text>
                </Stack>
                <Stack>
                    <Text>
                        Email
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {user?.email}
                    </Text>
                </Stack>
                <Stack>
                    <Text>
                        Phone Number
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {user?.phoneNumber}
                    </Text>
                </Stack>
              </SimpleGrid>
              <Divider my={10}/>
              <SimpleGrid columnGap={8} columns={3} rowGap={5} width="100%">
                <Stack>
                    <Text>
                        IPS Number
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {user?.ipsNumber}
                    </Text>
                </Stack>
                <Stack>
                    <Text >
                        Role
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {
                            user?.roles?.map((e, index) => (
                                <span key={index}>{e}</span>
                            ))
                        }
                    </Text>
                </Stack>
                <Stack>
                    <Text>
                        Division
                    </Text>
                    <Text bg={"#F0F0F0"} p={2} height={"38px"} borderRadius={"5px"}>
                        {
                            user?.userRoleDivisionDTOs?.map((e, index) => (
                                <span key={index}>{e?.divisionName}</span>
                            ))
                        }
                    </Text>
                </Stack>            
              </SimpleGrid>
            </Stack>
          </HStack>
        </Stack>
      </Box>
  </DashboardLayout>
  )
}

export default Profile