import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
// ⚠️ ICONOS AÑADIDOS
import { FiMail, FiLock } from "react-icons/fi";
import { FaUser, FaShop } from "react-icons/fa6";

function RegisterPage() {
  const [form, setForm] = useState({
    nombreCompleto: "",
    negocio: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Tu backend devuelve Long id
      const response = await api.post("/auth/register", form);
      console.log("Usuario creado con ID:", response.data);

      alert("Usuario registrado correctamente");
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError("Error al registrar usuario (verifica el correo o el servidor)");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ color: styles.headingColor }}>ELBILLETON</h2>
        <h3>Crear cuenta</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          
          {/* CAMPO: Nombre Completo */}
          <div style={styles.inputWrapper}>
            <FaUser style={styles.icon} />
            <input
              type="text"
              name="nombreCompleto"
              placeholder="Nombre completo"
              value={form.nombreCompleto}
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          {/* CAMPO: Nombre del Negocio */}
          <div style={styles.inputWrapper}>
            <FaShop style={styles.icon} />
            <input
              type="text"
              name="negocio"
              placeholder="Nombre del negocio"
              value={form.negocio}
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          {/* CAMPO: Email */}
          <div style={styles.inputWrapper}>
            <FiMail style={styles.icon} />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          {/* CAMPO: Contraseña */}
          <div style={styles.inputWrapper}>
            <FiLock style={styles.icon} />
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={handleChange}
              style={styles.inputField}
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Registrarme
          </button>
        </form>

        <p style={{ marginTop: "1rem", fontSize: ".9rem" }}>
          ¿Ya tienes cuenta? <Link to="/login" style={styles.link}>Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  headingColor: "#6b21a8", // Color principal
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // 🎨 FONDO PÚRPURA/ROSADO
    background: "linear-gradient(135deg, #f9f6ff, #f3e8ff)", 
  },
  card: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "1.5rem",
    boxShadow: "0 22px 45px rgba(15, 23, 42, 0.15)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem", 
    marginTop: "1.5rem",
  },
  // 🆕 Estilos para envolver Input y Icono
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem",
    borderRadius: "999px", // Input redondeado
    border: "1px solid #ddd",
    background: "#f9f6ff",
  },
  icon: {
    marginRight: "10px",
    color: "#a855f7", // Tono púrpura para los iconos
    fontSize: "1.1rem",
  },
  inputField: {
    border: "none",
    outline: "none",
    flex: 1,
    background: "transparent",
    fontSize: "0.95rem",
  },
  button: {
    marginTop: "0.5rem",
    padding: "0.75rem",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    // 🎨 DEGRADADO PÚRPURA/ROSADO CONSISTENTE
    background: "linear-gradient(135deg, #7c3aed, #ec4899)", 
    color: "#fff",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "1px",
    boxShadow: "0 10px 20px rgba(124, 58, 237, 0.3)",
  },
  error: {
    color: "#b91c1c",
    fontSize: "0.85rem",
  },
  link: {
    color: "#7c3aed",
    fontWeight: "600",
    textDecoration: "none",
  }
};

export default RegisterPage;