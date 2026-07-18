"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function ProtectedRoute({children}){


const router = useRouter();

const [authenticated,setAuthenticated] = useState(false);

const [loading,setLoading] = useState(true);



useEffect(()=>{


const token = localStorage.getItem("token");


if(!token){

router.replace("/login");

}
else{

setAuthenticated(true);

}


setLoading(false);


},[router]);



if(loading){

return (

<div className="text-center mt-5">

<div className="spinner-border"></div>

</div>

)

}



if(!authenticated){

return null;

}



return children;


}