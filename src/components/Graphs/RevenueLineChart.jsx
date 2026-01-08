import { LineChart, Line, CartesianGrid, XAxis, YAxis } from 'recharts';

// const data = [
//     {name: '34567', uv: 400, pv: 2400, amt: 2400},
//     {name: '67433', uv: 200, pv: 1400, amt: 1400},
//     {name: '45678', uv: 800, pv: 900, amt: 400},
//     {name: '97644', uv: 600, pv: 2400, amt: 1400},
//     {name: '14863', uv: 760, pv: 1000, amt: 1400},
//     {name: '34573', uv: 400, pv: 2400, amt: 2400},
//     {name: '96357', uv: 600, pv: 1400, amt: 1400},
// ]

const RevenueLineChart = ({data}) => {
  return (
    <LineChart width={1050} height={300} data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <Line type="monotone" dataKey="numberOfReceipts" stroke="#04E761" strokeWidth={5} />
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <XAxis dataKey="revenueCode" />
        <YAxis />
    </LineChart>
  )
}

export default RevenueLineChart;