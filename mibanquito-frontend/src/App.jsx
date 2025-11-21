// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Clientes from "./pages/Clientes.jsx";
import Prestamos from "./pages/Prestamos.jsx";
import ClienteDetalle from "./pages/ClienteDetalle.jsx"; // 👈 IMPORTANTE

const isAuthenticated = () => !!localStorage.getItem("token");

function App() {
  return (
    <Routes>
      {/* Redirigir raíz a /login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Rutas protegidas */}
      <Route
        path="/dashboard"
        element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />}
      />

      <Route
        path="/clientes"
        element={isAuthenticated() ? <Clientes /> : <Navigate to="/login" />}
      />

      {/* 🟣 RUTA DEL DETALLE DEL CLIENTE */}
      <Route
        path="/clientes/:id"
        element={isAuthenticated() ? <ClienteDetalle /> : <Navigate to="/login" />}
      />

      <Route
        path="/prestamos"
        element={isAuthenticated() ? <Prestamos /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}

export default App;
