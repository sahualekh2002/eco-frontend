"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function Cart(){


const [cart,setCart] = useState([]);



useEffect(()=>{

loadCart();

},[]);



const loadCart=()=>{

const items = JSON.parse(
localStorage.getItem("cart")
) || [];


setCart(items);

};





const updateQuantity=(id,type)=>{


let updatedCart = cart.map((item)=>{


if(item.id===id){


if(type==="increase"){

item.quantity += 1;

}


if(type==="decrease" && item.quantity>1){

item.quantity -=1;

}


}


return item;


});



setCart(updatedCart);


localStorage.setItem(
"cart",
JSON.stringify(updatedCart)
);


};






const removeItem=(id)=>{


const updatedCart = cart.filter(
(item)=>item.id!==id
);


setCart(updatedCart);


localStorage.setItem(
"cart",
JSON.stringify(updatedCart)
);


};





const total = cart.reduce(

(sum,item)=>
sum + item.price * item.quantity

,0);



if(cart.length===0){


return (

<div className="container py-5 text-center">


<h2>
Your Cart is Empty 🛒
</h2>


<Link

href="/products"

className="btn btn-primary mt-3"

>

Continue Shopping

</Link>


</div>


)

}




return (

<div className="container py-5">


<h1 className="mb-4">
Shopping Cart
</h1>




<div className="row">


<div className="col-md-8">


{

cart.map((item)=>(


<div

className="card mb-3 shadow"

key={item.id}

>


<div className="row g-0">


<div className="col-md-4">


<img

src={
item.image
?
`${process.env.NEXT_PUBLIC_API_URL}/uploads/${item.image}`
:
"/no-image.png"
}

className="img-fluid rounded"

style={{
height:"180px",
width:"100%",
objectFit:"cover"
}}

alt={item.name}

/>


</div>



<div className="col-md-8">


<div className="card-body">


<h4>

{item.name}

</h4>



<h5 className="text-primary">

₹ {item.price}

</h5>



<div className="d-flex align-items-center gap-3 mt-3">


<button

className="btn btn-outline-secondary"

onClick={()=>updateQuantity(item.id,"decrease")}

>

-

</button>



<span className="fw-bold">

{item.quantity}

</span>




<button

className="btn btn-outline-secondary"

onClick={()=>updateQuantity(item.id,"increase")}

>

+

</button>



</div>




<button

className="btn btn-danger mt-3"

onClick={()=>removeItem(item.id)}

>

Remove

</button>



</div>


</div>


</div>


</div>



))

}



</div>





<div className="col-md-4">


<div className="card shadow">


<div className="card-body">


<h3>
Order Summary
</h3>



<hr/>


<h4>

Total:

<span className="text-success">

{" "}₹ {total}

</span>


</h4>



<Link

href="/checkout"

className="btn btn-success w-100 mt-3"

>

Proceed To Checkout

</Link>



</div>


</div>


</div>



</div>



</div>


);

}