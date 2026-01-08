import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
  } from "recharts";
  
  export const data = [
    {
      name: "43678",
      uv: 350,
      user: 200,
    },
    {
      name: "45955",
      uv: 350,
      user: 300,
    },
    {
      name: "56660",
      uv: 350,
      user: 100,
    },
    {
      name: "23590",
      uv: 350,
      user: 300,
    },
    {
      name: "96843",
      uv: 350,
      user: 250,
    },
    {
      name: "43678",
      uv: 350,
      user: 200,
    },
    {
      name: "45955",
      uv: 350,
      user: 300,
    },
    {
      name: "56660",
      uv: 350,
      user: 100,
    },
    {
      name: "23590",
      uv: 350,
      user: 300,
    },
    {
      name: "96843",
      uv: 350,
      user: 250,
    },
  ];
  
const RevenueChart = ({data, xLabel}) => {
  const newdata = data?.slice(0, 10);
  
  return (
    <BarChart
      width={1050}
      height={300}
      data={newdata}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xLabel} />
      <YAxis />
      <Tooltip />
      {/* <Legend /> */}
      <Bar dataKey="totalAmount" barSize={50} stackId="a" fill="#4DA54B" />
    </BarChart>
  );
}

export default RevenueChart;
  