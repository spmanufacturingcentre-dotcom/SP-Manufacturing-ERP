import {useNavigate} from "react-router-dom";


function Header(){


const navigate = useNavigate();



const logout=()=>{


localStorage.removeItem("isLogin");

localStorage.removeItem("user");


navigate("/");


};



return(


<div className="header">


<div>


<h3>
SP Manufacturing ERP
</h3>


</div>



<div className="profile">


<span>
🔔
</span>


<span>
Admin
</span>


<button onClick={logout}>

Logout

</button>


</div>



</div>


)


}


export default Header;