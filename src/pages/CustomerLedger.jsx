import { useState } from "react";
import "./CustomerLedger.css";


function CustomerLedger(){


const customers =
JSON.parse(localStorage.getItem("customers")) || [];


const sales =
JSON.parse(localStorage.getItem("sales")) || [];



const [selectedCustomer,setSelectedCustomer]=useState("");



const customer =
customers.find(
c=>c.name===selectedCustomer
);



const customerSales =
sales.filter(
s=>s.customer?.name===selectedCustomer
);




// =============================
// CALCULATION
// =============================


const totalPurchase =

customerSales.reduce(

(sum,item)=>

sum + Number(item.total || 0),

0

);




const totalPaid =

customerSales.reduce(

(sum,item)=>

sum + Number(item.paid || 0),

0

);




const totalDue =

totalPurchase-totalPaid;



const openingDue =
customer?.openingDue || 0;





// =============================
// PRINT
// =============================


const printLedger=()=>{


window.print();


};




// =============================
// EXPORT
// =============================


const exportCSV=()=>{


let csv=

"Date,Invoice,Amount,Paid,Due\n";



customerSales.forEach(item=>{


csv +=

`${item.date},${item.invoiceNo},${item.total},${item.paid},${item.due}\n`;



});




const blob=

new Blob(

[csv],

{
type:"text/csv"
}

);



const url=

URL.createObjectURL(blob);



const a=document.createElement("a");


a.href=url;


a.download="Customer_Ledger.csv";


a.click();


};





return(


<div className="ledger-page">


<div className="ledger-header">


<h1>
SP Manufacturing ERP
</h1>


<h2>
Customer Ledger
</h2>


</div>





<div className="customer-select">


<select

value={selectedCustomer}

onChange={
e=>setSelectedCustomer(e.target.value)
}

>


<option value="">

Select Customer

</option>


{

customers.map((c,i)=>(


<option key={i}>

{c.name}

</option>


))


}


</select>


</div>





{
customer &&


<div className="customer-info">


<h3>
Customer Details
</h3>


<p>
Name : {customer.name}
</p>


<p>
Mobile : {customer.mobile}
</p>


<p>
Address : {customer.address}
</p>



</div>

}




// NEXT PART CONTINUE...
// ==============================
// PART 2/2
// TABLE + SUMMARY + CLOSE
// ==============================




<div className="ledger-table">


<table>


<thead>


<tr>

<th>
Date
</th>


<th>
Invoice No
</th>


<th>
Amount
</th>


<th>
Paid
</th>


<th>
Due
</th>


</tr>


</thead>



<tbody>



{

customerSales.map((item,index)=>(


<tr key={index}>


<td>

{item.date}

</td>


<td>

{item.invoiceNo}

</td>



<td>

₹{item.total || 0}

</td>



<td>

₹{item.paid || 0}

</td>



<td>

₹{item.due || 0}

</td>



</tr>


))


}



</tbody>



</table>



</div>







<div className="ledger-summary">



<div>

Opening Due

<br/>

<b>
₹{openingDue}
</b>


</div>




<div>

Total Purchase

<br/>

<b>
₹{totalPurchase}
</b>


</div>




<div>

Total Paid

<br/>

<b>
₹{totalPaid}
</b>


</div>




<div>

Current Due

<br/>

<b>
₹{totalDue + Number(openingDue)}
</b>


</div>




</div>







<div className="ledger-buttons">


<button

onClick={printLedger}

>

🖨 Print Ledger

</button>




<button

onClick={exportCSV}

>

⬇ Export CSV

</button>



</div>






<div className="signature">


<br/><br/>


Authorized Signature


</div>





</div>


);


}



export default CustomerLedger;