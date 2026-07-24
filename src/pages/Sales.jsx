import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Sales.css";


function Sales(){


const {products, updateStock}=useContext(ERPContext);



const customers =

JSON.parse(localStorage.getItem("customers")) || [];




const [sales,setSales]=useState(

JSON.parse(localStorage.getItem("sales")) || []

);




const [viewSale,setViewSale]=useState(null);




const [customer,setCustomer]=useState({

name:"",

mobile:"",

address:""

});





const [item,setItem]=useState({

product:"",

qty:"",

rate:""

});





const [cart,setCart]=useState([]);




const [paid,setPaid]=useState("");






const selectedProduct = products.find(

p=>p.name===item.product

);





const averageCost = selectedProduct

?

Number(selectedProduct.averageCost || selectedProduct.purchaseRate || 0)

:

0;





const minimumPrice = selectedProduct

?

Number(selectedProduct.minimumSellingPrice || 0)

:

0;






const sellingPrice = selectedProduct

?

Number(selectedProduct.sellingPrice || 0)

:

0;







const addProduct=()=>{


if(!selectedProduct || !item.qty){

alert("Select Product & Quantity");

return;

}





if(Number(item.qty)>Number(selectedProduct.stock)){


alert("Stock Not Available");

return;


}





const rate = Number(

item.rate || sellingPrice

);






if(rate < minimumPrice){


const confirmSale = window.confirm(

`Warning!

Minimum Selling Price ₹${minimumPrice}

You are selling at ₹${rate}

Continue?`

);



if(!confirmSale){

return;

}


}





const newItem={


id:Date.now(),


product:selectedProduct.name,


qty:Number(item.qty),


cost:averageCost,


saleRate:rate,


total:

Number(item.qty)*rate


};





setCart([

...cart,

newItem

]);





setItem({

product:"",

qty:"",

rate:""

});



};

const total = cart.reduce(

(sum,item)=>

sum + item.total,

0

);





const totalCost = cart.reduce(

(sum,item)=>

sum +

(item.cost * item.qty),

0

);





const profit = total - totalCost;





const due = total - Number(paid || 0);








const saveSale=()=>{


if(!customer.name || cart.length===0){


alert("Customer & Product Required");

return;


}







const invoice = {


id:Date.now(),


invoiceNo:

"INV-"+Date.now(),



date:

new Date().toLocaleDateString(),



customer:{


name:customer.name,


mobile:customer.mobile,


address:customer.address


},



items:cart,



total,


paid:Number(paid || 0),



due,



profit




};







const data=[


...sales,

invoice


];







setSales(data);



localStorage.setItem(

"sales",

JSON.stringify(data)

);







if(updateStock){


cart.forEach(i=>{


updateStock(

i.product,

i.qty

);



});


}







setCart([]);



setCustomer({

name:"",

mobile:"",

address:""

});



setPaid("");



alert("Sale Saved Successfully");


};









const deleteSale=(id)=>{


const data=

sales.filter(

s=>s.id!==id

);



setSales(data);



localStorage.setItem(

"sales",

JSON.stringify(data)

);



};








const editSale=(sale)=>{


setCustomer(sale.customer);


setCart(sale.items);


setPaid(sale.paid);



deleteSale(sale.id);


};


const printInvoice=(sale)=>{


const company =

JSON.parse(localStorage.getItem("company")) || {

name:"SP Manufacturing",

address:"",

mobile:"",

email:"",

gst:"",

logo:""

};





const win = window.open("");





win.document.write(`

<html>

<head>

<title>Sales Invoice</title>


<style>


body{

font-family:Arial;

padding:40px;

}



.header{

text-align:center;

border-bottom:3px solid #222;

padding-bottom:15px;

}



.logo{

width:100px;

height:100px;

object-fit:contain;

}



table{

width:100%;

border-collapse:collapse;

margin-top:20px;

}



th,td{

border:1px solid #333;

padding:10px;

text-align:center;

}



.signature{

display:flex;

justify-content:space-between;

margin-top:80px;

}



.footer{

text-align:center;

margin-top:30px;

}


</style>


</head>





<body>





<div class="header">



${company.logo ?


`<img class="logo" src="${company.logo}">`

:

""

}




<h1>

${company.name}

</h1>



<h3>

Manufacturing Management System

</h3>




<p>

${company.address}

</p>



<p>

Mobile: ${company.mobile}

</p>



<p>

Email: ${company.email}

</p>



<p>

GST: ${company.gst}

</p>



</div>








<h2 align="center">

SALES INVOICE

</h2>







<p>

<b>Invoice No:</b>

${sale.invoiceNo}

</p>





<p>

<b>Date:</b>

${sale.date}

</p>








<h3>

Customer Details

</h3>



<p>

Name:

${sale.customer.name}

</p>



<p>

Mobile:

${sale.customer.mobile}

</p>



<p>

Address:

${sale.customer.address}

</p>








<table>


<tr>


<th>

Product

</th>


<th>

Qty

</th>


<th>

Rate

</th>


<th>

Total

</th>



</tr>





${sale.items.map(i=>`


<tr>


<td>

${i.product}

</td>


<td>

${i.qty}

</td>


<td>

₹${i.saleRate}

</td>


<td>

₹${i.total}

</td>


</tr>



`).join("")}



</table>






<h3>

Total : ₹${sale.total}

</h3>



<h3>

Paid : ₹${sale.paid}

</h3>



<h3>

Due : ₹${sale.due}

</h3>







<div class="signature">


<div>

_________________

<br>

Customer Signature

</div>





<div>

_________________

<br>

Authorized Signature

</div>



</div>







<div class="footer">


Thank You For Your Business


</div>







<script>

window.print();

</script>





</body>


</html>

`);




win.document.close();


};
return(


<div className="sales-container">






<div className="sales-header">


<h2>

💰 Sales Management

</h2>


<p>

Customer Sales & Invoice System

</p>


</div>








<div className="sales-card">


<h3>

👥 Customer Details

</h3>






<input

placeholder="Customer Name"

value={customer.name}

onChange={e=>setCustomer({

...customer,

name:e.target.value

})}

/>





<input

placeholder="Mobile Number"

value={customer.mobile}

onChange={e=>setCustomer({

...customer,

mobile:e.target.value

})}

/>





<input

placeholder="Address"

value={customer.address}

onChange={e=>setCustomer({

...customer,

address:e.target.value

})}

/>



</div>









<div className="sales-card">


<h3>

📦 Product Details

</h3>






<select

value={item.product}

onChange={e=>setItem({

...item,

product:e.target.value

})}

>



<option value="">

Select Product

</option>




{

products.map(p=>(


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

placeholder="Quantity"

value={item.qty}

onChange={e=>setItem({

...item,

qty:e.target.value

})}

/>







<input

type="number"

placeholder="Selling Rate"

value={item.rate}

onChange={e=>setItem({

...item,

rate:e.target.value

})}

/>






<button

onClick={addProduct}

>

➕ Add Product

</button>




</div>









<table>


<thead>


<tr>


<th>

Product

</th>


<th>

Qty

</th>


<th>

Rate

</th>


<th>

Total

</th>



</tr>


</thead>







<tbody>


{

cart.map(i=>(


<tr key={i.id}>


<td>

{i.product}

</td>



<td>

{i.qty}

</td>



<td>

₹{i.saleRate}

</td>




<td>

₹{i.total}

</td>



</tr>


))


}



</tbody>


</table>









<div className="total-box">


<h3>

Total : ₹{total}

</h3>



<input

type="number"

placeholder="Paid Amount"

value={paid}

onChange={e=>setPaid(e.target.value)}

/>




<h3>

Due : ₹{due}

</h3>





<button

className="save-sale"

onClick={saveSale}

>

💾 Save Sale

</button>



</div>









<h2>

📋 Sales History

</h2>







<table>


<thead>


<tr>


<th>

Invoice

</th>


<th>

Customer

</th>


<th>

Total

</th>


<th>

Paid

</th>


<th>

Due

</th>


<th>

Action

</th>


</tr>


</thead>







<tbody>


{

sales.map(s=>(


<tr key={s.id}>


<td>

{s.invoiceNo}

</td>




<td>

{s.customer.name}

</td>




<td>

₹{s.total}

</td>




<td>

₹{s.paid}

</td>




<td>

₹{s.due}

</td>





<td>


<button

onClick={()=>printInvoice(s)}

>

🖨 Print

</button>



<button

onClick={()=>editSale(s)}

>

✏ Edit

</button>



<button

onClick={()=>deleteSale(s.id)}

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


export default Sales;