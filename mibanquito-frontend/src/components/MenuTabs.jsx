// src/components/MenuTabs.jsx
import { NavLink } from "react-router-dom";
import "../styles/menutabs.css";

// 👇 importamos los iconos que reemplazan a los emojis
import { FiBarChart2, FiUsers, FiDollarSign } from "react-icons/fi";

function MenuTabs() {
  return (
    <div className="menu-tabs">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          "tab-link" + (isActive ? " active" : "")
        }
      >
        <span className="icon">
          <FiBarChart2 />
        </span>
        Dashboard
      </NavLink>

      <NavLink
        to="/clientes"
        className={({ isActive }) =>
          "tab-link" + (isActive ? " active" : "")
        }
      >
        <span className="icon">
          <FiUsers />
        </span>
        Clientes
      </NavLink>

      <NavLink
        to="/prestamos"
        className={({ isActive }) =>
          "tab-link" + (isActive ? " active" : "")
        }
      >
        <span className="icon">
          <FiDollarSign />
        </span>
        Préstamos
      </NavLink>
    </div>
  );
}

export default MenuTabs;
