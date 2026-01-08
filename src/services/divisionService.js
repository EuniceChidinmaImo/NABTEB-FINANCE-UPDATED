import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const createDivision = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Division/create`, "post", payload);
}

export const editDivision = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Division`, "post", payload);
}

export const deactivateDivision = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Division/deactivate/${payload}`, "get", payload);
}