"use client";

export default function Header(){

return(

<nav className="navbar bg-white shadow-sm px-4">

<h4>
Ecommerce Dashboard
</h4>

<button 
className="btn btn-danger"
onClick={()=>{

localStorage.clear();

window.location.replace("/login");

}}
>

Logout

</button>





</nav>

)

}