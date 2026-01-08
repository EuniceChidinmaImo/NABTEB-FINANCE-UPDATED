import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const revenueCashDownloadCsv = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueCashBook/download-revenue-cashbook-csv?revenueSoruceCode=${payload}`, "get");
}

