import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const createVoucher = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/create-voucher`, "post", payload);
}
export const calculateNetAmount = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/calculate-vouching-charges`, "post", payload);
}
export const editVoucher = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/update-voucher`, "put", payload);
}
export const deleteVoucher = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Expenditure/delete-voucher/${payload}`, "delete", payload);
}