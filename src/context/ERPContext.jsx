import { createContext, useState } from "react";

export const ERPContext = createContext();

export function ERPProvider({ children }) {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  // Save Products
  const saveProducts = (data) => {
    setProducts(data);
    localStorage.setItem("products", JSON.stringify(data));
  };

  // Add Product
  const addProduct = (product) => {
    saveProducts([...products, product]);
  };

  // Delete Product
  const deleteProduct = (id) => {
    saveProducts(products.filter((item) => item.id !== id));
  };

  // Edit Product
  const editProduct = (id, data) => {
    saveProducts(
      products.map((item) =>
        item.id === id ? { ...item, ...data } : item
      )
    );
  };

  // Get Product
  const getProduct = (name) => {
    return products.find(
      (item) =>
        item.name.trim().toLowerCase() ===
        name.trim().toLowerCase()
    );
  };

  // Update Stock
  const updateStock = (productName, quantity, type) => {
    let success = false;
    let message = "";

    const updated = products.map((item) => {
      if (
        item.name.trim().toLowerCase() ===
        productName.trim().toLowerCase()
      ) {
        let stock = Number(item.stock);

        if (type === "sale") {
          if (stock < quantity) {
            success = false;
            message = "Not Enough Stock!";
            return item;
          }

          stock -= quantity;
        }

        if (type === "purchase") {
          stock += quantity;
        }

        if (type === "restore") {
          stock += quantity;
        }

        success = true;

        return {
          ...item,
          stock,
        };
      }

      return item;
    });

    if (success) {
      saveProducts(updated);
    }

    return {
      success,
      message,
    };
  };

  return (
    <ERPContext.Provider
      value={{
        products,
        setProducts,
        addProduct,
        deleteProduct,
        editProduct,
        updateStock,
        getProduct,
      }}
    >
      {children}
    </ERPContext.Provider>
  );
}