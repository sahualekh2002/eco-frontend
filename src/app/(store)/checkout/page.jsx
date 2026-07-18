"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function Checkout(){

const router = useRouter();


const [cart,setCart] = useState([]);

const [form,setForm] = useState({

name:"",
email:"",
phone:"",
address:""

});


const [message,setMessage] = useState("");



useEffect(()=>{


const items = JSON.parse(
localStorage.getItem("cart")
) || [];


setCart(items);


},[]);





const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:e.target.value

});


};






const total = cart.reduce(

(sum,item)=>
sum + item.price * item.quantity

,0);







const placeOrder=async(e)=>{


e.preventDefault();



const token = localStorage.getItem(
"customerToken"
);



try{


const res = await fetch(

"http://`${process.env.NEXT_PUBLIC_API_URL}/api/orders",

{

method:"POST",

headers:{

"Content-Type":"application/json",

"Authorization":`Bearer ${token}`

},


body:JSON.stringify({

customer:form,

products:cart,

total:total

})

}

);




const data = await res.json();




if(res.ok){


setMessage(
"Order placed successfully 🎉"
);



if(res.ok){


await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/invoice/send/${data.orderId}`,

{
method:"POST"
}

);



localStorage.removeItem("cart");


router.push("/");

}


setTimeout(()=>{


router.push("/");


},2000);



}
else{


setMessage(
data.message || "Order failed"
);


}



}
catch(error){


console.log(error);

setMessage(
"Server error"
);


}



};






return (


<div className="container py-5">


<h1 className="mb-4">
Checkout
</h1>



<div className="row">


<div className="col-md-7">


<div className="card shadow">


<div className="card-body">



{
message &&

<div className="alert alert-info">

{message}

</div>

}



<form onSubmit={placeOrder}>


<div className="mb-3">

<label>
Name
</label>

<input

className="form-control"

name="name"

value={form.name}

onChange={handleChange}

required

/>

</div>





<div className="mb-3">

<label>
Email
</label>

<input

type="email"

className="form-control"

name="email"

value={form.email}

onChange={handleChange}

required

/>

</div>





<div className="mb-3">

<label>
Phone
</label>


<input

className="form-control"

name="phone"

value={form.phone}

onChange={handleChange}

required

/>

</div>






<div className="mb-3">

<label>
Address
</label>


<textarea

className="form-control"

rows="4"

name="address"

value={form.address}

onChange={handleChange}

required

></textarea>


</div>





<button

className="btn btn-success w-100"

>

Place Order

</button>



</form>



</div>


</div>


</div>






<div className="col-md-5">


<div className="card shadow">


<div className="card-body">


<h3>
Order Summary
</h3>


<hr/>




{

cart.map((item)=>(


<div

className="d-flex justify-content-between mb-2"

key={item.id}

>


<span>

{item.name} x {item.quantity}

</span>


<span>

₹ {item.price * item.quantity}

</span>


</div>



))


}




<hr/>


<h4>

Total:

<span className="text-success">

{" "}₹ {total}

</span>


</h4>



</div>


</div>


</div>



</div>



</div>


);

}