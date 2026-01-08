import {
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Box,
  HStack,
  Stack,
  Button,
} from "@chakra-ui/react";
import { MdEditNote, MdOutlinePageview } from "react-icons/md";
import { CgMoreO } from "react-icons/cg";
  
  const data = [
    {
      id: 1,
      Date: "Jan 24 2024",
      BudgetType: "Sales",
      BudgetItem:"345457",
      AllocatedAmount:"5000",
      InitialBudget:"5000",
    },
    {  
      id: 2,
      Date: "Jan 24 2024",
      BudgetType: "Sales",
      BudgetItem:"345457",
      AllocatedAmount:"5000",
      InitialBudget:"5000",
    },
    {
      id: 3,
      Date: "Jan 24 2024",
      BudgetType: "Sales",
      BudgetItem:"345457",
      AllocatedAmount:"5000",
      InitialBudget:"5000",
    },
    {  
      id: 4,
      Date: "Jan 24 2024",
      BudgetType: "Sales",
      BudgetItem:"345457",
      AllocatedAmount:"5000",
      InitialBudget:"5000",
    },
  ];
  
  const BudgetRepo = () => {
    return (
      <>
       <Box bg={"white"} p={3}>
            <HStack gap={5} bg={'#CAFFE099'} p={5}>
                <Stack flex={1}>
                    <label htmlFor="" className='text-gray-600'>
                        Date
                    </label>
                    <input type="date" className='border p-3 bg-white placeholder:text-gray-400'/>
                </Stack>
                <Stack flex={1}>
                    <label type="text" className='text-gray-600'>
                        Budget Type
                    </label>
                    <input type="text" placeholder='Enter here' className='border p-3 bg-white placeholder:text-gray-500'/>
                </Stack>
                <Stack flex={1}>
                    <label htmlFor="" className='text-gray-600'>
                        Budget Item
                    </label>
                    <input type="text" placeholder='Enter here' className='border p-3 bg-white placeholder:text-gray-500'/>
                </Stack>
                <Stack flex={1}>
                    <label htmlFor="" className='text-gray-600'>
                        AllocatedAmount
                    </label>
                    <input type="text" placeholder='Enter here' className='border p-3 bg-white placeholder:text-gray-500'/>
                </Stack>
                <Stack flex={1}>
                    <label htmlFor="" className='text-gray-600 sr-only'>
                        Button
                    </label>
                    <Button mt={8} bg={"#4DA54B"} h={"52px"} color={'white'}>Generate</Button>
                </Stack>
            </HStack>
        </Box>
        <TableContainer mt={5}>
          <Table variant="simple">
            <Thead bg={"gray.50"}>
              <Tr>
                <Th>S/N</Th>
                <Th>Date</Th>
                <Th>Budget Type</Th>
                <Th>Budget Item</Th>
                <Th>Allocated Amount</Th>
                <Th>Initial Budget</Th>
                <Th isNumeric>Action</Th>
              </Tr>
            </Thead>
            <Tbody bg={"white"}>
              {data?.map((e) => (
                <Tr key={e.id}>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.id}
                  </Td>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.Date}
                  </Td>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.BudgetType}
                  </Td>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.BudgetItem}
                  </Td>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.AllocatedAmount}
                  </Td>
                  <Td fontSize={"14px"} color={"gray.600"}>
                    {e.InitialBudget}
                  </Td>
                  <Td isNumeric>
                    <Menu>
                      <MenuButton>
                        <div className="flex gap-5 items-center">
                          <CgMoreO className="w-4 h-4" />
                        </div>
                      </MenuButton>
                      <MenuList>
                        <MenuItem>
                          <div className="flex items-center">
                            <MdOutlinePageview  className="w-10 h-4 text-[#005E39]" />
                          </div>
                          <Text>View</Text>
                        </MenuItem>
                        <MenuItem>
                          <div className="flex items-center">
                            <MdEditNote className="w-10 h-4 text-[#3FA3EA]" />
                          </div>
                          <Text>Edit</Text>
                        </MenuItem>
                      </MenuList>
                    </Menu>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </>
    );
  };
  
  export default BudgetRepo;
  