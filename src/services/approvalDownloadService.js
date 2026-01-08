import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const approvalDownloadCsv = async(searchTerm) => {
    return await httpRequest(`${BASE_URL}/api/${searchTerm}/download-csv`, "get");
}

