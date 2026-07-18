"use client";

import Link from "next/link";
import {useEffect,useState} from "react";


export default function Navbar(){


const [logged,setLogged]=useState(false);



useEffect(()=>{

const token=localStorage.getItem("userToken");

if(token)
{
setLogged(true);
}

},[]);




const logout=()=>{

localStorage.removeItem("userToken");

setLogged(false);

window.location.href="/login";

};




return (

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">


<div className="container">


<Link 
href="/products-list"
className="navbar-brand"
>

MyStore

</Link>



<button

className="navbar-toggler"

data-bs-toggle="collapse"

data-bs-target="#menu"

>

<span className="navbar-toggler-icon"></span>

</button>




<div 
className="collapse navbar-collapse"
id="menu"
>


<ul className="navbar-nav ms-auto">


<li className="nav-item">

<Link
href="/products-list"
className="nav-link"
>

Products

</Link>

</li>




<li className="nav-item">

<Link
href="/cart"
className="nav-link"
>

Cart

</Link>

</li>



{

logged ? (

<li className="nav-item">

<button

className="btn btn-danger btn-sm mt-1"

onClick={logout}

>

Logout

</button>

</li>


)

:(


<>

<li className="nav-item">

<Link
href="/login"
className="nav-link"
>

Login

</Link>

</li>



<li className="nav-item">

<Link
href="/register"
className="nav-link"
>

Register

</Link>

</li>

</>


)

}



</ul>


</div>


</div>


</nav>

);


}