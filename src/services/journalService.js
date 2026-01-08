import { BASE_URL } from "../../config/root";
import httpRequest from "../utils/httpsRequest";

export const getCurrentMonthJournal = async(arg) => {
    return await httpRequest(`${BASE_URL}/api/Payment/get-current-month-journal?description=${arg.description}&date=${arg.startDate}&revenueSource=${arg.sourceName}&revenueCode=${arg.sourceCode}`);
}
