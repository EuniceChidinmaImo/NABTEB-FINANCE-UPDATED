import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const addAccountChart = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/add-account`, "post", payload);
}

export const editAccountChart = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/update-account`, "post", payload);
}

export const uploadAccountChart = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Account/upload-chart-of-accounts`, "post", payload, "multipart/form-data");
}
