import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Inventory.css";


function Inventory(){


const {products, addProduct, setProducts}=useContext(ERPContext);



const [form,setForm]=useState({

name:"",
code:"",
category:"",
stock:"",
purchase:"",
selling:""

});



const [editId,setEditId]=useState(null);



const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};




const saveProduct=()=>{


const product={


id: editId || Date.now(),

...form,

stock:Number(form.stock),

purchase:Number(form.purchase),

selling:Number(form.selling)

};



let updated;



if(editId){


updated = products.map(item=>

item.id===editId ? product : item

);


}

else{


updated=[

...products,

product

];


}



setProducts(updated);



localStorage.setItem(

"products",

JSON.stringify(updated)

);



setForm({

name:"",
code:"",
category:"",
stock:"",
purchase:"",
selling:""

});


setEditId(null);


};





const editProduct=(item)=>{


setForm({

name:item.name,

code:item.code,

category:item.category,

stock:item.stock,

purchase:item.purchase,

selling:item.selling

});


setEditId(item.id);


};





const deleteProduct=(id)=>{


const updated = products.filter(

item=>item.id!==id

);


setProducts(updated);



localStorage.setItem(

"products",

JSON.stringify(updated)

);


};





return(


<div className="inventory">


<h1>📦 Inventory Management</h1>




<div className="productForm">


<input
name="name"
placeholder="Product Name"
value={form.name}
onChange={handleChange}
/>



<input
name="code"
placeholder="Product Code"
value={form.code}
onChange={handleChange}
/>



<input
name="category"
placeholder="Category"
value={form.category}
onChange={handleChange}
/>



<input
name="stock"
placeholder="Stock Quantity"
value={form.stock}
onChange={handleChange}
/>



<input
name="purchase"
placeholder="Purchase Price"
value={form.purchase}
onChange={handleChange}
/>



<input
name="selling"
placeholder="Selling Price"
value={form.selling}
onChange={handleChange}
/>



<button onClick={saveProduct}>

{
editId ? "Update Product" : "+ Add Product"
}

</button>


</div>





<div className="tableBox">


<table>


<thead>

<tr>

<th>Code</th>

<th>Product</th>

<th>Category</th>

<th>Stock</th>

<th>Purchase</th>

<th>Selling</th>

<th>Status</th>

<th>Action</th>

</tr>

</thead>



<tbody>


{

products.map(item=>(


<tr key={item.id}>


<td>{item.code}</td>

<td>{item.name}</td>

<td>{item.category}</td>

<td>{item.stock}</td>

<td>₹{item.purchase}</td>

<td>₹{item.selling}</td>



<td>


{

item.stock > 20 ?

<span className="green">
Available
</span>

:

item.stock > 0 ?

<span className="yellow">
Low Stock
</span>

:

<span className="red">
Out Stock
</span>


}


</td>



<td>


<button

onClick={()=>editProduct(item)}

>

✏ Edit

</button>



<button

onClick={()=>deleteProduct(item.id)}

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



</div>


);


}



export default Inventory;