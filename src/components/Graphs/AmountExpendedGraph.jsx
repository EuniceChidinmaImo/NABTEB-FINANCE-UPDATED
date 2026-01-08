import { Flex, Progress, Stack, Text, ThemeProvider, extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  components: {
    Progress: {
      baseStyle: {
        filledTrack: {
          bg: '#00FC99'
        }
      }
    }
  },
})

const COLORS = ["#A3D21A", "#00FC99", "#4DA54B"];
const COLORS2= ["#00FC9940", "#A3D21A40", "#4DA54B40"];

const AmountExpendedGraph = ({data}) => {

  return (
    <ThemeProvider theme={theme}>
      <Stack>
        {
          data?.map((item, index) => {
            const percentageSpent = (item?.expendedAmount / item?.amountAllocated) * 100;
            const roundedFigure = Math.ceil(percentageSpent);
            return(
            <Flex gap={8} key={index} mb={8}>
              <Text maxW={"90px"}>{item?.amountAllocated?.toLocaleString()}</Text>
                <Progress style={{background: `${COLORS2[index % COLORS2.length]}`}} flex={1} value={roundedFigure} height={"16px"} borderRadius={"10px"}>
              </Progress>
              <Text maxW={"90px"}>{item?.expendedAmount?.toLocaleString()}</Text>
            </Flex>
          )})
        }
      </Stack>
    </ThemeProvider>
  )
}

export default AmountExpendedGraph