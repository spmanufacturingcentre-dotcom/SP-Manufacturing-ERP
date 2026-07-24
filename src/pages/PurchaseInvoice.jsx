import "./Purchase.css";


function PurchaseInvoice({purchase}){


if(!purchase){

return null;

}



return(

<div className="invoice-box">


<div className="invoice-header">


<h1>SP Manufacturing ERP</h1>

<p>Manufacturing Management System</p>

<p>
Email: spmanufacturing@gmail.com
</p>

<p>
Phone: 9876543210
</p>


</div>




<hr />



<div className="invoice-info">


<div>

<h3>Supplier</h3>

<p>{purchase.supplier}</p>

</div>


<div>

<h3>Invoice</h3>

<p>
No: {purchase.invoiceNo}
</p>

<p>
Date: {purchase.date}
</p>

</div>


</div>





<table className="invoice-table">


<thead>

<tr>

<th>SL</th>

<th>Product</th>

<th>Qty</th>

<th>Rate</th>

<th>Total</th>


</tr>


</thead>



<tbody>


{

purchase.items.map((item,index)=>(


<tr key={item.id}>


<td>

{index+1}

</td>


<td>

{item.name}

</td>


<td>

{item.qty}

</td>


<td>

₹{item.rate}

</td>


<td>

₹{item.total}

</td>


</tr>



))


}


</tbody>


</table>






<div className="invoice-summary">


<h3>

Total : ₹{purchase.total}

</h3>


<h3>

Paid : ₹{purchase.paid}

</h3>


<h3>

Due : ₹{purchase.due}

</h3>


</div>






<div className="signature-area">


<div>

Supplier Signature

</div>



<div>

Authorized Signature

</div>



</div>







<button

className="print-btn"

onClick={()=>window.print()}

>

🖨 Print Invoice

</button>





</div>


);


}


export default PurchaseInvoice;
import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";
import PurchaseInvoice from "./PurchaseInvoice";
import "./Purchase.css";


function Purchase(){

const { products, suppliers, updateStock } = useContext(ERPContext);



const [cart,setCart] = useState([]);

const [paid,setPaid] = useState("");

const [selectedInvoice,setSelectedInvoice] = useState(null);



const [form,setForm] = useState({

supplier:"",
product:"",
qty:"",
rate:""

});




const [purchases,setPurchases] = useState(()=>{

const saved = localStorage.getItem("purchases");

return saved ? JSON.parse(saved) : [];

});





const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};







const addItem=()=>{


if(!form.product || !form.qty || !form.rate){

alert("Select Product, Qty and Rate");

return;

}



const product = products.find(

p=>p.name===form.product

);



if(!product){

alert("Product not found");

return;

}



const item={


id:Date.now(),

name:product.name,

code:product.code,

qty:Number(form.qty),

rate:Number(form.rate),

total:Number(form.qty)*Number(form.rate)


};



setCart([

...cart,

item

]);




setForm({

...form,

product:"",

qty:"",

rate:""

});



};






const removeItem=(id)=>{


setCart(

cart.filter(item=>item.id!==id)

);


};







const total = cart.reduce(

(sum,item)=>sum+item.total,

0

);



const due = total - Number(paid || 0);








const savePurchase=()=>{


if(cart.length===0){

alert("Cart Empty");

return;

}



const purchase={


invoiceNo:

"PUR-"+Date.now(),


date:

new Date().toLocaleDateString(),



supplier:

form.supplier,



items:

cart,



total,



paid:Number(paid || 0),



due



};







cart.forEach(item=>{


updateStock(

item.name,

item.qty,

"purchase",

item.rate

);


});





const data=[

...purchases,

purchase

];




setPurchases(data);



localStorage.setItem(

"purchases",

JSON.stringify(data)

);





alert("Purchase Saved");



setSelectedInvoice(purchase);



setCart([]);

setPaid("");



};









return(


<div className="purchase-page">



<h2>
🛒 Purchase Management
</h2>





<div className="purchase-card">



<label>
Supplier
</label>


<select

name="supplier"

value={form.supplier}

onChange={handleChange}

>


<option value="">

Select Supplier

</option>



{

suppliers?.map((s)=>(


<option

key={s.id}

value={s.name}

>

{s.name}

</option>


))


}



</select>







<label>
Product
</label>


<select

name="product"

value={form.product}

onChange={handleChange}

>


<option value="">

Select Product

</option>




{

products?.map((p)=>(


<option

key={p.id}

value={p.name}

>

{p.name}

</option>


))


}


</select>






<input

type="number"

name="qty"

placeholder="Quantity"

value={form.qty}

onChange={handleChange}

/>





<input

type="number"

name="rate"

placeholder="Purchase Rate"

value={form.rate}

onChange={handleChange}

/>





<button

onClick={addItem}

>

➕ Add Item

</button>



</div>







<table>


<thead>

<tr>

<th>Product</th>

<th>Qty</th>

<th>Rate</th>

<th>Total</th>

<th>Action</th>

</tr>


</thead>



<tbody>



{

cart.map(item=>(


<tr key={item.id}>


<td>{item.name}</td>

<td>{item.qty}</td>

<td>₹{item.rate}</td>

<td>₹{item.total}</td>


<td>


<button

onClick={()=>removeItem(item.id)}

>

Delete

</button>


</td>


</tr>



))


}



</tbody>


</table>







<h3>

Total : ₹{total}

</h3>




<input

type="number"

placeholder="Paid Amount"

value={paid}

onChange={(e)=>setPaid(e.target.value)}

/>





<h3>

Due : ₹{due}

</h3>






<button

onClick={savePurchase}

>

💾 Save Purchase

</button>






<hr />






<h2>

Purchase History

</h2>





<table>


<thead>

<tr>

<th>Invoice</th>

<th>Supplier</th>

<th>Total</th>

<th>Action</th>

</tr>


</thead>




<tbody>


{

purchases.map((p)=>(


<tr key={p.invoiceNo}>


<td>

{p.invoiceNo}

</td>


<td>

{p.supplier}

</td>


<td>

₹{p.total}

</td>



<td>


<button

onClick={()=>setSelectedInvoice(p)}

>

View Invoice

</button>


</td>



</tr>



))


}



</tbody>


</table>







{

selectedInvoice &&

<PurchaseInvoice

purchase={selectedInvoice}

/>

}




</div>



);


}



export default Purchase;