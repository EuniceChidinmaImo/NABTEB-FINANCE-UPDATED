import React from "react";
import { PieChart, Pie, Legend, Tooltip, Cell } from "recharts";

const COLORS = ['#4DA54B','#00FC99', '#A3D21A', '#005E39'];

const BudgetAllocationChart = ({data, type}) => {

  return (
    <PieChart width={700} height={400}>
      <Pie
        dataKey={type}
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={95}
        outerRadius={190}
        fill="#82ca9d"
        label="name"
      >
        {data?.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
      </Pie>
       <Tooltip />
       <Legend layout="vertical"  align="left"/>  
    </PieChart>
  );
}
export default BudgetAllocationChart;
