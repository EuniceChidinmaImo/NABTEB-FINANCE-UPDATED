import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const createExpense = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/create-expense-amount`, "post", payload);
}
export const editExpense = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/update-expense-amount`, "put", payload);
}
export const deleteExpense = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/delete-exepense-amount/${payload}`, "delete", payload);
}