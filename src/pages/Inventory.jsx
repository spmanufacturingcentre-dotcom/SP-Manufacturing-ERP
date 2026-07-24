import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";

import "./Inventory.css";


function Inventory(){


const {
products,
addProduct,
setProducts

}=useContext(ERPContext);



const [search,setSearch]=useState("");



const emptyProduct={

name:"",
code:"",
category:"",
stock:"",
purchase:"",
sale:""

};



const [product,setProduct]=useState(emptyProduct);



const [editId,setEditId]=useState(null);





const handleChange=(e)=>{

setProduct({

...product,

[e.target.name]:e.target.value

});

};






const saveProduct=()=>{


if(!product.name){

alert("Product name required");

return;

}




if(editId){



const updated=products.map(item=>

item.id===editId

?

{

...product,

id:editId,

stock:Number(product.stock),

purchase:Number(product.purchase),

sale:Number(product.sale)

}

:

item


);



setProducts(updated);


setEditId(null);



}

else{


addProduct({

...product,

id:Date.now(),

stock:Number(product.stock),

purchase:Number(product.purchase),

sale:Number(product.sale)

});


}



setProduct(emptyProduct);



};







const editProduct=(item)=>{


setProduct({

name:item.name,

code:item.code,

category:item.category,

stock:item.stock,

purchase:item.purchase,

sale:item.sale

});


setEditId(item.id);


};






const deleteProduct=(id)=>{


const data=products.filter(

item=>item.id!==id

);


setProducts(data);


};






const filteredProducts=products.filter(item=>

item.name
?.toLowerCase()
.includes(
search.toLowerCase()
)

);






return(


<div className="inventory">



<h1>
📦 Inventory Management
</h1>





<div className="inventory-form">


<input
name="name"
placeholder="Product Name"
value={product.name}
onChange={handleChange}
/>


<input
name="code"
placeholder="Product Code"
value={product.code}
onChange={handleChange}
/>



<input
name="category"
placeholder="Category"
value={product.category}
onChange={handleChange}
/>



<input
name="stock"
placeholder="Stock Qty"
value={product.stock}
onChange={handleChange}
/>



<input
name="purchase"
placeholder="Purchase Price"
value={product.purchase}
onChange={handleChange}
/>



<input
name="sale"
placeholder="Selling Price"
value={product.sale}
onChange={handleChange}
/>




<button onClick={saveProduct}>

{
editId ? "Update Product" : "Add Product"
}

</button>




</div>







<input

className="search"

placeholder="Search Product..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>






<table>


<thead>

<tr>

<th>Code</th>

<th>Name</th>

<th>Category</th>

<th>Stock</th>

<th>Purchase</th>

<th>Sale</th>

<th>Action</th>

</tr>

</thead>



<tbody>


{

filteredProducts.map(item=>(


<tr key={item.id}>


<td>{item.code}</td>

<td>{item.name}</td>

<td>{item.category}</td>

<td>{item.stock}</td>

<td>₹{item.purchase}</td>

<td>₹{item.sale}</td>


<td>


<button

className="edit"

onClick={()=>editProduct(item)}

>

Edit

</button>



<button

onClick={()=>deleteProduct(item.id)}

>

Delete

</button>


</td>


</tr>


))


}



</tbody>


</table>



</div>


)

}


export default Inventory;