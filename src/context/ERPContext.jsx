import { createContext, useState, useEffect } from "react";


export const ERPContext = createContext();



export function ERPProvider({children}){


const [products,setProducts] = useState(()=>{

const data = localStorage.getItem("products");

return data ? JSON.parse(data) : [];

});



const [customers,setCustomers] = useState(()=>{

const data = localStorage.getItem("customers");

return data ? JSON.parse(data) : [];

});



const [suppliers,setSuppliers] = useState(()=>{

const data = localStorage.getItem("suppliers");

return data ? JSON.parse(data) : [];

});



const [sales,setSales] = useState(()=>{

const data = localStorage.getItem("sales");

return data ? JSON.parse(data) : [];

});



const [purchases,setPurchases] = useState(()=>{

const data = localStorage.getItem("purchases");

return data ? JSON.parse(data) : [];

});





// Save Products

useEffect(()=>{

localStorage.setItem(
"products",
JSON.stringify(products)
);

},[products]);




// Save Customers

useEffect(()=>{

localStorage.setItem(
"customers",
JSON.stringify(customers)
);

},[customers]);




// Save Suppliers

useEffect(()=>{

localStorage.setItem(
"suppliers",
JSON.stringify(suppliers)
);

},[suppliers]);




// Save Sales

useEffect(()=>{

localStorage.setItem(
"sales",
JSON.stringify(sales)
);

},[sales]);




// Save Purchase

useEffect(()=>{

localStorage.setItem(
"purchases",
JSON.stringify(purchases)
);

},[purchases]);






// Add Product

const addProduct=(product)=>{


setProducts(prev=>[

...prev,

product

]);


};





// Update Stock

const updateStock=(id,qty)=>{


setProducts(prev=>

prev.map(item=>

item.id===id

?

{

...item,

stock:Number(item.stock)+Number(qty)

}

:

item

)

);


};






// Add Customer

const addCustomer=(data)=>{


setCustomers(prev=>[

...prev,

data

]);


};






// Add Supplier

const addSupplier=(data)=>{


setSuppliers(prev=>[

...prev,

data

]);


};






// Add Sale

const addSale=(data)=>{


setSales(prev=>[

...prev,

data

]);


};






// Add Purchase

const addPurchase=(data)=>{


setPurchases(prev=>[

...prev,

data

]);


};







return(


<ERPContext.Provider

value={{

products,

setProducts,

addProduct,

updateStock,


customers,

setCustomers,

addCustomer,


suppliers,

setSuppliers,

addSupplier,


sales,

setSales,

addSale,


purchases,

setPurchases,

addPurchase


}}


>


{children}


</ERPContext.Provider>



)


}