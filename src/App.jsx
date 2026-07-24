import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import Inventory from "./pages/Inventory";
import Sales from "./pages/Sales";
import Purchase from "./pages/Purchase";
import Customers from "./pages/Customers";
import Suppliers from "./pages/Suppliers";
import Employees from "./pages/Employees";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import Layout from "./components/Layout";


function App(){


return(

<Routes>


<Route
path="/"
element={<Login/>}
/>



<Route element={<Layout/>}>


<Route

path="/dashboard"

element={<Dashboard/>}

/>


<Route

path="/inventory"

element={<Inventory/>}

/>


<Route

path="/sales"

element={<Sales/>}

/>


<Route

path="/purchase"

element={<Purchase/>}

/>


<Route

path="/customers"

element={<Customers/>}

/>


<Route

path="/suppliers"

element={<Suppliers/>}

/>


<Route

path="/employees"

element={<Employees/>}

/>


<Route

path="/reports"

element={<Reports/>}

/>


<Route

path="/settings"

element={<Settings/>}

/>



</Route>



</Routes>


)

}


export default App;