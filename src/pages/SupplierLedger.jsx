import { useState } from "react";
import "./SupplierLedger.css";


function SupplierLedger(){


const suppliers =

JSON.parse(
localStorage.getItem("suppliers")
) || [];



const purchases =

JSON.parse(
localStorage.getItem("purchases")
) || [];





const [selectedSupplier,setSelectedSupplier]=useState("");




const supplier =

suppliers.find(

s=>s.name===selectedSupplier

);





const supplierPurchase =

purchases.filter(

p=>

(

p.supplier?.name ||

p.supplier

)

=== selectedSupplier

);






// ==============================
// CALCULATION
// ==============================



const totalPurchase =

supplierPurchase.reduce(

(sum,item)=>

sum + Number(item.total || 0),

0

);





const totalPaid =

supplierPurchase.reduce(

(sum,item)=>

sum + Number(item.paid || 0),

0

);





const totalDue =

totalPurchase-totalPaid;





// ==============================
// PRINT
// ==============================



const printLedger=()=>{


window.print();


};





// ==============================
// EXPORT CSV
// ==============================



const exportCSV=()=>{


let csv=

"Date,Invoice,Amount,Paid,Due\n";




supplierPurchase.forEach(item=>{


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


a.download="Supplier_Ledger.csv";


a.click();


};






return(


<div className="ledger-page">



<div className="ledger-header">


<h1>

SP Manufacturing ERP

</h1>


<h2>

Supplier Ledger

</h2>



</div>






<div className="supplier-select">



<select


value={selectedSupplier}


onChange={

e=>setSelectedSupplier(e.target.value)

}


>


<option value="">


Select Supplier


</option>




{


suppliers.map((s,i)=>(


<option key={i}>


{s.name}


</option>


))


}



</select>


</div>






{

supplier &&



<div className="supplier-info">


<h3>
Supplier Details
</h3>



<p>

Name : {supplier.name}

</p>



<p>

Mobile : {supplier.mobile}

</p>



<p>

Address : {supplier.address}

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
Purchase Amount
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


supplierPurchase.map((item,index)=>(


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


Outstanding Due

<br/>


<b>

₹{totalDue}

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



export default SupplierLedger;