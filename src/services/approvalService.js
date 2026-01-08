import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const addApprovalWorkFlow = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/add-approval-workflow`, "post", payload);
}
export const processMultipleApproval = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/process-multiple-approval`, "post", payload);
}
export const processApproval = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/process-approval`, "post", payload);
}
export const fetchSingleApproval = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/get-approval/${payload}`, "get");
}
export const updateApproval = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/update-approval-workflow`, "put", payload);
}

export const deleteApproval = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Aproval/delete-approval-workflow/${payload}`, "delete", payload);
}