import { HStack, Text } from "@chakra-ui/react";
import { createColumnHelper } from "@tanstack/react-table";
import { convertDate } from "../../utils/formatdate";

const columnHelper = createColumnHelper();

export function ColumsFN(
  onOpen
) {
  return [
    columnHelper.accessor("headName", {
      header: ({ column }) => (
        <div
          as="button"
        >
          <Text>Account Name</Text>
        </div>
      ),
      cell: (info) => (
          <Text>
            {info?.row?.original?.headName}
          </Text>
        // </HStack>
      ),
    }),
    columnHelper.accessor("headNo", {
      header: ({ column }) => (
        <div
          as="button"
        >
          <Text>Account Code</Text>
        </div>
      ),
      cell: (info) => (
        <Text>
          {info?.row?.original?.headNo}
        </Text>
      ),
    }),
    columnHelper.accessor("Category", {
      header: ({ column }) => (
        <div
          as="button"
        >
          <Text>Category</Text>
        </div>
      ),
      cell: (info) => (
        <Text>
          {info?.row?.original?.category}
        </Text>
      ),
    }),
    columnHelper.accessor("amountAllocated", {
      header: ({ column }) => (
        <Text>Allocated Amount</Text>
      ),
      cell: (info) => (
        <Text>
        {info.row.original?.amountAllocated?.toLocaleString()}
        </Text>
      ),
    }),
     columnHelper.accessor("amountAuthorized", {
      header: ({ column }) => (
        <HStack
          as="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <Text>Amount Authorized</Text>
        </HStack>
      ),
      cell: (info) => (
          <Text textTransform={"capitalize"}>
            {info?.row?.original?.amountAuthorized}
          </Text>
      ),
    }),
    columnHelper.accessor("requesterName", {
      header: ({ column }) => (
          <Text>
          Expenditure
          </Text>
      ),
      cell: (info) => (
        <Text>{info?.row?.original?.expenditureAmount?.toLocaleString()}</Text>
      ),
    }),
    columnHelper.accessor("requesterName", {
      header: ({ column }) => (
          <Text>
          Remaining Amount
          </Text>
      ),
      cell: (info) => (
          <Text>{info?.row?.original?.remainingAmount?.toLocaleString()}</Text>
      ),
    }),
    columnHelper.accessor("requesterName", {
      header: ({ column }) => (
        
          <Text>
          Date
          </Text>
       
      ),
      cell: (info) => (
        <Text>{convertDate(info?.row?.original?.entryDate)}</Text>
      ),
    }),
    columnHelper.accessor("approvalStatus", {
      header: ({ column }) => (
          <Text>Action</Text>
      ),
      cell: (info) => (
        <button onClick={() => info?.row.toggleExpanded()}>
          {info?.row.getIsExpanded() ? "Hide" : "Show"} Details
        </button>
      ),
    }),
  ];
}
