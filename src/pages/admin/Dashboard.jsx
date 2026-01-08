import { useEffect } from "react";
import DashboardLayout from "../../Layout/DashboardLayout";
import Chart from "../../components/Graphs/AdminChart";
import { Icon, Stack } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { FiLoader } from 'react-icons/fi'
import { fetchAdminDashboard } from "../../redux/slices/dashboard";

const Dashboard = () => {

  const dispatch = useDispatch();
  const dashboard = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchAdminDashboard());
  }, [dispatch])

  const data = dashboard?.admin_dashboard?.returnedObject;

  return (
    <DashboardLayout>
      <Stack bg={"white"} pos={"relative"} p={5}>
        <div className="p-2">
          <h3 className="text-xl font-semibold text-green-700">Dashboard</h3>
        </div>
        <h3 className="text-1xl text-green-700 p-1 text-center">
          Number of users in each Department
        </h3>
        <div className="">
          <p className="text-1xl text-green-700 -rotate-90 absolute top-80 -left-5 p-0">
            Number of users
          </p>
        </div>
        {
          dashboard?.loading ? 
          <div className="w-full h-[300px] flex flex-col items-center justify-center">
            <Icon as={FiLoader} w={6} h={6} className='animate-spin'/>
          </div> : 
          <Chart data={data}/>
        }
        <p className="text-1xl text-green-700 text-center ">
          Names of each Departments
        </p>
      </Stack>
    </DashboardLayout>
  );
};
export default Dashboard;
