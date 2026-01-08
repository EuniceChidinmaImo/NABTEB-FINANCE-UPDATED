import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const removeUserRole = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/remove-user-role`, "post", payload);
}
export const activateUser = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/activate/${payload}`, "post");
}
export const deactivateUser = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/deactivate/${payload}`, "post");
}