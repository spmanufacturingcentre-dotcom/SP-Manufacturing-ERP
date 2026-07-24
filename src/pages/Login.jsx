import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login(){


const navigate = useNavigate();



const [username,setUsername]=useState("");

const [password,setPassword]=useState("");

const [error,setError]=useState("");






const handleLogin=(e)=>{


e.preventDefault();



/*
 Default Login

 Username:
 admin

 Password:
 123456

*/


if(
username==="admin" &&
password==="123456"
){


localStorage.setItem(
"isLoggedIn",
"true"
);



localStorage.setItem(
"user",
username
);



navigate("/dashboard");


}

else{


setError(
"Invalid Username or Password"
);


}



};







return(


<div className="login-page">



<div className="login-box">


<h1>

SP Manufacturing ERP

</h1>


<h3>

Administrator Login

</h3>





<form onSubmit={handleLogin}>



<input


type="text"

placeholder="Username"


value={username}


onChange={
e=>setUsername(e.target.value)
}


/>






<input


type="password"

placeholder="Password"


value={password}


onChange={
e=>setPassword(e.target.value)
}


/>






{

error &&

<p className="login-error">

{error}

</p>

}





<button type="submit">

Login

</button>




</form>






<div className="login-demo">


Demo Login

<br/>

Username:
<b>admin</b>

<br/>

Password:
<b>123456</b>


</div>




</div>



</div>


);


}



export default Login;