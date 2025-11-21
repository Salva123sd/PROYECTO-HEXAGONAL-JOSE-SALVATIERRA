// src/pages/ClienteDetalle.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import MenuTabs from "../components/MenuTabs.jsx";
import api from "../api/axiosConfig";
import "../styles/clientes.css";

function ClienteDetalle() {
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const cargarDatos = async () => {
    try {
      const respCliente = await api.get(`/clientes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const respPrestamos = await api.get(`/prestamos/cliente/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCliente(respCliente.data);
      setPrestamos(respPrestamos.data);
    } catch (e) {
      console.error("Error cargando detalle:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  if (loading) return <p>Cargando...</p>;

  if (!cliente) return <p>No se encontró cliente</p>;

  return (
    <div>
      <Navbar />
      <MenuTabs />

      {/* Sección principal */}
      <div className="cliente-detalle-container">

        <button className="btn-volver">
          <Link to="/clientes">← Volver</Link>
        </button>

        <div className="cliente-card">
          <h2>{cliente.nombre}</h2>
          <p><strong>DNI:</strong> {cliente.dni}</p>
          <p><strong>Teléfono:</strong> {cliente.telefono}</p>
          <p><strong>Dirección:</strong> {cliente.direccion}</p>
          <p><strong>Nota:</strong> {cliente.nota || "—"}</p>
        </div>

        <h3>Préstamos ({prestamos.length})</h3>

        <div className="prestamos-lista">
          {prestamos.map((p) => (
            <div key={p.id} className="prestamo-item">
              <p><strong>Monto:</strong> ${p.montoPrestado}</p>
              <p><strong>Total:</strong> ${p.montoTotal}</p>
              <p><strong>Estado:</strong> {p.estado}</p>
              <p><strong>Vencimiento:</strong> {p.fechaVencimiento}</p>

              <Link to={`/prestamos/${p.id}`} className="btn-detalle">
                Ver Detalle
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ClienteDetalle;
