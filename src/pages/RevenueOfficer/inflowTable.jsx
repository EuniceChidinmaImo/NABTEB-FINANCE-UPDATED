import { Flex, HStack, Icon, Stack, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { classNames } from "../../utils/classVariable";
import { convertDate } from "../../utils/formatdate";
import MenuLayout from "../../Layout/MenuLayout";
import { Menu } from "@headlessui/react";
import { FaEdit, FaEye, FaSpinner } from "react-icons/fa";
import { TbEditCircle, TbFileInvoice } from "react-icons/tb";

const columnHelper = createColumnHelper();

export function ColumsInflowFN(
    onOpen,
    selectedItem,
    setSelectedItem,
    onOpenNarration,
    onOpenReciept,
    generatePaymentReceipt,
    loading,
    onOpenRevenueSourceName,
    onOpenTellerNo
) {
  return [
    columnHelper.accessor("transactionDate", {
        id: "transactionDate",
        header: ({ column }) => (
            <HStack
            ml={"20px"}
            >
            <Text>Date</Text>
            </HStack>
        ),
      cell: (info) => (
        <Stack px="5px" py="5px" mx="20px" cursor="pointer">
          <Text fontSize={"0.9rem"}>
            {convertDate(info?.row?.original?.transactionDate)}
          </Text>
        </Stack>
      ),
    }),
    columnHelper.accessor("paymentDescription", {
        id: "paymentDescription",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>Revenue Head</Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack mx="20px" cursor="pointer">
            <Text className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-mono">
                {info?.row?.original?.revenueSource?.name}
            </Text>
            </HStack>
        ),
    }),
    columnHelper.accessor("nameOfPayer", {
        id: "nameOfPayer",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>Payee</Text>
            </HStack>
        ),
        cell: (info) => (
            <Text fontSize={"sm"}>
                {info?.row?.original?.nameOfPayer}
            </Text>
        ),
    }),
    columnHelper.accessor("rrr", {
        id: "rrr",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>RRR</Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack justify={"center"} mx="20px" cursor="pointer">
            <Text textAlign={"center"} fontWeight={600} color={"gray.600"}>
                {info?.row?.original?.rrr}
            </Text>
            </HStack>
        ),
    }),
    columnHelper.accessor("amount", {
        id: "amount",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>Amount(₦)</Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack justify={"center"} mx="20px" cursor="pointer">
            <Text textAlign={"center"} fontWeight={600} color={"gray.600"}>
                {info?.row?.original?.amount}
            </Text>
            </HStack>
        ),
    }),
    columnHelper.accessor("status", {
        id: "status",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>Status</Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack mx="20px" cursor="pointer">
            <span
                className={classNames(
                    info?.row?.original?.status === "Not checked"
                    ? "text-orange-400"
                    : info?.row?.original?.status === "Checked"
                    ? "text-blue-600"
                    : info?.row?.original?.status === "Approved"
                    ? "text-green-600"
                    : "text-red-600"
                )}
                >
                {info?.row?.original?.status}
                </span>
            </HStack>
        ),
    }),
    columnHelper.accessor("isReceiptIssued", {
        id: "isReceiptIssued",
        header: ({ column }) => (
            <HStack
            as="button"
            mx="20px"
            >
            <Text>
            Reciept
            </Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack mx="20px" justify={"center"} cursor="pointer">
            <span
            className={classNames(
                info?.row?.original?.isReceiptIssued ? "text-green-600"
                : "text-orange-400"
            )}
            >
                {info?.row?.original?.isReceiptIssued ? "Issued" : "Not Issued"}
            </span>
            </HStack>
        ),
    }),
    columnHelper.accessor("", {
        id: "action",
        header: ({ column }) => (
            <HStack
            as="button" 
            mx="20px"
            >
            <Text>Action</Text>
            </HStack>
        ),
        cell: (info) => (
            <HStack mx="20px" cursor="pointer">
            {
                (loading && info?.row?.original?.id === selectedItem.id) &&
                <FaSpinner className="animate-spin w-5 h-5 text-gray-500" />
            }
            <MenuLayout>
                <Menu.Item>
                    <Flex
                    onClick={() => {
                        setSelectedItem(info?.row?.original);
                        onOpen();
                    }}
                    align={"center"}
                    gap={2}
                    px={4}
                    py={1.5}
                    cursor={"pointer"}
                    _hover={{ background: "gray.100" }}
                    >
                    <Icon
                        as={FaEye}
                        w={4}
                        h={4}
                        color={"gray.500"}
                    />
                    <Text color={"gray.500"} fontSize={"14px"}>
                        View transaction
                    </Text>
                    </Flex>
                </Menu.Item>
                {
                    (!info?.row?.original?.isReceiptIssued && info?.row?.original?.approvalStatus) && 
                    <Menu.Item>
                    <Flex
                        onClick={() => {
                        setSelectedItem(info?.row?.original);
                        onOpenNarration();
                        }}
                        align={"center"}
                        gap={2}
                        px={4}
                        py={1.5}
                        cursor={"pointer"}
                        _hover={{ background: "gray.100" }}
                    >
                        <Icon
                        as={FaEdit}
                        w={4}
                        h={4}
                        color={"gray.500"}
                        />
                        <Text color={"gray.500"} fontSize={"14px"}>
                        Modify Narration
                        </Text>
                    </Flex>
                    </Menu.Item>
                }
                {
                    (!info?.row?.original?.isReceiptIssued) && 
                    <Menu.Item>
                    <Flex
                        onClick={() => {
                        setSelectedItem(info?.row?.original);
                        onOpenTellerNo();
                        }}
                        align={"center"}
                        gap={2}
                        px={4}
                        py={1.5}
                        cursor={"pointer"}
                        _hover={{ background: "gray.100" }}
                    >
                        <Icon
                        as={TbEditCircle}
                        w={4}
                        h={4}
                        color={"gray.500"}
                        />
                        <Text color={"gray.500"} fontSize={"14px"}>
                        Modify Teller No
                        </Text>
                    </Flex>
                    </Menu.Item>
                }
                {
                    (!info?.row?.original?.isReceiptIssued) && 
                    <Menu.Item>
                    <Flex
                        onClick={() => {
                        setSelectedItem(info?.row?.original);
                        onOpenRevenueSourceName();
                        }}
                        align={"center"}
                        gap={2}
                        px={4}
                        py={1.5}
                        cursor={"pointer"}
                        _hover={{ background: "gray.100" }}
                    >
                        <Icon
                        as={FaEdit}
                        w={4}
                        h={4}
                        color={"gray.500"}
                        />
                        <Text color={"gray.500"} fontSize={"14px"}>
                        Modify Revenue Source Name
                        </Text>
                    </Flex>
                    </Menu.Item>
                }
                {
                    info?.row?.original?.isReceiptIssued && 
                    <Menu.Item>
                    <Flex
                        onClick={() => {
                        setSelectedItem(info?.row?.original);
                        onOpenReciept();
                        }}
                        align={"center"}
                        gap={2}
                        px={4}
                        py={1.5}
                        cursor={"pointer"}
                        _hover={{ background: "gray.100" }}
                    >
                        <Icon
                        as={FaEdit}
                        w={4}
                        h={4}
                        color={"gray.500"}
                        />
                        <Text color={"gray.500"} fontSize={"14px"}>
                        View Receipt
                        </Text>
                    </Flex>
                    </Menu.Item>
                }
                {
                    (!info?.row?.original?.isReceiptIssued  && info?.row?.original?.approvalStatus) && 
                    <Menu.Item>
                    <Flex
                        onClick={() => {
                        setSelectedItem(info?.row?.original);
                        generatePaymentReceipt(info?.row?.original?.id);
                        }}
                        align={"center"}
                        gap={2}
                        px={4}
                        py={1.5}
                        cursor={"pointer"}
                        _hover={{ background: "gray.100" }}
                    >
                        <Icon
                        as={TbFileInvoice}
                        w={4}
                        h={4}
                        color={"gray.500"}
                        />
                        <Text color={"gray.500"} fontSize={"14px"}>
                        Generate Receipt
                        </Text>
                    </Flex>
                    </Menu.Item>
                }
                </MenuLayout>
            </HStack>
        ),
    }),
  ];
}
