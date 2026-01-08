import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const SignIn = async (payload) => {
    return await httpRequest(`${BASE_URL}/api/Account`, "post", payload);
}