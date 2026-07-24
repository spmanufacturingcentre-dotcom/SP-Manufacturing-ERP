import { useState } from "react";
import "./Employees.css";


function Employees(){


const [employees,setEmployees]=useState(

JSON.parse(localStorage.getItem("employees")) || []

);





const [form,setForm]=useState({


name:"",

mobile:"",

designation:"",

salary:"",

paidSalary:""


});





const [editId,setEditId]=useState(null);







const saveEmployee=()=>{


if(!form.name || !form.salary){


alert("Name & Salary Required");

return;


}




const employee={


id:

editId || Date.now(),


name:form.name,


mobile:form.mobile,


designation:form.designation,


salary:Number(form.salary),


paidSalary:Number(form.paidSalary || 0),


due:

Number(form.salary)-Number(form.paidSalary || 0)


};





let data;




if(editId){


data=employees.map(e=>

e.id===editId

?

employee

:

e

);



setEditId(null);


}

else{


data=[

...employees,

employee

];


}





setEmployees(data);



localStorage.setItem(

"employees",

JSON.stringify(data)

);






setForm({


name:"",

mobile:"",

designation:"",

salary:"",

paidSalary:""


});


};
const editEmployee=(e)=>{


setEditId(e.id);



setForm({


name:e.name,


mobile:e.mobile,


designation:e.designation,


salary:e.salary,


paidSalary:e.paidSalary


});


};







const deleteEmployee=(id)=>{


if(!window.confirm("Delete Employee?"))

return;




const data=

employees.filter(

e=>e.id!==id

);



setEmployees(data);



localStorage.setItem(

"employees",

JSON.stringify(data)

);


};








const updateSalary=(id)=>{


const amount=

prompt("Enter Paid Salary Amount");



if(!amount)

return;





const data=employees.map(e=>{


if(e.id===id){


const paid=

Number(e.paidSalary)+Number(amount);



return{


...e,


paidSalary:paid,


due:

Number(e.salary)-paid


};


}



return e;


});






setEmployees(data);



localStorage.setItem(

"employees",

JSON.stringify(data)

);



};








return(


<div className="employees-container">





<div className="employees-header">


<h2>

👨‍💼 Employee Management

</h2>


<p>

Staff Information & Salary Management System

</p>


</div>








<div className="employee-card">


<h3>

➕ Add Employee

</h3>







<input

placeholder="Employee Name"

value={form.name}

onChange={e=>setForm({

...form,

name:e.target.value

})}

/>








<input

placeholder="Mobile Number"

value={form.mobile}

onChange={e=>setForm({

...form,

mobile:e.target.value

})}

/>








<input

placeholder="Designation"

value={form.designation}

onChange={e=>setForm({

...form,

designation:e.target.value

})}

/>







<input

type="number"

placeholder="Monthly Salary"

value={form.salary}

onChange={e=>setForm({

...form,

salary:e.target.value

})}

/>







<input

type="number"

placeholder="Paid Salary"

value={form.paidSalary}

onChange={e=>setForm({

...form,

paidSalary:e.target.value

})}

/>






<button

className="save-employee"

onClick={saveEmployee}

>

💾 Save Employee

</button>




</div>
<h2>

📋 Employee List

</h2>







<table>


<thead>


<tr>


<th>Name</th>

<th>Mobile</th>

<th>Designation</th>

<th>Salary</th>

<th>Paid</th>

<th>Due</th>

<th>Action</th>


</tr>


</thead>







<tbody>


{

employees.map(e=>(


<tr key={e.id}>


<td>

{e.name}

</td>




<td>

{e.mobile}

</td>




<td>

{e.designation}

</td>




<td>

₹{e.salary}

</td>




<td>

₹{e.paidSalary}

</td>




<td>

₹{e.due}

</td>





<td>


<button

className="salary-btn"

onClick={()=>updateSalary(e.id)}

>

💰 Pay Salary

</button>






<button

className="edit-btn"

onClick={()=>editEmployee(e)}

>

✏ Edit

</button>







<button

className="delete-btn"

onClick={()=>deleteEmployee(e.id)}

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



export default Employees;