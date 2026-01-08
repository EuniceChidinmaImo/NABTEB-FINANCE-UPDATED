import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const createRevenueSource = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueSource/create-revenue`, "post", payload);
}

export const editRevenueSource = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueSource/update-revenue`, "post", payload);
}

export const activateRevenueSource = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueSource/update-revenue`, "post", payload);
}

export const deactiveRevenueSource = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueSource/deactivate-revenue/${payload}`, "post", payload);
}

export const deleteRevenueSource = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueSource/delete-revenue/${payload}`, "delete", payload);
}

export const verifyRevenueCashbook = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/RevenueCashBook/verify-revenue-record`, "post", payload);
}