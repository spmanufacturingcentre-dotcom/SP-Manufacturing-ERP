import { useState, useContext } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Purchase.css";


function Purchase(){


const { products, addProduct, updateStock } = useContext(ERPContext);



const [purchases,setPurchases]=useState(

JSON.parse(localStorage.getItem("purchases")) || []

);



const [editId,setEditId]=useState(null);



const [form,setForm]=useState({

invoice:"",
supplier:"",
product:"",
quantity:"",
rate:"",
paid:""

});




const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};






const selectProduct=(name)=>{


setForm({

...form,

product:name

});


};







const savePurchase=()=>{


if(!form.product){

alert("Select Product");

return;

}



const total=

Number(form.quantity) *

Number(form.rate);



const purchase={


id:editId || Date.now(),

...form,

quantity:Number(form.quantity),

rate:Number(form.rate),

paid:Number(form.paid),

total:total,

due:total-Number(form.paid)

};




let updated;



if(editId){


updated=purchases.map(item=>

item.id===editId ?

purchase :

item

);



}

else{


updated=[

...purchases,

purchase

];




// STOCK UPDATE


const existingProduct=products.find(

item=>

item.name.toLowerCase() ===

form.product.toLowerCase()

);



if(existingProduct){


updateStock(

existingProduct.name,

Number(form.quantity),

"purchase"

);


}

else{


addProduct({

id:Date.now(),

name:form.product,

code:"RM-"+Date.now(),

category:"Raw Material",

stock:Number(form.quantity),

purchase:Number(form.rate),

selling:0


});


}



}





setPurchases(updated);



localStorage.setItem(

"purchases",

JSON.stringify(updated)

);



setForm({

invoice:"",
supplier:"",
product:"",
quantity:"",
rate:"",
paid:""

});


setEditId(null);



};







const editPurchase=(item)=>{


setForm({

invoice:item.invoice,

supplier:item.supplier,

product:item.product,

quantity:item.quantity,

rate:item.rate,

paid:item.paid

});


setEditId(item.id);


};






const deletePurchase=(id)=>{


const updated=purchases.filter(

item=>item.id!==id

);



setPurchases(updated);



localStorage.setItem(

"purchases",

JSON.stringify(updated)

);


};







return(


<div className="purchase">


<h1>
🛒 Purchase Management
</h1>




<div className="purchaseForm">


<input

name="invoice"

placeholder="Invoice No"

value={form.invoice}

onChange={handleChange}

/>



<input

name="supplier"

placeholder="Supplier Name"

value={form.supplier}

onChange={handleChange}

/>





<div className="productSearch">


<input

name="product"

placeholder="Search Product"

value={form.product}

onChange={handleChange}

/>




{

form.product &&

products

.filter(item=>

item.name

.toLowerCase()

.includes(

form.product.toLowerCase()

)

)

.map(item=>(


<div

key={item.id}

className="option"

onClick={()=>selectProduct(item.name)}

>

{item.name}

</div>


))


}



</div>







<input

name="quantity"

placeholder="Quantity"

value={form.quantity}

onChange={handleChange}

/>




<input

name="rate"

placeholder="Rate"

value={form.rate}

onChange={handleChange}

/>




<input

name="paid"

placeholder="Paid Amount"

value={form.paid}

onChange={handleChange}

/>





<button onClick={savePurchase}>

{

editId ?

"Update Purchase"

:

"+ Add Purchase"

}

</button>



</div>








<div className="tableBox">


<table>


<thead>

<tr>

<th>Invoice</th>

<th>Supplier</th>

<th>Product</th>

<th>Qty</th>

<th>Total</th>

<th>Paid</th>

<th>Due</th>

<th>Action</th>

</tr>


</thead>



<tbody>


{

purchases.map(item=>(


<tr key={item.id}>


<td>{item.invoice}</td>

<td>{item.supplier}</td>

<td>{item.product}</td>

<td>{item.quantity}</td>

<td>₹{item.total}</td>

<td>₹{item.paid}</td>

<td>₹{item.due}</td>



<td>


<button

onClick={()=>editPurchase(item)}

>

✏ Edit

</button>



<button

onClick={()=>deletePurchase(item.id)}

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



export default Purchase;