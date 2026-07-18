"use client";

import {useEffect,useState} from "react";


export default function Orders(){


const [orders,setOrders]=useState([]);


const token =
typeof window !== "undefined"
? localStorage.getItem("token")
:null;



// GET ORDERS

const fetchOrders=async()=>{


const res=await fetch(

"http://`${process.env.NEXT_PUBLIC_API_URL}/api/orders",

{

headers:{

Authorization:`Bearer ${token}`

}

}

);


const data=await res.json();


setOrders(data);


};





// UPDATE ORDER

const updateOrder=async(id,order_status,payment_status)=>{


await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${token}`

},


body:JSON.stringify({

order_status,

payment_status

})


}

);



fetchOrders();


};





// DELETE ORDER


const deleteOrder=async(id)=>{


if(!confirm("Delete this order?"))
return;



await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}`,

{

method:"DELETE",

headers:{

Authorization:`Bearer ${token}`

}

}

);



fetchOrders();


};





useEffect(()=>{


fetchOrders();


},[]);





return (

<div className="container mt-4">


<h2 className="mb-4">

Order Management

</h2>




<div className="card">


<div className="card-body">



<table className="table table-bordered">


<thead>

<tr>

<th>ID</th>

<th>Customer</th>

<th>Email</th>

<th>Phone</th>

<th>Total</th>

<th>Payment</th>

<th>Status</th>

<th>Action</th>


</tr>

</thead>



<tbody>


{

orders.map(order=>(


<tr key={order.id}>


<td>

#{order.id}

</td>



<td>

{order.customer_name}

</td>



<td>

{order.customer_email}

</td>



<td>

{order.customer_phone}

</td>



<td>

₹ {order.total_amount}

</td>





<td>


<select

className="form-select"


value={order.payment_status}


onChange={
e=>

updateOrder(

order.id,

order.order_status,

e.target.value

)

}


>


<option value="pending">

Pending

</option>


<option value="paid">

Paid

</option>


<option value="failed">

Failed

</option>


</select>


</td>





<td>


<select

className="form-select"


value={order.order_status}


onChange={
e=>

updateOrder(

order.id,

e.target.value,

order.payment_status

)

}


>


<option value="pending">

Pending

</option>


<option value="confirmed">

Confirmed

</option>


<option value="packed">

Packed

</option>


<option value="shipped">

Shipped

</option>


<option value="delivered">

Delivered

</option>


<option value="cancelled">

Cancelled

</option>



</select>


</td>


<td>

<a

href={`${process.env.NEXT_PUBLIC_API_URL}/api/invoice/${order.id}`}

target="_blank"

className="btn btn-primary btn-sm"

>

Download Invoice 📄

</a>


</td>



<td>


<button

className="btn btn-danger btn-sm"

onClick={()=>deleteOrder(order.id)}

>

Delete

</button>


</td>



</tr>


))


}



</tbody>



</table>



</div>


</div>



</div>


);


}