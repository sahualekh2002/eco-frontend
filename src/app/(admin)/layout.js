import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import ProtectedRoute from "../../components/ProtectedRoute";
import "../(admin)/globals2.css";


export default function AdminLayout({children}){


return(

<ProtectedRoute>


<Sidebar/>


<main>


<Header/>


<div className="container-fluid p-4">

{children}

</div>


</main>


</ProtectedRoute>


)

}