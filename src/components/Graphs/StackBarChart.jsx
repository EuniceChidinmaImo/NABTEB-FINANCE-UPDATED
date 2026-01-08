import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Line,
} from "recharts";

const data = [
  {
    name: "Salary",
    Expenditure: 400000,
  },
  {
    name: "Sales",
    Revenue: 500000,
  },
  {
    name: "Income",
    Revenue: 440000,
  
  },
  {
    name: "Transportation",
    Expenditure: 500000,
    
  },
  {
    name: "Miscellaneous",
    Expenditure: 550000,
   
  },
];

const propertyToCheck = "lab2";

const checkerLab2 = data[0]["lab3"];

const x = data.map((e) => {
    const response = []
    if(e.lab !== ""){
       response.push("first")
    }else if(e.lab1 !==""){
        response.push("second")
    }else if(e.lab3 !== ""){
        response.push("third")
    }
    return response;
});

function isPropertyPresent(array, property) {
  return array.some(item => item.hasOwnProperty(property));
}

// Call the function and log the result
// console.log(isPropertyPresent(data, propertyToCheck));  

const checker = data.some((e) => e.hasOwnProperty("lab3"));
// console.log(data);

const COLORS = ['#B9B9B9','#1C32FB', '#022115', '#005E39'];
const StackBarChart = ({data}) => {

  console.log(data)
  return (
    <>
      <BarChart
        width={700}
        height={500}
        data={data}
        margin={{
        top: 20,
        right: 30,
        left: 20,
        bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend/>
        <Bar dataKey="value" barSize={"50"} stackId="a" fill="#005E39" />
      </BarChart>
     
    </>
  );
}
export default StackBarChart;