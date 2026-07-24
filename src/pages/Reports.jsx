import { useState } from "react";
import "./Reports.css";


function Reports(){


// ==============================
// STATES
// ==============================


const [reportType,setReportType]=useState("Sales");


const [search,setSearch]=useState("");


const [fromDate,setFromDate]=useState("");

const [toDate,setToDate]=useState("");


const [selected,setSelected]=useState([]);





// ==============================
// LOAD DATA
// ==============================


const sales =
JSON.parse(localStorage.getItem("sales")) || [];



const purchases =
JSON.parse(localStorage.getItem("purchases")) || [];



const customers =
JSON.parse(localStorage.getItem("customers")) || [];



const suppliers =
JSON.parse(localStorage.getItem("suppliers")) || [];



const products =
JSON.parse(localStorage.getItem("products")) || [];



const employees =
JSON.parse(localStorage.getItem("employees")) || [];



const attendance =
JSON.parse(localStorage.getItem("attendance")) || [];






// ==============================
// REPORT DATA
// ==============================


let reportData=[];



if(reportType==="Sales")
reportData=sales;


if(reportType==="Purchase")
reportData=purchases;


if(reportType==="Customer")
reportData=customers;


if(reportType==="Supplier")
reportData=suppliers;


if(reportType==="Inventory")
reportData=products;


if(reportType==="Employee")
reportData=employees;


if(reportType==="Attendance")
reportData=attendance;






// ==============================
// SEARCH
// ==============================


reportData =
reportData.filter(item=>


JSON.stringify(item)

.toLowerCase()

.includes(

search.toLowerCase()

)


);







// ==============================
// DATE FILTER
// ==============================


reportData =

reportData.filter(item=>{


if(!item.date)

return true;



let d =
new Date(item.date);



if(fromDate && d < new Date(fromDate))

return false;



if(toDate && d > new Date(toDate))

return false;



return true;


});








// ==============================
// SELECT
// ==============================


const toggleSelect=(index)=>{


if(selected.includes(index)){


setSelected(

selected.filter(
i=>i!==index
)

);


}

else{


setSelected([

...selected,

index

]);


}


};





const selectAll=()=>{


if(selected.length===reportData.length)

{

setSelected([]);

}

else{


setSelected(

reportData.map(
(_,i)=>i
)

);


}


};







// ==============================
// CALCULATION
// ==============================


const number=(v)=>Number(v)||0;





const totalQty =

reportData.reduce(

(sum,item)=>

sum+

number(

item.qty ||

item.quantity ||

item.stock

),

0

);





const totalAmount =

reportData.reduce(

(sum,item)=>

sum+

number(

item.total ||

item.amount ||

item.totalAmount

),

0

);





const totalPaid =

reportData.reduce(

(sum,item)=>

sum+

number(item.paid),

0

);





const totalDue =

reportData.reduce(

(sum,item)=>

sum+

number(item.due),

0

);





const totalProfit =

reportData.reduce(

(sum,item)=>

sum+

number(item.profit),

0

);




// PART 2 CONTINUE...
// ==============================
// PART 2/3
// PRINT + EXPORT + RETURN
// ==============================



const printReport=()=>{


let printData =


selected.length>0

?

reportData.filter(

(_,i)=>

selected.includes(i)

)

:

reportData;




let win=

window.open("");



win.document.write(`


<html>

<head>

<title>
SP Manufacturing ERP Report
</title>


<style>


body{

font-family:Arial;

padding:20px;

}



h2,h3{

text-align:center;

}



table{

width:100%;

border-collapse:collapse;

}



th,td{

border:1px solid #333;

padding:8px;

text-align:center;

}



th{

background:#222;

color:white;

}



</style>


</head>



<body>


<h2>
SP Manufacturing ERP
</h2>


<h3>
${reportType} Report
</h3>



<table>


<tr>


${

Object.keys(printData[0] || {})

.map(k=>

`<th>${k}</th>`

)

.join("")

}


</tr>





${


printData.map(row=>`


<tr>


${

Object.values(row)

.map(value=>


`

<td>

${

typeof value==="object"

?

JSON.stringify(value)

:

value

}

</td>


`


)

.join("")


}


</tr>


`

).join("")

}



</table>



</body>

</html>


`);



win.print();


};







// ==============================
// EXPORT CSV
// ==============================



const exportCSV=()=>{


let exportData=


selected.length>0

?

reportData.filter(

(_,i)=>

selected.includes(i)

)

:

reportData;




if(exportData.length===0)

return;




let csv=

Object.keys(exportData[0])

.join(",")

+

"\n";





exportData.forEach(row=>{


csv +=


Object.values(row)

.map(value=>

`"${

typeof value==="object"

?

JSON.stringify(value)

:

value

}"`

)

.join(",")

+

"\n";


});





let blob=

new Blob(

[csv],

{

type:"text/csv"

}

);




let url=

URL.createObjectURL(blob);



let a=

document.createElement("a");


a.href=url;


a.download=

`${reportType}_Report.csv`;



a.click();


};








return(



<div className="reports-page">



<h1>

📊 SP Manufacturing ERP Reports

</h1>



<p>

Manufacturing Management System

</p>







<div className="report-menu">



<button onClick={()=>setReportType("Sales")}>

💰 Sales

</button>



<button onClick={()=>setReportType("Purchase")}>

🛒 Purchase

</button>




<button onClick={()=>setReportType("Customer")}>

👥 Customer

</button>



<button onClick={()=>setReportType("Supplier")}>

🚚 Supplier

</button>



<button onClick={()=>setReportType("Inventory")}>

📦 Inventory

</button>




<button onClick={()=>setReportType("Employee")}>

👨‍💼 Employee

</button>



<button onClick={()=>setReportType("Attendance")}>

📅 Attendance

</button>



</div>








<div className="report-filter">


<input


placeholder="Search..."


value={search}


onChange={e=>setSearch(e.target.value)}


/>





<input


type="date"


value={fromDate}


onChange={e=>setFromDate(e.target.value)}


/>





<input


type="date"


value={toDate}


onChange={e=>setToDate(e.target.value)}


/>



</div>






<div className="report-cards">



<div>

<h3>Total Records</h3>

<b>

{reportData.length}

</b>

</div>





<div>

<h3>Total Qty</h3>

<b>

{totalQty}

</b>

</div>





<div>

<h3>Total Amount</h3>

<b>

₹{totalAmount}

</b>

</div>





<div>

<h3>Paid</h3>

<b>

₹{totalPaid}

</b>

</div>





<div>

<h3>Due</h3>

<b>

₹{totalDue}

</b>

</div>





<div>

<h3>Profit</h3>

<b>

₹{totalProfit}

</b>

</div>



</div>





// PART 3 CONTINUE...
// ==============================
// PART 3/3
// TABLE + BUTTON + CLOSE
// ==============================


<div className="report-table">


<table>


<thead>


<tr>


<th>

<input

type="checkbox"

checked={
selected.length===reportData.length &&
reportData.length>0
}

onChange={selectAll}

/>

</th>



{

reportType==="Sales" &&

<>

<th>Invoice No</th>
<th>Date</th>
<th>Customer</th>
<th>Mobile</th>
<th>Items</th>
<th>Total</th>
<th>Paid</th>
<th>Due</th>
<th>Profit</th>

</>

}




{

reportType==="Purchase" &&

<>

<th>Invoice No</th>
<th>Date</th>
<th>Supplier</th>
<th>Items</th>
<th>Total</th>
<th>Paid</th>
<th>Due</th>

</>

}





{

reportType==="Inventory" &&

<>

<th>Code</th>
<th>Name</th>
<th>Category</th>
<th>Stock</th>
<th>Purchase Price</th>
<th>Selling Price</th>
<th>Stock Value</th>
<th>Status</th>

</>

}




{

reportType==="Customer" &&

<>

<th>Name</th>
<th>Mobile</th>
<th>Address</th>
<th>Opening Due</th>
<th>Total Purchase</th>
<th>Paid</th>
<th>Due</th>

</>

}




{

reportType==="Supplier" &&

<>

<th>Name</th>
<th>Mobile</th>
<th>Address</th>
<th>Total Purchase</th>
<th>Paid</th>
<th>Due</th>

</>

}





{

reportType==="Employee" &&

<>

<th>Name</th>
<th>Mobile</th>
<th>Department</th>
<th>Salary</th>

</>

}





{

reportType==="Attendance" &&

<>

<th>Employee</th>
<th>Date</th>
<th>Status</th>
<th>Overtime</th>

</>

}



</tr>

</thead>






<tbody>



{


reportData.map((item,index)=>(


<tr key={index}>


<td>

<input

type="checkbox"

checked={
selected.includes(index)
}

onChange={
()=>toggleSelect(index)
}

/>

</td>







{/* SALES */}


{

reportType==="Sales" &&

<>


<td>
{item.invoiceNo}
</td>


<td>
{item.date}
</td>


<td>
{item.customer?.name}
</td>



<td>
{item.customer?.mobile}
</td>



<td>


{

item.items?.map((p,i)=>(


<div key={i}>

{p.product} × {p.qty}

</div>


))


}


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


<td>
₹{item.profit || 0}
</td>


</>


}








{/* PURCHASE */}



{

reportType==="Purchase" &&

<>


<td>
{item.invoiceNo}
</td>


<td>
{item.date}
</td>



<td>

{
item.supplier?.name ||

item.supplier

}

</td>



<td>


{

item.items?.map((p,i)=>(


<div key={i}>

{p.product} × {p.qty}

</div>


))


}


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



</>


}








{/* INVENTORY */}



{

reportType==="Inventory" &&

<>


<td>
{item.code}
</td>


<td>
{item.name}
</td>


<td>
{item.category}
</td>


<td>
{item.stock}
</td>


<td>
₹{item.purchasePrice}
</td>


<td>
₹{item.sellingPrice}
</td>



<td>

₹{

(item.stock || 0)

*

(item.purchasePrice || 0)

}

</td>



<td>

{
item.stock>0

?

"Available"

:

"Out Stock"

}

</td>


</>


}









{/* CUSTOMER */}



{

reportType==="Customer" &&

<>


<td>
{item.name}
</td>


<td>
{item.mobile}
</td>


<td>
{item.address}
</td>


<td>
₹{item.openingDue || 0}
</td>


<td>
₹{item.totalPurchase || 0}
</td>


<td>
₹{item.paid || 0}
</td>


<td>
₹{item.due || 0}
</td>


</>


}








{/* SUPPLIER */}



{

reportType==="Supplier" &&

<>


<td>
{item.name}
</td>


<td>
{item.mobile}
</td>


<td>
{item.address}
</td>


<td>
₹{item.totalPurchase || 0}
</td>


<td>
₹{item.paid || 0}
</td>


<td>
₹{item.due || 0}
</td>


</>


}









{/* EMPLOYEE */}



{

reportType==="Employee" &&

<>


<td>
{item.name}
</td>


<td>
{item.mobile}
</td>


<td>
{item.department}
</td>


<td>
₹{item.salary}
</td>


</>


}








{/* ATTENDANCE */}



{

reportType==="Attendance" &&

<>


<td>
{item.employee || item.name}
</td>


<td>
{item.date}
</td>


<td>
{item.status}
</td>


<td>
{item.overtime || 0}
</td>


</>


}



</tr>


))


}



</tbody>


</table>


</div>






<div className="report-buttons">


<button onClick={printReport}>

🖨 Print

</button>



<button onClick={exportCSV}>

⬇ Export CSV

</button>



</div>





</div>


);


}


export default Reports;