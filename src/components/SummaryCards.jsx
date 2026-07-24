import "./Reports.css";

function SummaryCards({
  products,
  customers,
  suppliers,
  employees,
  sales,
  purchases
}) {

  const totalSales = sales.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  const totalPurchase = purchases.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  const profit = totalSales - totalPurchase;

  return (

    <div className="summary-grid">

      <div className="summary-card blue">
        <h4>Total Products</h4>
        <h2>{products.length}</h2>
      </div>

      <div className="summary-card green">
        <h4>Total Sales</h4>
        <h2>₹{totalSales.toLocaleString()}</h2>
      </div>

      <div className="summary-card orange">
        <h4>Total Purchase</h4>
        <h2>₹{totalPurchase.toLocaleString()}</h2>
      </div>

      <div className="summary-card purple">
        <h4>Gross Profit</h4>
        <h2>₹{profit.toLocaleString()}</h2>
      </div>

      <div className="summary-card cyan">
        <h4>Customers</h4>
        <h2>{customers.length}</h2>
      </div>

      <div className="summary-card pink">
        <h4>Suppliers</h4>
        <h2>{suppliers.length}</h2>
      </div>

      <div className="summary-card dark">
        <h4>Employees</h4>
        <h2>{employees.length}</h2>
      </div>

      <div className="summary-card red">
        <h4>Net Stock Items</h4>
        <h2>{products.length}</h2>
      </div>

    </div>

  );
}

export default SummaryCards;