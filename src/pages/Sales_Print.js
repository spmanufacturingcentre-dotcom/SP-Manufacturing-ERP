export function printInvoice(sale){


const win = window.open("");



win.document.write(`

<html>

<head>

<title>SP Invoice</title>


<style>


body{

font-family:Arial;

padding:40px;

}



.header{

text-align:center;

border-bottom:2px solid #000;

padding-bottom:15px;

}



.header h1{

font-size:30px;

margin:0;

}



.info{

display:flex;

justify-content:space-between;

margin-top:25px;

}



.box{

border:1px solid #333;

padding:15px;

width:45%;

}



table{

width:100%;

border-collapse:collapse;

margin-top:25px;

}



th,td{

border:1px solid #333;

padding:10px;

text-align:center;

}



th{

background:#eee;

}



.amount{

text-align:right;

margin-top:20px;

}



.signature{

display:flex;

justify-content:space-between;

margin-top:100px;

}



.sign{

text-align:center;

}



.footer{

text-align:center;

margin-top:50px;

border-top:1px solid #999;

padding-top:10px;

}



</style>


</head>



<body>



<div class="header">


<h1>

SP Manufacturing ERP

</h1>


<p>

Manufacturing & Supply Management System

</p>


<p>

Address: Your Company Address

</p>


<p>

Mobile: 9876543210 | Email: spmanufacturing@gmail.com

</p>


<p>

GST No: XXXXXXXX

</p>


</div>





<h2 align="center">

SALES INVOICE

</h2>





<div class="info">


<div class="box">

<h3>

Customer Details

</h3>


Name:

${sale.customer.name}

<br><br>


Mobile:

${sale.customer.mobile}

<br><br>


Address:

${sale.customer.address}


</div>





<div class="box">


<h3>

Invoice Details

</h3>


Invoice No:

${sale.invoiceNo}

<br><br>


Date:

${sale.date}


</div>



</div>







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







<div class="amount">


<h3>

Total : ₹${sale.total}

</h3>


<h3>

Paid : ₹${sale.paid}

</h3>


<h3>

Due : ₹${sale.due}

</h3>


</div>







<div class="signature">


<div class="sign">


____________________


<br>


Customer Signature


</div>




<div class="sign">


____________________


<br>


Authorized Signature


</div>



</div>







<div class="footer">


Thank You For Your Business


<br>

SP Manufacturing ERP


</div>





<script>

window.print();

</script>



</body>


</html>


`);



win.document.close();


}