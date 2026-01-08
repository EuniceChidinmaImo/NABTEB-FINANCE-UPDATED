import { Button, HStack, Icon, Stack, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { IoInformationCircle } from "react-icons/io5";
import { BsChevronExpand } from "react-icons/bs";
import { classNames } from "../../utils/classVariable";

const columnHelper = createColumnHelper();

export function ColumsFN(
  onOpen
) {
  return [
    columnHelper.accessor("rewardName", {
      header: ({ column }) => (
        <HStack
          ml={"20px"}
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
           <Text>Workflow Name</Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <Stack px="5px" py="5px" w="200px" mx="20px" cursor="pointer">
          <Text fontSize={"0.9rem"}>
            {info?.row?.original?.workflowName}
          </Text>
        </Stack>
      ),
    }),
    columnHelper.accessor("createdDate", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          mx="20px"
        >
          <Text>Date</Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <HStack mx="20px" cursor="pointer">
          <Text textTransform={"capitalize"} fontSize={"1rem"}>
            {info?.row?.original?.createdDate}
          </Text>
        </HStack>
      ),
    }),
    columnHelper.accessor("requiredAprovalRole", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          mx="20px"
        >
          <Text>Description</Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <HStack mx="20px" cursor="pointer">
          <Text textAlign={"left"} fontSize={"1rem"}>
            {info?.row?.original?.description}
          </Text>
        </HStack>
      ),
    }),
    columnHelper.accessor("approvalStatus", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          mx="20px"
        >
          <Text>Approval Status</Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <HStack mx="20px" cursor="pointer">
          <p className={classNames(
            info?.row?.original?.approvalStatus === "Pending" 
            ? "bg-[#FFFAEB] text-[#F79009]" 
            : info?.row?.original?.approvalStatus === "Rejected" 
            ? "bg-[#FEF3F2] text-[#B42318]" 
            : info?.row?.original?.approvalStatus === "Approved"
            ? "text-[#027A48] bg-[#ECFDF3]"
            : "text-gray-500", " max-w-min p-1 px-2 rounded-2xl text-sm"
            )}>
            <span className="w-3 h-3 rounded-full"></span>
            {" "}
            {info?.row?.original?.approvalStatus}
          </p>
          {/* <Text textAlign={"center"} fontSize={"1rem"}>
            {info.row.original?.approvalStatus}
          </Text> */}
        </HStack>
      ),
    }),
    columnHelper.accessor("requesterName", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          mx="20px"
        >
          <Text>
          Requester
          </Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <HStack mx="20px" justify={"center"} cursor="pointer">
          <Text textAlign={"center"} fontSize={"1rem"}>{info?.row?.original?.requesterName}</Text>
        </HStack>
      ),
    }),
    columnHelper.accessor("approvalStatus", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          mx="20px"
        >
          <Text>Action</Text>
          {/* <Icon cursor="pointer" as={BsChevronExpand} w="18px" h="18px" /> */}
        </HStack>
      ),
      cell: (info) => (
        <HStack mx="20px" cursor="pointer">
          <Button 
          onClick={() => onOpen(info?.row?.original)} 
          h={"38px"} 
          fontSize={"14px"} 
          fontWeight={"400"} 
          className={classNames(
            info?.row?.original?.approvalStatus === "Rejected" 
            ? "bg-[#FEF3F2] text-[#B42318]" 
            : info?.row?.original?.status === "Approved"
            ? "text-[#027A48] bg-[#ECFDF3]"
            : "text-gray-500", "  max-w-min p-1 px-2 rounded-2xl text-sm"
            )}>
              {info?.row?.original?.approvalStatus}
            </Button>
        </HStack>
      ),
    }),
  ];
}
