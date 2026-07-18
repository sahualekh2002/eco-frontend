"use client";


import {useEffect,useState} from "react";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";



export default function Dashboard(){


const [data,setData]=useState({

products:0,
orders:0,
customers:0,
revenue:0

});



useEffect(()=>{


fetchDashboard();


},[]);




const fetchDashboard=async()=>{


const token=localStorage.getItem("token");



const res=await fetch(

"http://`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);



const result=await res.json();



setData(result);


};






const chartData=[

{
name:"Products",
value:data.products
},

{
name:"Orders",
value:data.orders
},

{
name:"Customers",
value:data.customers
}


];





return(

<div>



<h1 className="text-3xl font-bold">

Dashboard

</h1>




<div className="grid grid-cols-4 gap-5 mt-8">



<div className="bg-white shadow p-5 rounded">

<h3>Total Products</h3>

<p className="text-3xl font-bold">

{data.products}

</p>

</div>




<div className="bg-white shadow p-5 rounded">

<h3>Total Orders</h3>

<p className="text-3xl font-bold">

{data.orders}

</p>

</div>




<div className="bg-white shadow p-5 rounded">

<h3>Customers</h3>

<p className="text-3xl font-bold">

{data.customers}

</p>

</div>





<div className="bg-white shadow p-5 rounded">

<h3>Revenue</h3>

<p className="text-3xl font-bold">

₹{data.revenue}

</p>

</div>




</div>






<div className="bg-white shadow rounded p-5 mt-10">


<h2 className="text-xl font-bold mb-5">

Sales Overview

</h2>



<ResponsiveContainer width="100%" height={300}>


<BarChart data={chartData}>


<XAxis dataKey="name"/>


<YAxis/>


<Tooltip/>


<Bar 
dataKey="value"
/>


</BarChart>


</ResponsiveContainer>



</div>




</div>

)


}