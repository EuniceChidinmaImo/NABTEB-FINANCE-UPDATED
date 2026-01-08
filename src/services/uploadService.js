import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const uploadRemitta = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/upload-remita-payments`, "post", payload, "multipart/form-data");
}