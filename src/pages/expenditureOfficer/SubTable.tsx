import React, { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getExpandedRowModel,
  flexRender,
} from "@tanstack/react-table";

// Sample data for main and sub-table
const mainTableData = [
  {
    id: 1,
    name: "John Doe",
    age: 32,
    address: "New York",
    subRows: [
      { orderId: "001", product: "Laptop", amount: "$1200" },
      { orderId: "002", product: "Phone", amount: "$800" },
    ],
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 29,
    address: "London",
    subRows: [
      { orderId: "003", product: "Tablet", amount: "$500" },
      { orderId: "004", product: "Headphones", amount: "$150" },
    ],
  },
];

// Define main table columns
const mainTableColumns = [
  {
    header: "Name",
    accessorKey: "name",
  },
  {
    header: "Age",
    accessorKey: "age",
  },
  {
    header: "Address",
    accessorKey: "address",
  },
  {
    header: "Actions",
    id: "actions",
    cell: ({ row }) => (
      <button onClick={() => row.toggleExpanded()}>
        {row.getIsExpanded() ? "Hide" : "Show"} Details
      </button>
    ),
  },
];

// Define sub-table columns
const subTableColumns = [
  {
    header: "Order ID",
    accessorKey: "orderId",
  },
  {
    header: "Product",
    accessorKey: "product",
  },
  {
    header: "Amount",
    accessorKey: "amount",
  },
];

const MyExpandableTable = () => {
  const [data] = useState(mainTableData);

  // Create table instance with core and expanded row model
  const table = useReactTable({
    data,
    columns: mainTableColumns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: (row) => row.original.subRows?.length > 0, // Allow rows with subRows to be expandable
  });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>{header.isPlaceholder ? null 
                : flexRender(
                header.column.columnDef.header,
                header.getContext()
            )}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <React.Fragment key={row.id}>
            <tr>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                    {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                    )}
                </td>
              ))}
            </tr>
            {/* Sub-table row displayed when expanded */}
            {row.getIsExpanded() && row.original.subRows && (
              <tr>
                <td colSpan={mainTableColumns.length}>
                  <table style={{ marginLeft: "20px" }}>
                    <thead>
                      <tr>
                        {subTableColumns.map((column) => (
                          <th key={column.accessorKey}>{column.header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {row.original.subRows.map((subRow, index) => (
                        <tr key={index}>
                          {subTableColumns.map((column) => (
                            <td key={column.accessorKey}>{subRow[column.accessorKey]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>
            )}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
};

export default MyExpandableTable;
