import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const ExpenditureBarChart = ({data}) => {
  return (
    <BarChart
    width={1050}
    height={300}
    data={data}
    margin={{
      top: 5,
      right: 0,
      left: 0,
      bottom: 5,
    }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis tickLine={false} dataKey={"expenseHead"} />
    <YAxis />
    <Tooltip />
    {/* <Legend /> */}
    <Bar dataKey="vouchersRaised" barSize={50} stackId="a" fill="#4DA54B" />
  </BarChart>
  )
}

export default ExpenditureBarChart;