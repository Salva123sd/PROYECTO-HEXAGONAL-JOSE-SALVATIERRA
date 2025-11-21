import "./../styles/navbar.css";
import { useNavigate } from "react-router-dom";
// 👇 importamos iconos
import { FiCreditCard, FiLogOut } from "react-icons/fi";

function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="logo-box">
          {/* antes: 💳 */}
          <i className="icon-wallet">
            <FiCreditCard />
          </i>
        </div>
        <div className="brand">
          <h2>ELBILLETON</h2>
          <span>El prestamo del barrio</span>
        </div>
      </div>

      <div className="navbar-right">
        <span className="welcome-text">Bienvenido</span>
        <span className="username">
          {user?.nombreCompleto?.split(" ")[0]}
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          {/* antes: ↩ */}
          <i>
            <FiLogOut />
          </i>{" "}
          Salir
        </button>
      </div>
    </div>
  );
}

export default Navbar;
