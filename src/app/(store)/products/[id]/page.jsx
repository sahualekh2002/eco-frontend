"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";


export default function ProductDetails(){


const params = useParams();

const id = params.id;


const [product,setProduct]=useState(null);

const [loading,setLoading]=useState(true);




useEffect(()=>{


if(id){

fetchProduct();

}


},[id]);





const fetchProduct=async()=>{


try{


const res=await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`

);



const data=await res.json();



console.log(data);



setProduct(
data.product || data
);



}

catch(error){

console.log(error);

}


finally{

setLoading(false);

}


};






const addToCart=()=>{


let cart = JSON.parse(
localStorage.getItem("cart")
) || [];



const existingProduct = cart.find(

(item)=>item.id === product.id

);



if(existingProduct){


existingProduct.quantity +=1;


}

else{


cart.push({

id:product.id,

name:product.name,

price:product.price,

image:product.image,

quantity:1

});


}



localStorage.setItem(

"cart",

JSON.stringify(cart)

);



alert("Added to cart");


};







if(loading){


return (

<div className="container mt-5">

<h3>
Loading Product...
</h3>

</div>

);


}






if(!product){


return (

<div className="container mt-5">

<h3>
Product Not Found
</h3>

</div>

);


}






return (

<div className="container py-5">


<div className="row align-items-center">



<div className="col-md-6 mb-4">


<img


src={

product.image

?

`${process.env.NEXT_PUBLIC_API_URL}/uploads/${product.image}`

:

"/no-image.png"

}


alt={product.name}


className="img-fluid rounded shadow"



style={{

height:"450px",

width:"100%",

objectFit:"cover"

}}


/>


</div>







<div className="col-md-6">



<h1>

{product.name}

</h1>




<h2 className="text-success mt-3">

₹ {product.price}

</h2>




<div className="mt-4">


<p>

{product.description}

</p>


</div>






<div className="mt-3">


<strong>
Stock:
</strong>


{" "}

{

product.stock > 0

?

product.stock

:

"Out of Stock"

}


</div>







<button


className="btn btn-primary btn-lg mt-4"


disabled={product.stock<=0}


onClick={addToCart}


>


Add To Cart 🛒


</button>





</div>



</div>



</div>


);


}