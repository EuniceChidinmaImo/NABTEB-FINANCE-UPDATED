import "./App.css";
import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import PageNotFound from "./pages/404";
import Home from "./pages/RevenueOfficer/Home";
import RevenueManagement from "./pages/RevenueOfficer/RevenueManagement";
import PaymentInflow from "./pages/RevenueOfficer/PaymentInflow";
import Cashbook from "./pages/RevenueOfficer/Cashbook";
import JournalReport from "./pages/RevenueOfficer/JournalReport";
import GeneralLedger from "./pages/RevenueOfficer/GeneralLedger";
import UserManagement from "./pages/admin/UserManagement";
import EditDivision from "./pages/admin/EditDivision";
import DivisionManagement from "./pages/admin/Divisionmanagement";
import ForgotPasswordScreen from "./pages/auth/ForgotPasswordScreen";
import ChangePasswordScreen from "./pages/auth/ChangePasswordScreen";
import ResetPasswordScreen from "./pages/auth/ResetPasswordScreen";
import BudgetOfficer from "./pages/BudgetOfficer/BudgetOfficer";
import BudgetItemManagement from "./pages/BudgetOfficer/BudgetItemManagement";
import BudgetTypeManagement from "./pages/BudgetOfficer/BudgetTypeManagement";
import BudgetAllocation from "./pages/BudgetOfficer/BudgetAllocation";
import BudgetReport from "./pages/BudgetOfficer/BudgetReport";
import ExpenseManagment from "./pages/expenditureOfficer/Expense";
import Vouching from "./pages/expenditureOfficer/Vouching";
import Payable from "./pages/expenditureOfficer/Payable";
import PayableView from "./pages/expenditureOfficer/PayableView";
import JournalVoucher from "./pages/expenditureOfficer/JournalVoucher";
import JournalVoucherView from "./pages/expenditureOfficer/JournalVoucherView";
import AllApproval from "./pages/admin/AllApproval";
import ExpenditureDashboard from "./pages/expenditureOfficer/ExpenditureDashboard";
import AuditLogs from "./pages/admin/AuditLogs";
import ApprovedWork from "./pages/admin/Approvedwork";
import JournalDetail from "./pages/RevenueOfficer/JournalDetail";
import RevenueApproval from "./pages/RevenueOfficer/Approvals";
import ExpenditureApproval from "./pages/expenditureOfficer/ExpenditureApproval";
import Profile from "./pages/admin/Profile";
import ChartOfAccounts from "./pages/admin/ChartOfAccounts";
import JournalVoucherNarr from "./pages/expenditureOfficer/JournalVoucherNarr";
import ExpenditureCashbook from "./pages/expenditureOfficer/Cashbook";
import FisicalDashboard from "./pages/FiscalFinancialOfficer/FiscialDashboard";
import FiscalExpense from "./pages/FiscalFinancialOfficer/FiscalExpense";
import FiscalRevenue from "./pages/FiscalFinancialOfficer/FiscalRevenue";
import FiscalConsolidatedReport from "./pages/FiscalFinancialOfficer/FiscalConsolidatedReport";
import CashVoteBook from "./pages/expenditureOfficer/CashVoteBook";
import CreditorDayBook from "./pages/FiscalFinancialOfficer/CreditorDayBook";
import TrialBalance from "./pages/FiscalFinancialOfficer/TrialBalance";
import FinancialReport from "./pages/FiscalFinancialOfficer/FinancialReport";
import FixedAsset from "./pages/FiscalFinancialOfficer/FixedAsset";
import BudgetCashbook from "./pages/BudgetOfficer/BudgetCashbook";
import BGExpenditureCashbook from "./pages/BudgetOfficer/ExpenditureCashbook";
import EOchartOfAccount from "./pages/expenditureOfficer/ChartOfAccount";
import HodApproval from "./pages/HOD/Approval";
import AuditApproval from "./pages/Audit/AuditApproval";
import CashbookSummary from "./pages/expenditureOfficer/CashbookSummary";
import SuccessScreen from "./pages/SuccessPage";
import DofApproval from "./pages/DOF/Approval";
import RoleManagement from "./pages/admin/RoleManagement";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgotPassword" element={<ForgotPasswordScreen />} />
        <Route path="/changePassword" element={<ChangePasswordScreen />} />
        <Route path="/resetPassword" element={<ResetPasswordScreen />} />
        <Route path="/success-page" element={<SuccessScreen />} />

        {/* Admin */}
        <Route element={<ProtectedRoute path="dashboard" roles={["ADM"]} />}>
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
        <Route
          element={<ProtectedRoute path="user-management" roles={["ADM"]} />}
        >
          <Route path="/user-management" element={<UserManagement />} />
        </Route>
        <Route element={<ProtectedRoute path="all-accounts" roles={["ADM"]} />}>
          <Route path="/all-accounts" element={<ChartOfAccounts />} />
        </Route>
        <Route element={<ProtectedRoute path="all-approval" roles={["ADM"]} />}>
          <Route path="/all-approval" element={<AllApproval />} />
        </Route>
        <Route
          element={<ProtectedRoute path="approved-work" roles={["ADM"]} />}
        >
          <Route path="/approved-work" element={<ApprovedWork />} />
        </Route>
        <Route element={<ProtectedRoute path="role-management" roles={["ADM"]} />}>
          <Route path="/role-management" element={<RoleManagement />} />
        </Route>
        <Route element={<ProtectedRoute path="role/:id" roles={["ADM"]} />}>
          <Route path="/role/:id" element={<EditDivision />} />
        </Route>
        <Route element={<ProtectedRoute path="division-management" roles={["ADM"]} />}>
          <Route path="/division-management" element={<DivisionManagement />} />
        </Route>
        <Route element={<ProtectedRoute path="audit-logs" roles={["ADM"]} />}>
          <Route path="/audit-logs" element={<AuditLogs />} />
        </Route>

        <Route element={<ProtectedRoute path="profile" roles={["ADM"]} />}>
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* REVENUE OFFICER */}

        <Route element={<ProtectedRoute path="revenue-officer" roles={["RCO", "ADM"]} />}>
          <Route path="/revenue-officer" element={<Home />} />
        </Route>
        <Route element={<ProtectedRoute path="revenue-approvals" roles={["RCO", "ADM"]} />}>
          <Route path="/revenue-approvals" element={<RevenueApproval />} />
        </Route>
        <Route element={<ProtectedRoute path="revenue-source-management" roles={["RCO", "ADM"]} />}>
          <Route path="/revenue-source-management" element={<RevenueManagement />}/>
        </Route>
        <Route element={<ProtectedRoute path="generate-transaction" roles={["RCO" , "ADM"]} />}>
          <Route path="/payment-inflow" element={<PaymentInflow />} />
        </Route>
        <Route
          element={<ProtectedRoute path="revenue-cashbook" roles={["RCO", "ADM"]} />}
        >
          <Route path="/revenue-cashbook" element={<Cashbook />} />
        </Route>
        <Route
          element={<ProtectedRoute path="journal-report" roles={["RCO", "ADM"]} />}
        >
          <Route path="/journal-report" element={<JournalReport />} />
        </Route>
        <Route
          element={<ProtectedRoute path="current-journal-report" roles={["RCO", "ADM"]} />}
        >
          <Route path="/current-journal-report" element={<JournalDetail />} />
        </Route>

        {/* Budget */}
        <Route element={<ProtectedRoute path="budget-officer" roles={["BO", "ADM"]} />}>
          <Route path="/budget-officer" element={<BudgetOfficer />} />
        </Route>
        {/* <Route element={<ProtectedRoute path="budget-approval" roles={["BO", "ADM"]} />}>
          <Route path="/budget-approval" element={<BudgetApproval />} />
        </Route> */}
        <Route element={<ProtectedRoute path="budget-item-management" roles={["BO", "ADM"]} />}>
          <Route path="/budget-item-management" element={<BudgetItemManagement />}/>
        </Route>
        <Route element={<ProtectedRoute path="budget-type-management" roles={["BO", "ADM"]} />}>
          <Route path="/budget-type-management" element={<BudgetTypeManagement />}/>
        </Route>
        <Route element={<ProtectedRoute path="budget-allocation" roles={["BO", "ADM"]} />}>
          <Route path="/budget-allocation" element={<BudgetAllocation />} />
        </Route>
        <Route element={<ProtectedRoute path="budget-report" roles={["BO", "ADM"]} />}>
          <Route path="/budget-report" element={<BudgetReport />} />
        </Route>
        <Route element={<ProtectedRoute path="budget/cashbook" roles={["BO", "ADM"]} />}>
          <Route path="/budget/cashbook" element={<BudgetCashbook />} />
        </Route>
        <Route element={<ProtectedRoute path="expenditure-cashbook" roles={["BO", "ADM"]} />}>
          <Route path="/expenditure-cashbook" element={<BGExpenditureCashbook />} />
        </Route>

        {/* Expenditure */}

        <Route element={<ProtectedRoute path="expenditure" roles={["EO", "ADM"]} />}>
          <Route path="/expenditure" element={<ExpenditureDashboard />} />
        </Route>
        <Route element={<ProtectedRoute path="expenditure-approval" roles={["EO", "ADM"]} />}>
          <Route path="/expenditure-approval" element={<ExpenditureApproval />} />
        </Route>
        <Route element={<ProtectedRoute path="expenditure-head-management" roles={["EO", "ADM"]}/>}>
          <Route
            path="/expenditure-head-management/:id"
            element={<EOchartOfAccount />}
          />
        </Route>
        <Route
          element={<ProtectedRoute path="expense-amount" roles={["EO", "ADM"]} />}
        >
          <Route path="/expense-amount" element={<ExpenseManagment />} />
        </Route>
        <Route element={<ProtectedRoute path="vouching" roles={["EO", "ADM"]} />}>
          <Route path="/vouching" element={<Vouching />} />
        </Route>
        <Route element={<ProtectedRoute path="payable" roles={["EO", "ADM"]} />}>
          <Route path="/payable" element={<Payable />} />
        </Route>
        <Route element={<ProtectedRoute path="payable/:id" roles={["EO", "ADM"]} />}>
          <Route path="/payable/:id" element={<PayableView />} />
        </Route>
        <Route element={<ProtectedRoute path="cashbook" roles={["EO", "ADM"]} />}>
          <Route path="/cashbook" element={<ExpenditureCashbook />} />
        </Route>
        <Route
          element={<ProtectedRoute path="cashbook-summary" roles={["EO", "ADM"]} />}
        >
          <Route path="/cashbook-summary" element={<CashbookSummary/>} />
        </Route> 
        <Route
          element={<ProtectedRoute path="journal-voucher" roles={["EO", "ADM"]} />}
        >
          <Route path="/journal-voucher" element={<JournalVoucher />} />
        </Route>
        <Route
          element={
            <ProtectedRoute path="journal-voucher/view" roles={["EO", "ADM"]} />
          }
        >
          <Route path="/journal-voucher/view" element={<JournalVoucherView />} />
        </Route>

        <Route
          element={
            <ProtectedRoute path="journal-voucher/narr" roles={["EO", "ADM"]} />
          }
        >
          <Route path="/journal-voucher/narr" element={<JournalVoucherNarr />} />
        </Route>
        <Route
          element={
            <ProtectedRoute path="/cash-votebook" roles={["EO", "ADM"]} />
          }
        >
          <Route path="/cash-votebook" element={<CashVoteBook />} />
        </Route>

        {/* {FisicalFinancialOfficer} */}
          
        <Route element={<ProtectedRoute path="fisical" roles={["FFR", "ADM"]} />}>
          <Route path="/fiscal-dashboard" element={<FisicalDashboard/>} />
        </Route>
        <Route element={<ProtectedRoute path="fisical-report" roles={["FFR", "ADM"]} />}>
          <Route path="/fiscal-reports" element={<FiscalConsolidatedReport />} />
        </Route>
        <Route element={<ProtectedRoute path="fisical-expenses" roles={["FFR", "ADM"]} />}>
          <Route path="/fiscal-expenses" element={<FiscalExpense />} />
        </Route>
        <Route element={<ProtectedRoute path="fisical-revenue" roles={["FFR", "ADM"]} />}>
          <Route path="/fiscal-revenue" element={<FiscalRevenue />} />
        </Route>
        <Route element={<ProtectedRoute path="creditor-daybook" roles={["FFR", "ADM"]} />}>
          <Route path="/creditor-daybook" element={<CreditorDayBook />} />
        </Route>
        <Route element={<ProtectedRoute path="trial-balance" roles={["FFR", "ADM"]} />}>
          <Route path="/trial-balance" element={<TrialBalance />} />
        </Route>
        <Route element={<ProtectedRoute path="finance-report" roles={["FFR", "ADM"]} />}>
          <Route path="/finance-report" element={<FinancialReport />} />
        </Route>
        <Route element={<ProtectedRoute path="fixed-asset-register" roles={["FFR", "ADM"]} />}>
          <Route path="/fixed-asset-register" element={<FixedAsset />} />
        </Route>
        <Route
          element={<ProtectedRoute path="general-ledger" roles={["FFR", "ADM"]} />}
        >
          <Route path="/general-ledger" element={<GeneralLedger />} />
        </Route>

        {/* HOD Routes */}
        <Route element={<ProtectedRoute path="hod-approval" roles={["HOD", "ADM"]} />}>
          <Route path="/hod-approval" element={<HodApproval />} />
        </Route>

        <Route element={<ProtectedRoute path="audit-approval" roles={["AU", "ADM"]} />}>
          <Route path="/audit-approval" element={<AuditApproval />} />
        </Route>

        <Route element={<ProtectedRoute path="dof-approval" roles={["DOF", "ADM"]} />}>
          <Route path="/dof-approval" element={<DofApproval />} />
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
