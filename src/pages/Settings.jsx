import { useState } from "react";
import "./Settings.css";


function Settings(){


const [company,setCompany]=useState(()=>{


const data=localStorage.getItem("company");


return data ? JSON.parse(data) : {


name:"SP Manufacturing",

address:"",

mobile:"",

email:"",

gst:"",

logo:""


};


});






const saveCompany=()=>{


localStorage.setItem(

"company",

JSON.stringify(company)

);


alert("Company Settings Saved");


};







const uploadLogo=(e)=>{


const file=e.target.files[0];


if(!file) return;



const reader=new FileReader();



reader.onload=()=>{


setCompany({

...company,

logo:reader.result

});


};



reader.readAsDataURL(file);



};








return(


<div className="settings-page">


<h2>

⚙️ Company Settings

</h2>





<div className="settings-box">



<h3>

🏢 Company Information

</h3>





{

company.logo &&


<img

src={company.logo}

className="company-logo"

/>


}







<label>

Company Logo

</label>


<input

type="file"

accept="image/*"

onChange={uploadLogo}

/>







<input

placeholder="Company Name"

value={company.name}

onChange={e=>setCompany({

...company,

name:e.target.value

})}

/>







<textarea

placeholder="Company Address"

value={company.address}

onChange={e=>setCompany({

...company,

address:e.target.value

})}

/>








<input

placeholder="Mobile Number"

value={company.mobile}

onChange={e=>setCompany({

...company,

mobile:e.target.value

})}

/>







<input

placeholder="Email"

value={company.email}

onChange={e=>setCompany({

...company,

email:e.target.value

})}

/>







<input

placeholder="GST Number"

value={company.gst}

onChange={e=>setCompany({

...company,

gst:e.target.value

})}

/>







<button

onClick={saveCompany}

>

💾 Save Settings

</button>





</div>





<div className="preview-box">


<h3>

Invoice Preview

</h3>



{

company.logo &&


<img

src={company.logo}

className="preview-logo"

/>


}



<h2>

{company.name}

</h2>


<p>

{company.address}

</p>


<p>

Mobile: {company.mobile}

</p>


<p>

Email: {company.email}

</p>


<p>

GST: {company.gst}

</p>



</div>






</div>


);


}


export default Settings;