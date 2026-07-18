"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


const API_URL = "http://`${process.env.NEXT_PUBLIC_API_URL}/api";


export default function Login(){

const router = useRouter();


const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const [error,setError] = useState("");

const [loading,setLoading] = useState(false);



const handleLogin = async(e)=>{

e.preventDefault();

setError("");
setLoading(true);


try{


const res = await fetch(
`${API_URL}/admin/login`,
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

}

);



const data = await res.json();



if(res.ok){


localStorage.setItem(
"token",
data.token
);


localStorage.setItem(
"admin",
JSON.stringify(data.admin)
);


router.push("/dashboard");


}
else{

setError(
data.message || "Login failed"
);

}


}

catch(error){

setError(
"Server connection failed"
);

}


finally{

setLoading(false);

}


};



return(

<div className="container mt-5">


<div className="row justify-content-center">


<div className="col-md-5">


<div className="card shadow border-0 p-4">


<h2 className="text-center mb-4">

<i className="bi bi-shield-lock"></i>

<br/>

Admin Login

</h2>



{
error &&

<div className="alert alert-danger">

{error}

</div>

}



<form onSubmit={handleLogin}>


<div className="mb-3">


<label className="form-label">

Email

</label>


<input

className="form-control"

type="email"

placeholder="admin@gmail.com"

value={email}

onChange={(e)=>setEmail(e.target.value)}

required

/>


</div>



<div className="mb-3">


<label className="form-label">

Password

</label>


<input

className="form-control"

type="password"

placeholder="********"

value={password}

onChange={(e)=>setPassword(e.target.value)}

required

/>


</div>



<button

className="btn btn-primary w-100"

disabled={loading}

>


{

loading ?

"Logging in..." :

"Login"

}


</button>


</form>


</div>


</div>


</div>


</div>


)

}