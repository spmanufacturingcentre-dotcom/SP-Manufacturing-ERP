import { NavLink } from "react-router-dom";

import "./Sidebar.css";


function Sidebar(){


return(

<div className="sidebar">


<h2>
SP ERP
</h2>


<p className="title">
Manufacturing
</p>



<nav>


<NavLink to="/dashboard">
📊 Dashboard
</NavLink>



<NavLink to="/sales">
💰 Sales
</NavLink>



<NavLink to="/purchase">
🛒 Purchase
</NavLink>



<NavLink to="/inventory">
📦 Inventory
</NavLink>



<NavLink to="/customers">
👥 Customer
</NavLink>



<NavLink to="/suppliers">
🚚 Supplier
</NavLink>



<NavLink to="/employees">
👨‍💼 Employee
</NavLink>



<NavLink to="/reports">
📈 Reports
</NavLink>



<NavLink to="/settings">
⚙️ Settings
</NavLink>



</nav>



</div>


)


}


export default Sidebar;