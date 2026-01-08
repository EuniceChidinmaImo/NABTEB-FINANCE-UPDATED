import { Box, Flex } from "@chakra-ui/react";
import loginBg from "../Assets/rectangle.png";

const ImageComponent = () => {
  return (
    <Box
      flexBasis={[0, 0, "40%", "50%"]}
      display={["none", "none", "block", "block"]}
      flexShrink={"0"}
      bgImage={loginBg}
      bgPosition={"center"}
      bgRepeat={"no-repeat"}
    >
      <Flex
        bg={"#005E397D"}
        p={8}
        direction={"column"}
        h="full"
        justify={"center"}
        alignItems={"center"}
      ></Flex>
    </Box>
  );
};

export default ImageComponent;
