"use client";

import {useEffect,useState} from "react";


export default function Products(){


const [products,setProducts]=useState([]);

const [categories,setCategories]=useState([]);


const [category,setCategory]=useState("");
const [name,setName]=useState("");
const [slug,setSlug]=useState("");
const [description,setDescription]=useState("");

const [price,setPrice]=useState("");
const [discount,setDiscount]=useState("");
const [stock,setStock]=useState("");
const [editId,setEditId]=useState(null);


const token =
typeof window !== "undefined"
? localStorage.getItem("token")
:null;




// GET PRODUCTS

const fetchProducts=async()=>{


const res=await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/products",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);


const data=await res.json();

setProducts(data);


};




// GET CATEGORIES


const fetchCategories=async()=>{


const res=await fetch(

"http://`${process.env.NEXT_PUBLIC_API_URL}/api/categories",

{
headers:{
Authorization:`Bearer ${token}`
}
}

);



const data=await res.json();


setCategories(data);


};





// ADD PRODUCT


const addProduct=async(e)=>{


e.preventDefault();



await fetch(

"http://`${process.env.NEXT_PUBLIC_API_URL}/api/products",

{

method:"POST",


headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${token}`

},


body:JSON.stringify({

category_id:category,

name,

slug,

description,

price,

discount_price:discount,

stock,

status:"active"

})


}

);



setName("");
setSlug("");
setDescription("");
setPrice("");
setDiscount("");
setStock("");


fetchProducts();


};






// DELETE PRODUCT


const deleteProduct=async(id)=>{


if(!confirm("Delete Product?"))
return;



await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`,

{

method:"DELETE",

headers:{
Authorization:`Bearer ${token}`
}


}

);


fetchProducts();


};



// OPEN EDIT PRODUCT

const openEdit=(product)=>{


setEditId(product.id);

setCategory(product.category_id);

setName(product.name);

setSlug(product.slug);

setDescription(product.description);

setPrice(product.price);

setDiscount(product.discount_price || "");

setStock(product.stock);



};


const updateProduct=async(e)=>{


e.preventDefault();



await fetch(

`${process.env.NEXT_PUBLIC_API_URL}/api/products/${editId}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${token}`

},


body:JSON.stringify({

category_id:category,

name,

slug,

description,

price,

discount_price:discount,

stock,

status:"active"

})


}

);



setEditId(null);


setName("");
setSlug("");
setDescription("");
setPrice("");
setDiscount("");
setStock("");


fetchProducts();


};

useEffect(()=>{


fetchProducts();

fetchCategories();


},[]);





return (

<div className="container mt-4">


<h2>
Product Management
</h2>



{/* ADD PRODUCT */}


<div className="card p-4 mt-4 mb-4">


<h5>
Add Product
</h5>



<form onSubmit={editId ? updateProduct : addProduct}>

<div className="row">



<div className="col-md-4 mb-3">


<select

className="form-control"

value={category}

onChange={
e=>setCategory(e.target.value)
}

>


<option>
Select Category
</option>


{
categories.map(cat=>(

<option
key={cat.id}
value={cat.id}
>

{cat.name}

</option>

))
}


</select>


</div>




<div className="col-md-4 mb-3">


<input

className="form-control"

placeholder="Product Name"

value={name}

onChange={
e=>setName(e.target.value)
}

/>


</div>




<div className="col-md-4 mb-3">


<input

className="form-control"

placeholder="Slug"

value={slug}

onChange={
e=>setSlug(e.target.value)
}

/>


</div>




<div className="col-md-12 mb-3">


<textarea

className="form-control"

placeholder="Description"

value={description}

onChange={
e=>setDescription(e.target.value)
}

/>


</div>




<div className="col-md-3 mb-3">


<input

className="form-control"

placeholder="Price"

value={price}

onChange={
e=>setPrice(e.target.value)
}

/>


</div>



<div className="col-md-3 mb-3">


<input

className="form-control"

placeholder="Discount Price"

value={discount}

onChange={
e=>setDiscount(e.target.value)
}

/>


</div>




<div className="col-md-3 mb-3">


<input

className="form-control"

placeholder="Stock"

value={stock}

onChange={
e=>setStock(e.target.value)
}

/>


</div>




<div className="col-md-3 mb-3">

<button className="btn btn-primary w-100">

{
editId 
? "Update Product"
: "Add Product"
}

</button>

</div>



</div>



</form>


</div>






{/* PRODUCT LIST */}



<div className="card">


<div className="card-body">


<table className="table table-bordered">


<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Category</th>

<th>Price</th>

<th>Stock</th>

<th>Action</th>


</tr>

</thead>



<tbody>


{

products.map(product=>(


<tr key={product.id}>


<td>
{product.id}
</td>



<td>
{product.name}
</td>



<td>
{product.category_name}
</td>



<td>
₹ {product.price}
</td>



<td>
{product.stock}
</td>




<td>


<button

className="btn btn-warning btn-sm me-2"

onClick={()=>openEdit(product)}

>

Edit

</button>



<button

className="btn btn-danger btn-sm"

onClick={()=>deleteProduct(product.id)}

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