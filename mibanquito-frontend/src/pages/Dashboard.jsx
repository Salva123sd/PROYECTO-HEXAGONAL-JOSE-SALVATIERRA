// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MenuTabs from "../components/MenuTabs";
import api from "../api/axiosConfig";
import "../styles/dashboard.css";

// 👇 nuevos imports de iconos
import { FiUsers, FiTrendingUp, FiDollarSign, FiClock } from "react-icons/fi";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    totalClientes: 0,
    prestamosActivos: 0,
    totalPrestado: 0,
    pendienteCobro: 0,
  });

  useEffect(() => {
    const cargarStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const [clientesResp, prestamosResp] = await Promise.all([
          api.get("/clientes", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          api.get("/prestamos", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const clientes = clientesResp.data || [];
        const prestamos = prestamosResp.data || [];

        const totalClientes = clientes.length;

        const prestamosActivos = prestamos.filter(
          (p) => (p.estado || "").toUpperCase() !== "PAGADO"
        ).length;

        const totalPrestado = prestamos.reduce(
          (acc, p) => acc + (Number(p.montoPrestado) || 0),
          0
        );

        const pendienteCobro = prestamos
          .filter((p) => (p.estado || "").toUpperCase() !== "PAGADO")
          .reduce((acc, p) => acc + (Number(p.montoTotal) || 0), 0);

        setStats({
          totalClientes,
          prestamosActivos,
          totalPrestado,
          pendienteCobro,
        });
      } catch (err) {
        console.error("Error cargando estadísticas del dashboard", err);
      }
    };

    cargarStats();
  }, []);

  return (
    <div>
      <Navbar user={user} />
      <MenuTabs />

      <div className="dashboard-container">
        <div className="dashboard-inner">
          <h1 className="dashboard-title">Panel de Control</h1>
          <p className="dashboard-subtitle">
            Resumen de tu negocio de préstamos
          </p>

          <div className="dash-cards-row">
            {/* CARD 1: TOTAL CLIENTES */}
            <div className="dash-card">
              <div className="dash-card-header">
                <span className="dash-card-label">Total Clientes</span>
                <div className="dash-card-icon">
                  {/* antes: 👥 */}
                  <FiUsers />
                </div>
              </div>
              <div className="dash-card-main">
                <span className="dash-card-value">{stats.totalClientes}</span>
              </div>
            </div>

            {/* CARD 2: PRÉSTAMOS ACTIVOS */}
            <div className="dash-card">
              <div className="dash-card-header">
                <span className="dash-card-label">Préstamos Activos</span>
                <div className="dash-card-icon">
                  {/* antes: 💰 */}
                  <FiTrendingUp />
                </div>
              </div>
              <div className="dash-card-main">
                <span className="dash-card-value">
                  {stats.prestamosActivos}
                </span>
              </div>
            </div>

            {/* CARD 3: TOTAL PRESTADO */}
            <div className="dash-card">
              <div className="dash-card-header">
                <span className="dash-card-label">Total Prestado</span>
                <div className="dash-card-icon">
                  {/* antes: 📈 */}
                  <FiDollarSign />
                </div>
              </div>
              <div className="dash-card-main">
                <span className="dash-card-value">
                  S/ {stats.totalPrestado.toFixed(2)}
                </span>
              </div>
            </div>

            {/* CARD 4: PENDIENTE DE COBRO */}
            <div className="dash-card">
              <div className="dash-card-header">
                <span className="dash-card-label">Pendiente de Cobro</span>
                <div className="dash-card-icon">
                  {/* antes: ⏰ */}
                  <FiClock />
                </div>
              </div>
              <div className="dash-card-main">
                <span className="dash-card-value">
                  S/ {stats.pendienteCobro.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
