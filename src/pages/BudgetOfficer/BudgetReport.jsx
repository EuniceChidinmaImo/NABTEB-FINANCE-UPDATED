
// import { useEffect } from "react";
import BudgetLayout from "../../Layout/BudgetLayout";
import BudgetRepo from "../../components/BudgetRepo";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchBugdetReport } from "../../redux/slices/budgetReportSlice";

const BudgetReport = () => {

  // const dispatch = useDispatch();
  // const res = useSelector((state) => state.budgetReport);

  // useEffect(() => {
  //   dispatch(fetchBugdetReport());
  // },[dispatch])
  
  return (
    <BudgetLayout>
      <div className=" p-2 bg-white">
        <h3 className="text-xl font-semibold text-green-700">Generate Report</h3>
      </div>
      <BudgetRepo/>
    </BudgetLayout>
  );
};
export default BudgetReport;
