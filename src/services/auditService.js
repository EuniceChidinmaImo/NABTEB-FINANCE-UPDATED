import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const filterAuditLogsByName = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/AuditLog/get-by-user-id/${payload}`, "get");
}