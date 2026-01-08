import ExpenditureLayout from '../../Layout/ExpenditureLayout'
import { 
    Box, 
    Text, 
    Table, 
    TableContainer, 
    Tbody, 
    Td, 
    Th, 
    Thead, 
    Tr, 
    Icon, 
    Circle, 
    SimpleGrid, 
    Flex,
    useDisclosure
} from '@chakra-ui/react'
import { Menu } from '@headlessui/react';
import { BiArrowBack } from 'react-icons/bi';
import { useLocation, useNavigate } from 'react-router';
import { monthList } from '../../utils/formatdate';
import EmptyComponent from '../../components/EmptyComponent';
import FiscalCard from '../../components/FiscalCard';

import icon from "../../Assets/Icon.svg";
import icon2 from "../../Assets/Icon2.png";
import icon3 from "../../Assets/Icon3.png";
import MenuLayout from '../../Layout/MenuLayout';
import { PiPencilSimpleLineLight } from 'react-icons/pi';
import { IoCheckmarkDoneSharp } from 'react-icons/io5';
import StampModal from '../../Modals/StampModal';
import { useState } from 'react';
import { FaEye } from 'react-icons/fa';
import { getPayablePayments } from '../../services/payableService';
import StampDetails from '../../Modals/StampDetails';

const PayableView = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    const [selectedRow, setSelectedRow] = useState(null);
    const [payableDetails, setPayableDetails] = useState(null);
    const { isOpen, onClose, onOpen } = useDisclosure();
    const { 
        isOpen: isopenDetails, 
        onClose: onCloseDetails, 
        onOpen: onOpenDetails 
    } = useDisclosure();

    const records = location.state.e;

  return (
    <ExpenditureLayout>
        <Box bg={"white"} p={3}>
            <Flex gap={2} align={"center"} mb={5}>
            <Circle 
            onClick={() => navigate(-1)} 
            cursor={"pointer"} 
            bg={"green.200"} 
            borderRadius={"50%"} 
            p={2} 
            maxW={"max-content"}>
                <Icon as={BiArrowBack} w={5} h={5}/>
            </Circle>
            <Text fontWeight={"semibold"} fontSize={"xl"} color={"green.700"}>Payable</Text>
            </Flex>
        </Box>
        <SimpleGrid columns={[2, 3]} gap={5} mt={4}>
            <FiscalCard 
            imageUrl={icon}
            title={"Opening Balance"}
            data={records?.openingBalance}
            />
            <FiscalCard 
            imageUrl={icon2}
            title={"Comulative Balance"}
            data={records?.comulativeBalance}
            />
            <FiscalCard 
            imageUrl={icon3}
            title={"Debits"}
            data={records?.debit}
            />
        </SimpleGrid>
        <Box mt={5}>
            <TableContainer mt={1}  minH={"500px"}
            sx={{
                '&::-webkit-scrollbar': {
                    display: "hidden",
                },
            }}
            >
                <Table variant='simple'>
                    <Thead bg={"gray.50"}>
                        <Tr>
                            <Th>S/N</Th>
                            <Th>Month</Th>
                            <Th>Expense Head</Th>
                            <Th>V#</Th>
                            <Th>PV#</Th>
                            <Th>Initiator/Beneficiary</Th>
                            <Th>DR</Th>
                            <Th>Stamped</Th>
                            <Th>Action</Th>
                        </Tr>
                    </Thead>
                    <Tbody bg={'white'}>
                        {
                            records?.payable?.length === 0 ? 
                            <div className="">
                                <EmptyComponent />
                            </div>
                            :
                            records?.payables?.map((e, index) => {
                                const formatDate = monthList[e?.month - 1];
                                return (
                                <Tr key={e.id}>
                                    <Td fontSize={"14px"} color={"gray.600"}>{index + 1}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{formatDate}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.vouching?.expenditure?.name}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.vouching?.vouchingUnitNumber}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.vouching?.voucherNumber}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{`${e?.vouching?.preparedBy} / ${e?.vouching?.payee}`}</Td>
                                    <Td fontSize={"14px"} color={"gray.600"}>{e?.vouching?.expenseAmount?.amount?.toLocaleString()}</Td>
                                    <Td fontSize={"14px"} color={e?.isStamped ? "green.600" : "orange.600"}>{e?.isStamped ? "Stamped": "Not Stamped"}</Td>
                                    <Td>
                                        <MenuLayout>
                                            <Menu.Item>
                                                {
                                                    e?.isStamped ? 
                                                    <Flex 
                                                    align={"center"}
                                                    gap={2} 
                                                    px={4} 
                                                    py={1.5} 
                                                    _hover={{background: "gray.100"}}>
                                                        <Icon as={IoCheckmarkDoneSharp} w={4} h={4} color={"green.500"}/>
                                                        <Text color={"gray.500"} fontSize={"14px"}>Stamped</Text>
                                                    </Flex>
                                                    : 
                                                    <Flex 
                                                    onClick={() => {
                                                        setSelectedRow(e);
                                                        onOpen();
                                                    }}  
                                                    align={"center"} 
                                                    gap={2} 
                                                    px={4} py={1.5} 
                                                    cursor={"pointer"} 
                                                    _hover={{background: "gray.100"}}>
                                                        <Icon as={PiPencilSimpleLineLight} w={4} h={4} color={"orange.500"}/>
                                                        <Text color={"gray.500"} fontSize={"14px"}>Stamp record</Text>
                                                    </Flex>
                                                }
                                            </Menu.Item>
                                            <Menu.Item>
                                                <Flex 
                                                onClick={async () => {
                                                    setSelectedRow(e);
                                                    const response = await getPayablePayments(e?.id);
                                                    setPayableDetails(response);    
                                                    onOpenDetails();
                                                }} 
                                                align={"center"} 
                                                gap={2} 
                                                px={4} 
                                                py={1.5} 
                                                cursor={"pointer"} 
                                                _hover={{background: "gray.100"}}>
                                                    <Icon as={FaEye} w={4} h={4} color={"gray.500"}/>
                                                    <Text color={"gray.500"} fontSize={"14px"}>View</Text>
                                                </Flex>
                                            </Menu.Item>
                                        </MenuLayout>
                                    </Td>
                                </Tr>
                            )})
                        }
                        
                    </Tbody>
                </Table>
            </TableContainer>
        </Box>
        <StampModal 
        isOpen={isOpen} 
        onClose={onClose} 
        selectedRow={selectedRow} 
        currentYear={currentYear}
        />
        <StampDetails 
        isOpen={isopenDetails}
        onClose={onCloseDetails}
        accounts={payableDetails}
        selectedRow={selectedRow}
        currentYear={currentYear}
        />
    </ExpenditureLayout>
  )
}

export default PayableView