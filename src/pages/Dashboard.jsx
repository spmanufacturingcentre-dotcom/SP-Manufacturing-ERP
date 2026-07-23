import { useContext } from "react";
import { ERPContext } from "../context/ERPContext";
import "./Dashboard.css";

function Dashboard() {

  const { products = [] } = useContext(ERPContext);

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.stock || 0),
    0
  );

  const lowStock = products.filter(
    (item) => Number(item.stock) <= 10
  ).length;

  return (
    <div className="dashboard">

      <div className="page-title">
        <h1>Dashboard</h1>
        <p>Welcome back, Admin 👋</p>
      </div>

      <div className="cards">

        <div className="card blue">
          <h3>Total Products</h3>
          <h2>{totalProducts}</h2>
          <span>Products Available</span>
        </div>

        <div className="card green">
          <h3>Total Stock</h3>
          <h2>{totalStock}</h2>
          <span>Items in Inventory</span>
        </div>

        <div className="card orange">
          <h3>Low Stock</h3>
          <h2>{lowStock}</h2>
          <span>Need Reorder</span>
        </div>

        <div className="card purple">
          <h3>Today's Sales</h3>
          <h2>₹0</h2>
          <span>Coming Soon</span>
        </div>

      </div>

      <div className="dashboard-table">

        <div className="table-box">

          <h3>Recent Products</h3>

          <table>

            <thead>
              <tr>
                <th>Code</th>
                <th>Product</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {products.length === 0 ? (

                <tr>
                  <td colSpan="4" align="center">
                    No Products Found
                  </td>
                </tr>

              ) : (

                products.slice(0, 8).map((item, index) => (

                  <tr key={index}>
                    <td>{item.code}</td>
                    <td>{item.name}</td>
                    <td>{item.stock}</td>

                    <td>

                      {Number(item.stock) > 10 ? (
                        <span className="available">
                          Available
                        </span>
                      ) : (
                        <span className="low">
                          Low Stock
                        </span>
                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;