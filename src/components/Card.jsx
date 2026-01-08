import { Box, Flex, Heading, Text, Image, Stack, } from '@chakra-ui/react';

const Card = ({ bgColor, imageUrl, title, titleColor, text, textColor, subtitle}) => {
  return (
    <Stack bg={bgColor} p={10} justify={"center"} borderRadius="md" width="100%">
      <Flex align="center">
      <Image src={imageUrl} mr={4} />
        <Box>
          <Heading as="h1" size="" color={titleColor}>
            {title || 0}
          </Heading>
          <Text mt={2} color={textColor}>{text}</Text>
          <Text fontSize={"sm"} color={"gray.500"}>{subtitle}</Text>
        </Box>
      </Flex>
    </Stack>
  );
};



export default Card;
