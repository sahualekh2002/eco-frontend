"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function Products(){


const [products,setProducts]=useState([]);

const [loading,setLoading]=useState(true);



useEffect(()=>{

getProducts();

},[]);





const getProducts=async()=>{


try{


const res=await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/products"
);



const data=await res.json();



console.log(data);



setProducts(
data.products || data
);



}
catch(error){

console.log("Product fetch error",error);

}

finally{

setLoading(false);

}


};





if(loading){

return (

<div className="container mt-5">

<h3>
Loading Products...
</h3>

</div>

)

}




return (

<div className="container py-5">


<h1 className="text-center mb-5">
Our Products
</h1>



<div className="row">


{

products.length > 0 ?


products.map((product)=>(



<div
className="col-lg-4 col-md-6 mb-4"
key={product.id}
>


<div className="card shadow h-100">



<img

src={
product.image

?

`${process.env.NEXT_PUBLIC_API_URL}/uploads/${product.image}`

:

"/no-image.png"

}

className="card-img-top"

style={{

height:"250px",

objectFit:"cover"

}}

alt={product.name}

/>



<div className="card-body d-flex flex-column">



<h5 className="card-title">

{product.name}

</h5>



<h6 className="text-success">

₹ {product.price}

</h6>



<p className="text-muted">

{
product.description
?
product.description.substring(0,100)
:
"No description available"
}

</p>




<div className="mt-auto">


<Link

href={`/products/${product.id}`}

className="btn btn-primary w-100"

>

View Product

</Link>


</div>



</div>



</div>



</div>



))


:

<div className="text-center">

<h4>
No Products Available
</h4>

</div>


}



</div>



</div>


);


}