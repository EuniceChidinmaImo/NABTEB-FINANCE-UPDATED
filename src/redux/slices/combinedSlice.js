import { combineReducers } from "redux";
import authSlice from "./authSlice";
import revenueSourceSlice from "./revenueSourceSlice";
import divisionSlice from "./divisionSlice";
import approvalSlice from "./approvalSlice";
import workflowSlice from "./workflowSlice";
import paymentSlice from "./paymentSlice";
import dashboard from "./dashboard";
import cashbookSlice from "./cashbookSlice";
import auditLogSlice from "./auditLogSlice";
import journalSlice from "./journalSlice";
import ledgerSlice from "./ledgerSlice";
import userSlice from "./userSlice";
import expenditureSlice from "./expenditureSlice";
import expenseSlice from "./expenseSlice";
import voucherSlice from "./voucherSlice";
import payableSlice from "./payableSlice";
import budgetDbSlice from "./budgetDbSlice";
import budgetCategorySlice from "./budgetCategorySlice";
import budgetSlice from "./budgetSlice";
import budgetAllocationSlice from "./budgetAllocationSlice";
import budgetReportSlice from "./budgetReportSlice";
import chartofAccountSlice from "./chartofAccountSlice";
import expenseTypeSlice from "./expenseTypeSlice";
import fiscalSlice from "./fiscalSlice";
import budgetItemsSlice from "./budgetItemSlice";

const combinedSlices = combineReducers({
  auth: authSlice,
  revenueSource: revenueSourceSlice,
  divisions: divisionSlice,
  approvals: approvalSlice,
  workflow: workflowSlice,
  payments: paymentSlice,
  dashboard: dashboard,
  cashbook: cashbookSlice,
  auditLogs: auditLogSlice,
  journal: journalSlice,
  ledger: ledgerSlice,
  users: userSlice,
  expenditure: expenditureSlice,
  expense: expenseSlice,
  vouchers: voucherSlice,
  payable: payableSlice,
  budgetDashboard: budgetDbSlice,
  budgetCategory: budgetCategorySlice,
  budgets: budgetSlice,
  budgetAllocation: budgetAllocationSlice,
  budgetReport: budgetReportSlice,
  chartOfAccount: chartofAccountSlice,
  expenseType: expenseTypeSlice,
  fiscal: fiscalSlice,
  budgetItems: budgetItemsSlice,
});

export default combinedSlices;
