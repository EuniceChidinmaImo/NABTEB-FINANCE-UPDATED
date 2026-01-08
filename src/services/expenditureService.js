import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const createExpenditure = async (payload) => {
  return await httpRequest(
    `${BASE_URL}/api/Expenditure/create-expenditure`,
    "post",
    payload
  );
};
export const editExpenditure = async (payload) => {
  return await httpRequest(
    `${BASE_URL}/api/Expenditure/update-expenditure`,
    "post",
    payload
  );
};
export const deleteExpenditure = async (payload) => {
  return await httpRequest(
    `${BASE_URL}/api/Expenditure/delete-exependiture/${payload}`,
    "delete",
    payload
  );
};
