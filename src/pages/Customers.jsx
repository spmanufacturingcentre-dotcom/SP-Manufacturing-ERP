import { useState } from "react";
import "./Customers.css";


function Customers(){


const [customers,setCustomers]=useState(()=>{

const data=localStorage.getItem("customers");

return data ? JSON.parse(data):[];

});



const [form,setForm]=useState({

name:"",
mobile:"",
address:"",
gst:"",
openingDue:""

});



const [search,setSearch]=useState("");



const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};





const addCustomer=()=>{


if(!form.name){

alert("Customer Name Required");

return;

}



const customer={


id:Date.now(),


customerId:"CUS-"+Date.now(),


name:form.name,


mobile:form.mobile,


address:form.address,


gst:form.gst,


openingDue:Number(form.openingDue || 0)


};





const updated=[

...customers,

customer

];



setCustomers(updated);



localStorage.setItem(

"customers",

JSON.stringify(updated)

);




setForm({

name:"",
mobile:"",
address:"",
gst:"",
openingDue:""

});



};








const deleteCustomer=(id)=>{


const updated=

customers.filter(

c=>c.id!==id

);



setCustomers(updated);



localStorage.setItem(

"customers",

JSON.stringify(updated)

);



};







const filtered=customers.filter(c=>

c.name.toLowerCase()

.includes(search.toLowerCase())

);



return(


<div className="customer-page">


<h2>

👥 Customer Management

</h2>




<div className="customer-form">



<input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Customer Name"

/>





<input

name="mobile"

value={form.mobile}

onChange={handleChange}

placeholder="Mobile Number"

/>





<textarea

name="address"

value={form.address}

onChange={handleChange}

placeholder="Address"

/>






<input

name="gst"

value={form.gst}

onChange={handleChange}

placeholder="GST Number"

/>






<input

type="number"

name="openingDue"

value={form.openingDue}

onChange={handleChange}

placeholder="Opening Due"

/>






<button onClick={addCustomer}>

+ Add Customer

</button>



</div>







<input

className="search-box"

placeholder="Search Customer"

value={search}

onChange={e=>setSearch(e.target.value)}

/>







<table>


<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Mobile</th>

<th>Address</th>

<th>GST</th>

<th>Due</th>

<th>Action</th>

</tr>


</thead>




<tbody>


{

filtered.map(c=>(


<tr key={c.id}>


<td>

{c.customerId}

</td>



<td>

{c.name}

</td>



<td>

{c.mobile}

</td>



<td>

{c.address}

</td>



<td>

{c.gst || "-"}

</td>



<td>

₹{c.openingDue}

</td>



<td>


<button

onClick={()=>deleteCustomer(c.id)}

>

🗑 Delete

</button>



</td>


</tr>


))


}



</tbody>



</table>



</div>


);


}


export default Customers;