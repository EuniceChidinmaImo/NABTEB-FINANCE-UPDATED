import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const budgetItemDownloadCsv = async() => {
    return await httpRequest(`${BASE_URL}/api/BudgetItem/download-csv`, "get");
}

export const updateBudgetItem = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/BudgetItem/update-budgetitem`, "post", payload);
}

export const deleteBudgetItem = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/BudgetItem/delete-budgetitem`, "delete", payload);
}
