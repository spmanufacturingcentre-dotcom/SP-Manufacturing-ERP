import { useState } from "react";
import "./Attendance.css";


function Attendance(){


const employees =

JSON.parse(localStorage.getItem("employees")) || [];




const [attendance,setAttendance]=useState(

JSON.parse(localStorage.getItem("attendance")) || []

);






const [form,setForm]=useState({


employee:"",

status:"Present"

});







const saveAttendance=()=>{


if(!form.employee){


alert("Select Employee");

return;


}







const data=[


...attendance,


{


id:Date.now(),


employee:form.employee,


date:new Date().toLocaleDateString(),


status:form.status


}


];






setAttendance(data);



localStorage.setItem(

"attendance",

JSON.stringify(data)

);






setForm({

employee:"",

status:"Present"

});



};

const employeeAttendance = employees.map(e=>{


const records = attendance.filter(a=>

a.employee===e.name

);





const present = records.filter(a=>

a.status==="Present"

).length;





const absent = records.filter(a=>

a.status==="Absent"

).length;






return{


name:e.name,


total:records.length,


present,


absent


};



});








const deleteAttendance=(id)=>{


const data=

attendance.filter(

a=>a.id!==id

);



setAttendance(data);



localStorage.setItem(

"attendance",

JSON.stringify(data)

);


};







return(


<div className="attendance-container">






<div className="attendance-header">


<h2>

📅 Attendance Management

</h2>


<p>

Employee Attendance Tracking System

</p>


</div>








<div className="attendance-card">



<h3>

Mark Attendance

</h3>






<select

value={form.employee}

onChange={e=>setForm({

...form,

employee:e.target.value

})}

>


<option value="">

Select Employee

</option>





{

employees.map(e=>(


<option

key={e.id}

value={e.name}

>

{e.name}

</option>


))


}



</select>








<select

value={form.status}

onChange={e=>setForm({

...form,

status:e.target.value

})}

>


<option value="Present">

Present

</option>


<option value="Absent">

Absent

</option>


</select>







<button

className="save-attendance"

onClick={saveAttendance}

>

💾 Save Attendance

</button>



</div>
<h2>

📋 Attendance History

</h2>







<table>


<thead>


<tr>


<th>Employee</th>

<th>Date</th>

<th>Status</th>

<th>Action</th>


</tr>


</thead>







<tbody>


{

attendance.map(a=>(


<tr key={a.id}>


<td>

{a.employee}

</td>




<td>

{a.date}

</td>




<td>


{

a.status==="Present"

?

"✅ Present"

:

"❌ Absent"

}


</td>






<td>


<button

className="delete-btn"

onClick={()=>deleteAttendance(a.id)}

>

🗑 Delete

</button>


</td>



</tr>


))


}



</tbody>


</table>









<h2>

📊 Employee Attendance Report

</h2>







<table>


<thead>


<tr>


<th>Employee</th>

<th>Total Days</th>

<th>Present</th>

<th>Absent</th>


</tr>


</thead>







<tbody>


{

employeeAttendance.map((e,index)=>(


<tr key={index}>


<td>

{e.name}

</td>



<td>

{e.total}

</td>




<td>

{e.present}

</td>




<td>

{e.absent}

</td>



</tr>


))


}



</tbody>


</table>







</div>


);


}



export default Attendance;