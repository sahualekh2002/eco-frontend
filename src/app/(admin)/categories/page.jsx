"use client";

import {useEffect,useState} from "react";


export default function Categories(){


const [categories,setCategories]=useState([]);

const [name,setName]=useState("");
const [slug,setSlug]=useState("");
const [editId,setEditId]=useState(null);
const [editName,setEditName]=useState("");
const [editSlug,setEditSlug]=useState("");
const [editStatus,setEditStatus]=useState("active");

const token=typeof window !== "undefined"
? localStorage.getItem("token")
:null;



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



// ADD CATEGORY

const addCategory=async(e)=>{

e.preventDefault();


await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/categories",
{

method:"POST",

headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},


body:JSON.stringify({

name,
slug,
status:"active"

})


});


setName("");
setSlug("");

fetchCategories();


};




// DELETE CATEGORY

const deleteCategory=async(id)=>{


if(!confirm("Delete this category?"))
return;



await fetch(
`${process.env.NEXT_PUBLIC_API_URL}/api/categories/${id}`,
{

method:"DELETE",

headers:{
Authorization:`Bearer ${token}`
}

});


fetchCategories();


};


// OPEN EDIT

const openEdit=(cat)=>{

setEditId(cat.id);
setEditName(cat.name);
setEditSlug(cat.slug);
setEditStatus(cat.status);

};



// UPDATE CATEGORY

const updateCategory=async()=>{


await fetch(
`${process.env.NEXT_PUBLIC_API_URL}/api/categories/${editId}`,
{

method:"PUT",

headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},


body:JSON.stringify({

name:editName,
slug:editSlug,
status:editStatus

})


}

);



setEditId(null);

fetchCategories();


};

useEffect(()=>{

fetchCategories();

},[]);




return (

<div className="container mt-4">


<h2 className="mb-4">
Category Management
</h2>



<div className="card p-4 mb-4">


<h5>
Add Category
</h5>


<form onSubmit={addCategory}>


<div className="row">


<div className="col-md-5">

<input

className="form-control"

placeholder="Category Name"

value={name}

onChange={
e=>setName(e.target.value)
}

/>

</div>



<div className="col-md-5">

<input

className="form-control"

placeholder="Slug"

value={slug}

onChange={
e=>setSlug(e.target.value)
}

/>

</div>



<div className="col-md-2">


<button className="btn btn-primary w-100">

Add

</button>


</div>


</div>


</form>


</div>





<div className="card">

{
editId && (

<div className="card p-4 mb-4">


<h5>
Edit Category
</h5>


<input

className="form-control mb-2"

value={editName}

onChange={
e=>setEditName(e.target.value)
}

/>



<input

className="form-control mb-2"

value={editSlug}

onChange={
e=>setEditSlug(e.target.value)
}

/>



<select

className="form-control mb-2"

value={editStatus}

onChange={
e=>setEditStatus(e.target.value)
}

>

<option value="active">
Active
</option>


<option value="inactive">
Inactive
</option>


</select>



<button

className="btn btn-success"

onClick={updateCategory}

>

Update Category

</button>



<button

className="btn btn-secondary ms-2"

onClick={()=>setEditId(null)}

>

Cancel

</button>


</div>

)
}

<div className="card-body">


<table className="table table-bordered">


<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Slug</th>

<th>Status</th>

<th>Action</th>


</tr>


</thead>


<tbody>


{

categories.map((cat)=>(


<tr key={cat.id}>


<td>
{cat.id}
</td>


<td>
{cat.name}
</td>


<td>
{cat.slug}
</td>


<td>

<span className="badge bg-success">

{cat.status}

</span>


</td>



<td>


<button

className="btn btn-warning btn-sm me-2"

onClick={()=>openEdit(cat)}

>

Edit

</button>



<button

className="btn btn-danger btn-sm"

onClick={()=>deleteCategory(cat.id)}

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