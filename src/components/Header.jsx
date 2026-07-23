import "./Header.css";

function Header() {
  return (
    <header className="header">

      <div className="header-left">
        <h2>SP Manufacturing ERP</h2>
        <p>Manufacturing Management System</p>
      </div>

      <div className="header-right">

        <button className="notification-btn">
          🔔
        </button>

        <div className="admin-info">

          <div className="avatar">
            A
          </div>

          <div>
            <h4>Admin</h4>
            <span>Administrator</span>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("login");
            window.location.href = "/";
          }}
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Header;