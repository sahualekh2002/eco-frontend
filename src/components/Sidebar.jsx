export default function Sidebar(){

return(

<div className="sidebar bg-dark text-white p-3">

<h3 className="mb-4">
<i className="bi bi-shop"></i>
 Admin Panel
</h3>


<ul className="nav flex-column">


<li className="nav-item">
<a className="nav-link text-white" href="/dashboard">
<i className="bi bi-speedometer2"></i>
 Dashboard
</a>
</li>


<li>
<a className="nav-link text-white" href="/products">
<i className="bi bi-box"></i>
 Products
</a>
</li>


<li>
<a className="nav-link text-white" href="/categories">
<i className="bi bi-grid"></i>
 Categories
</a>
</li>


<li>
<a className="nav-link text-white" href="/banners">
<i className="bi bi-tags"></i>
 banners
</a>
</li>

<li>
<a className="nav-link text-white" href="/orders">
<i className="bi bi-cart"></i>
 Orders
</a>
</li>


<li>
<a className="nav-link text-white" href="/customers">
<i className="bi bi-people"></i>
 Customers
</a>
</li>


<li>
<a className="nav-link text-white" href="/settings">
<i className="bi bi-gear"></i>
 Settings
</a>
</li>


</ul>


</div>

)

}