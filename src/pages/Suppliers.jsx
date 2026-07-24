import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Suppliers.css";


function Suppliers(){


const {suppliers,setSuppliers}=useContext(ERPContext);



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






const addSupplier=()=>{


if(!form.name){

alert("Supplier Name Required");

return;

}




const supplier={


id:Date.now(),


supplierId:"SUP-"+Date.now(),


name:form.name,


mobile:form.mobile,


address:form.address,


gst:form.gst,


openingDue:Number(form.openingDue || 0)


};





const updated=[

...suppliers,

supplier

];



setSuppliers(updated);



localStorage.setItem(

"suppliers",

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







const deleteSupplier=(id)=>{


const updated=suppliers.filter(

s=>s.id!==id

);



setSuppliers(updated);



localStorage.setItem(

"suppliers",

JSON.stringify(updated)

);


};








const filtered=suppliers.filter(s=>

s.name.toLowerCase()

.includes(search.toLowerCase())

);







return(


<div className="supplier-page">


<h2>

🚚 Supplier Management

</h2>






<div className="supplier-form">



<input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Supplier Name"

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





<button

onClick={addSupplier}

>

+ Add Supplier

</button>



</div>







<input

className="search-box"

placeholder="Search Supplier"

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

filtered.map(s=>(


<tr key={s.id}>


<td>

{s.supplierId}

</td>



<td>

{s.name}

</td>



<td>

{s.mobile}

</td>



<td>

{s.address}

</td>



<td>

{s.gst || "-"}

</td>



<td>

₹{s.openingDue}

</td>



<td>


<button

onClick={()=>deleteSupplier(s.id)}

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


export default Suppliers;