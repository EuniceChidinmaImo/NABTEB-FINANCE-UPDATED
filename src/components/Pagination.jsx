import React, { Dispatch, SetStateAction } from "react";
import { HStack, Button, Flex, Icon, Text } from "@chakra-ui/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";



const PaginationControlBtn = ({
  pagination,
  handlePreviousPage,
  handleNextPage,
  getPaginationInfo,
  setPagePage,
  pageLimit
}) => {
  const buttonStyles = (isDisabled) => ({
    bg: isDisabled ? "none" : "none",
    color: isDisabled ? "gray" : "black",
    _hover: {
      bg: isDisabled ? "none" : "black",
      color: isDisabled ? "black" : "white",
      cursor: isDisabled ? "not-allowed" : "pointer",
    },
    borderColor: "#00000012",
  });

  const lastItem = Math.ceil(pagination?.total / pageLimit);

  return (
    <HStack alignSelf="center">
      {/* -------------- First Button ---------------- */}
      <Button
        disabled={!pagination.prevPage}
        onClick={() => {
          setPagePage(1)
        }}
        h="30px"
        w="60px"
        fontWeight={400}
        border="1px solid"
        borderRadius={8}
        {...buttonStyles(!pagination.prevPage)}
      >
        First
      </Button>

      {/* ----------------- Previous Page Icon ------------------ */}
      <Flex
        disabled={!pagination.prevPage}
        as="button"
        onClick={handlePreviousPage}
        h="30px"
        border="1px solid"
        borderRadius={8}
        {...buttonStyles(!pagination.prevPage)}
      >
        <Icon as={FiChevronLeft} width={"25px"} height={"25px"} alignSelf={"center"} />
      </Flex>

      {/* ------------------ Pagination Info ------------------ */}
      <Text>{getPaginationInfo()}</Text>

      {/* ------------------ Next Page Icon ------------------ */}
      <Flex
        disabled={!pagination.nextPage}
        as="button"
        onClick={handleNextPage}
        h="30px"
        border="1px solid"
        borderRadius={8}
        {...buttonStyles(!pagination.nextPage)}
      >
        <Icon as={FiChevronRight} width={"25px"} height={"25px"} alignSelf={"center"}/>
      </Flex>

      {/* ------------------ Last Button ------------------ */}
      <Button
        disabled={!pagination.nextPage}
        onClick={() => {
          setPagePage(lastItem)
        }}
        h="30px"
        w="60px"
        fontWeight={400}
        border="1px solid"
        borderRadius={8}
        {...buttonStyles(!pagination.nextPage)}
      >
        Last
      </Button>
    </HStack>
  );
};

export default PaginationControlBtn;
