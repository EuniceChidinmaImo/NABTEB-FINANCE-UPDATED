import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const downloadCSV = async(type) => {
    return await httpRequest(`${BASE_URL}/api/${type}/download-csv`, "get");
}

