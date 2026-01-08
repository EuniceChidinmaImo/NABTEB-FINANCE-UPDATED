import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { formatChart } from "../../utils/chartFormat";

export default function Chart({data}) {
  
  const chartData = formatChart(data);

  return (
    <BarChart
      width={1200}
      height={400}
      data={data}
      margin={{
        top: 5,
        right: 20,
        left: 50,
        bottom: 5,
      }}
      label
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="divisionName" />
      <YAxis />
      <Tooltip />
      {/* <Legend/> */}
      <Bar dataKey="userCount" barSize={50} stackId="a" fill="#4DA54B" />
    </BarChart>
  );
}
