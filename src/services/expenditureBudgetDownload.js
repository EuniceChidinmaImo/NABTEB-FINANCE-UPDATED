import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const expenditureBudgetDownload = async() => {
    return await httpRequest(`${BASE_URL}/api/Payable/download-expenditure-cashbook`, "get");
}

