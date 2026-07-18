"use client";

import { useEffect, useState } from "react";


export default function CustomersPage(){


const [customers,setCustomers]=useState([]);

const [loading,setLoading]=useState(true);



useEffect(()=>{


fetchCustomers();


},[]);




const fetchCustomers=async()=>{


try{


const res=await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/customer/all"
);


const data=await res.json();


setCustomers(data);


}
catch(error){

console.log(error);

}
finally{

setLoading(false);

}


};





return (

<div className="container mt-5">


<h2 className="mb-4">
Customers List
</h2>



{
loading ?

<h4>
Loading...
</h4>

:

<div className="card shadow">


<div className="card-body">



<table className="table table-bordered table-hover">


<thead className="table-dark">

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Registered Date</th>

</tr>


</thead>



<tbody>


{

customers.length > 0 ?


customers.map((customer)=>(


<tr key={customer.id}>


<td>
{customer.id}
</td>


<td>
{customer.name}
</td>


<td>
{customer.email}
</td>


<td>
{
new Date(customer.created_at)
.toLocaleDateString()
}
</td>


</tr>


))


:

<tr>

<td 
colSpan="4"
className="text-center"
>

No Customers Found

</td>

</tr>


}



</tbody>



</table>



</div>


</div>


}



</div>


);


}