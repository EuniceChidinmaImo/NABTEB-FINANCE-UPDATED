import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const MarkPaymentAsChecked = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/mark-payment-as-checked/${payload}`, "get");
}

export const IssuePaymentReciept = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/issue-payment-receipt/${payload}`, "get");
}

export const updateNarration = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/remita-payments/update-narration`, "post", payload);
}

export const updateTellerNumber = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/remita-payments/update-teller-number`, "post", payload);
}

export const updateRevenueSourceName = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/remita-payments/update-revenue-source-name`, "post", payload);
}

export const MarkMultipleAsChecked = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payment/mark-multiple-payments-as-checked`, "post", payload);
}