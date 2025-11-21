// src/pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig";
import { FiMail, FiLock } from "react-icons/fi"; 

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // lo dejamos por si luego quieres usarlo

  // Evita cualquier submit accidental
  const preventSubmit = (e) => e.preventDefault();

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("Respuesta login:", response.data);

      const { id, nombreCompleto, negocio, rol, token } = response.data;

      if (!token) {
        setError("Token no recibido");
        return;
      }

      // Guardar token y usuario
      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id,
          nombreCompleto,
          negocio,
          email,
          rol,
        })
      );

      console.log("Token guardado, redirigiendo a /dashboard...");

      // 🔥 OPCIÓN BRUTA PERO SEGURA: recargar y navegar
      window.location.href = "/dashboard";

      // Si quieres probar navigate también, puedes dejar esto:
      // navigate("/dashboard", { replace: true });

    } catch (err) {
      console.error("Error en la solicitud de Login:", err);
      setError("Credenciales incorrectas o error de conexión."); 
    } finally {
      setLoading(false);
    }
  };

  return (
    // Evita cualquier envío de formulario oculto
    <div onSubmit={preventSubmit} style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ color: styles.headingColor }}>Mi Banquito</h2>
        <h3>Iniciar sesión</h3>

        <div style={styles.form}>
          {/* CAMPO CORREO CON ICONO */}
          <div style={styles.inputWrapper}>
            <FiMail style={styles.icon} />
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.inputField}
              disabled={loading}
            />
          </div>

          {/* CAMPO CONTRASEÑA CON ICONO */}
          <div style={styles.inputWrapper}>
            <FiLock style={styles.icon} />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.inputField}
              disabled={loading}
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          {/* Botón tipo button */}
          <button
            type="button"
            onClick={handleLogin}
            style={styles.button}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Ingresar"}
          </button>
        </div>

        <p style={{ marginTop: "1rem", fontSize: ".9rem" }}>
          ¿No tienes cuenta?{" "}
          <Link to="/register" style={styles.link}>
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  headingColor: "#6b21a8", 
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
  inputWrapper: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem",
    borderRadius: "999px", 
    border: "1px solid #ddd",
    background: "#f9f6ff",
  },
  icon: {
    marginRight: "10px",
    color: "#a855f7", 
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

export default LoginPage;
