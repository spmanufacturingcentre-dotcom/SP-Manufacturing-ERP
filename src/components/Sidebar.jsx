import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const menus = [
  { name: "Dashboard", path: "/dashboard", icon: "🏠" },
  { name: "Inventory", path: "/inventory", icon: "📦" },
  { name: "Purchase", path: "/purchase", icon: "🛒" },
  { name: "Sales", path: "/sales", icon: "💰" },
  { name: "Customers", path: "/customers", icon: "👥" },
  { name: "Suppliers", path: "/suppliers", icon: "🚚" },
  { name: "Employees", path: "/employees", icon: "👨‍💼" },
  { name: "Reports", path: "/reports", icon: "📊" },
  { name: "Settings", path: "/settings", icon: "⚙️" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>SP ERP</h2>
        <p>Manufacturing ERP</p>
      </div>

      <nav className="sidebar-menu">
        {menus.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <small>Version 2.0</small>
      </div>
    </aside>
  );
}

export default Sidebar;