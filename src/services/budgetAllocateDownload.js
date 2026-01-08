import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const budgetAllocateDownloadCsv = async() => {
    return await httpRequest(`${BASE_URL}/api/BudgetAllocation/download-allocation-csv`, "get");
}

