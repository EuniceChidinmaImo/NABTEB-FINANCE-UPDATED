import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const expenditureDownloadService = async(type) => {
    return await httpRequest(`${BASE_URL}/api/${type}/download-expenditure-csv`, "get");
}

