import { useContext } from "react";
import { ERPContext } from "../context/ERPContext";

import "./Dashboard.css";


function Dashboard(){


const context = useContext(ERPContext);



const products = context?.products || [];

const sales = JSON.parse(
localStorage.getItem("sales")
) || [];


const purchases = JSON.parse(
localStorage.getItem("purchases")
) || [];


const customers = JSON.parse(
localStorage.getItem("customers")
) || [];




const totalSales = sales.reduce(
(sum,item)=>sum + Number(item.total || 0),
0
);


const totalPurchase = purchases.reduce(
(sum,item)=>sum + Number(item.total || 0),
0
);



return(


<div className="dashboard">


<h1>
📊 SP Manufacturing ERP Dashboard
</h1>



<div className="dashboard-cards">



<div className="dash-card blue">

<h3>
💰 Total Sales
</h3>

<h2>
₹{totalSales}
</h2>

<p>
All sales records
</p>

</div>




<div className="dash-card green">

<h3>
🛒 Total Purchase
</h3>

<h2>
₹{totalPurchase}
</h2>

<p>
All purchase records
</p>

</div>




<div className="dash-card orange">

<h3>
📦 Total Products
</h3>

<h2>
{products.length}
</h2>

<p>
Inventory items
</p>

</div>




<div className="dash-card purple">

<h3>
👥 Customers
</h3>

<h2>
{customers.length}
</h2>

<p>
Registered customers
</p>

</div>




</div>





<div className="dashboard-box">


<h2>
Welcome Admin 👋
</h2>


<p>
SP Manufacturing ERP - Manufacturing Management System
</p>


</div>



</div>


)

}


export default Dashboard;