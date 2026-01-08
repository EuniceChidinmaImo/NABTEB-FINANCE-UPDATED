import { BASE_URL } from "../../config/root"
import httpRequest from "../utils/httpsRequest"

export const generateProcessEndOfMonth = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payable/process-end-of-month`, "get", payload);
}

export const payableMarkedAsPay = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payable/mark-payable-as-stamped`, "post", payload);
}

export const getPayablePayments = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payable/payable-payments/${payload}`, "get");
}

export const getPayableCashbookSummaryTransactions = async(payload) => {
    return await httpRequest(`${BASE_URL}/api/Payable/cashbook-expense-summary-transactions?accountNumber=${payload.expenseCode}&month=${payload.month}&year=${payload.year}`, "get");
}