"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function Register(){

const router = useRouter();


const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
});


const [message,setMessage]=useState("");



const handleChange=(e)=>{

setForm({
    ...form,
    [e.target.name]:e.target.value
});

};



const submitHandler=async(e)=>{

e.preventDefault();


try{


const res = await fetch(
"http://`${process.env.NEXT_PUBLIC_API_URL}/api/customer/register",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(form)
}
);



const data = await res.json();



if(res.ok){

setMessage("Registration successful");


setTimeout(()=>{

router.push("/user-login");

},1000);


}
else{

setMessage(data.message || "Registration failed");

}


}
catch(error){

setMessage("Server error");

}



};



return (

<div className="container mt-5">


<div className="row justify-content-center">


<div className="col-md-5">


<div className="card shadow">


<div className="card-body">


<h2 className="text-center mb-4">
Create Account
</h2>



{
message &&
<div className="alert alert-info">
{message}
</div>
}



<form onSubmit={submitHandler}>


<div className="mb-3">

<label>
Name
</label>

<input
type="text"
name="name"
className="form-control"
placeholder="Enter name"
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
name="email"
className="form-control"
placeholder="Enter email"
onChange={handleChange}
required
/>

</div>




<div className="mb-3">

<label>
Password
</label>


<input
type="password"
name="password"
className="form-control"
placeholder="Enter password"
onChange={handleChange}
required
/>

</div>




<button 
className="btn btn-primary w-100"
>
Register
</button>



</form>



</div>

</div>


</div>


</div>


</div>


);

}