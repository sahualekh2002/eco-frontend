"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";


export default function Login(){


const router=useRouter();


const [form,setForm]=useState({
email:"",
password:""
});


const [msg,setMsg]=useState("");



const submitHandler=async(e)=>{


e.preventDefault();



const res=await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/customer/login",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

}

);



const data=await res.json();



if(res.ok){


localStorage.setItem(
"customerToken",
data.token
);


localStorage.setItem(
"customer",
JSON.stringify(data.customer)
);



router.push("/");

}
else{

setMsg(data.message);

}


};



return(

<div className="container mt-5">

<div className="card p-4">

<h2>
Customer Login
</h2>


{
msg &&
<div className="alert alert-danger">
{msg}
</div>
}



<form onSubmit={submitHandler}>


<input
className="form-control mb-3"
placeholder="Email"
onChange={(e)=>setForm({
...form,
email:e.target.value
})}
/>



<input
className="form-control mb-3"
type="password"
placeholder="Password"
onChange={(e)=>setForm({
...form,
password:e.target.value
})}
/>


<button className="btn btn-success">

Login

</button>


</form>


</div>

</div>


)

}