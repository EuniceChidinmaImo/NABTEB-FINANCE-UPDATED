import { Box, Flex, Heading, Image, Stack, Text, useColorModeValue } from "@chakra-ui/react"

const FiscalCard = ({data, imageUrl, title, trend, color}) => {
  // Define colors based on props or use defaults
  const bgColor = color?.bg || useColorModeValue('white', 'gray.800');
  const borderColor = color?.accent || '#98FFC3';
  const textColor = color?.text || '#0C1F4B';
  const iconBgColor = color?.iconBg || 'rgba(152, 255, 195, 0.2)';
  
  return (
    <Stack 
      bg={bgColor} 
      p={6} 
      justify={"flex-start"} 
      borderRadius="lg" 
      width="100%"
      boxShadow="sm"
      position="relative"
      overflow="hidden"
      borderLeft="4px solid"
      borderColor={borderColor}
      transition="transform 0.3s, box-shadow 0.3s"
      _hover={{
        transform: "translateY(-5px)",
        boxShadow: "md",
      }}
    >
      {/* Background decoration */}
      <Box 
        position="absolute" 
        right="-20px" 
        top="-20px" 
        borderRadius="full" 
        w="100px" 
        h="100px" 
        bg={iconBgColor} 
        opacity="0.6" 
        zIndex="0"
      />
      
      <Flex justify="space-between" align="flex-start" zIndex="1">
        <Box>
          <Text 
            fontSize="md" 
            color="gray.500" 
            fontWeight="medium" 
            mb={1}
          >
            {title}
          </Text>
          <Heading 
            as="h2" 
            size="xl" 
            color={textColor} 
            fontWeight="bold"
            letterSpacing="tight"
          >
            {data?.toLocaleString() || `0.00`}
          </Heading>
          
          {trend && (
            <Text 
              mt={2} 
              fontSize="sm" 
              color={trend.isPositive ? "green.500" : "red.500"} 
              fontWeight="medium"
            >
              {trend.isPositive ? "↑" : "↓"} {trend.value}% {trend.timeframe}
            </Text>
          )}
        </Box>
        
        <Flex 
          align="center" 
          justify="center" 
          bg={iconBgColor} 
          p={3} 
          borderRadius="lg" 
          h="fit-content"
        >
          <Image src={imageUrl} w="24px" h="24px" />
        </Flex>
      </Flex>
    </Stack>
  )
}

export default FiscalCard