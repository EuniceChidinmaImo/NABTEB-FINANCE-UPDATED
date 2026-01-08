import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const assignPermissionToUser = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/assign-permission-to-user`, "post", payload);
}