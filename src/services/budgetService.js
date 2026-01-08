import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const addBudgetItem = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/BudgetItem/create-budget-item`, "post", payload);
}

export const updateBudgetAmount = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/BudgetItem/update-budget-amount`, "post", payload);
}

export const allocateAmount = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/BudgetAllocation/allocate-amount`, "post", payload);
}