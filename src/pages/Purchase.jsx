import { useContext, useState } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Purchase.css";


function Purchase(){


const {
products,
updateStock,
purchases,
setPurchases,
addPurchase,
suppliers
}=useContext(ERPContext);



const empty={

supplier:"",
product:"",
qty:"",
rate:"",
paid:""

};


const [purchase,setPurchase]=useState(empty);

const [editId,setEditId]=useState(null);





const handleChange=(e)=>{

setPurchase({

...purchase,

[e.target.name]:e.target.value

});

};





const total =

Number(purchase.qty || 0) *

Number(purchase.rate || 0);



const due =

total -

Number(purchase.paid || 0);







const savePurchase=()=>{


if(!purchase.product){

alert("Select Product");

return;

}




const productData = products.find(

p=>p.id===Number(purchase.product)

);




if(!productData){

alert("Product not found");

return;

}





const data={

id: editId || Date.now(),

invoice:

editId

?

purchases.find(x=>x.id===editId)?.invoice

:

"PUR-"+Date.now(),


supplier:purchase.supplier,


product:productData.name,


productId:productData.id,


qty:Number(purchase.qty),


rate:Number(purchase.rate),


total,


paid:Number(purchase.paid),


due,


date:new Date().toLocaleDateString()

};





if(editId){



setPurchases(

purchases.map(item=>

item.id===editId

?

data

:

item

)

);



setEditId(null);



}

else{


addPurchase(data);



updateStock(

productData.id,

Number(purchase.qty)

);


}





setPurchase(empty);



};






const editPurchase=(item)=>{


setPurchase({

supplier:item.supplier,

product:item.productId,

qty:item.qty,

rate:item.rate,

paid:item.paid

});



setEditId(item.id);


};







const deletePurchase=(id)=>{


setPurchases(

purchases.filter(

item=>item.id!==id

)

);


};






return(


<div className="purchase">



<h1>
🛒 Purchase Management
</h1>




<div className="purchase-form">



<select

name="supplier"

value={purchase.supplier}

onChange={handleChange}

>


<option>
Select Supplier
</option>


{

suppliers.map(item=>(

<option

key={item.id}

>

{item.name}

</option>

))

}


</select>







<select

name="product"

value={purchase.product}

onChange={handleChange}

>


<option>
Select Product
</option>


{

products.map(item=>(

<option

key={item.id}

value={item.id}

>

{item.name}

</option>

))

}


</select>





<input

name="qty"

placeholder="Quantity"

value={purchase.qty}

onChange={handleChange}

/>



<input

name="rate"

placeholder="Rate"

value={purchase.rate}

onChange={handleChange}

/>




<input

name="paid"

placeholder="Paid"

value={purchase.paid}

onChange={handleChange}

/>





<div className="total-box">

Total : ₹{total}

<br/>

Due : ₹{due}

</div>





<button onClick={savePurchase}>

{

editId

?

"Update Purchase"

:

"Save Purchase"

}

</button>



</div>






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

<td>{item.qty}</td>

<td>₹{item.total}</td>

<td>₹{item.paid}</td>

<td>₹{item.due}</td>


<td>


<button

className="edit"

onClick={()=>editPurchase(item)}

>

Edit

</button>




<button

onClick={()=>deletePurchase(item.id)}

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


export default Purchase;