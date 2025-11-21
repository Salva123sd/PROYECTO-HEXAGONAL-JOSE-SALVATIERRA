// src/pages/Prestamos.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MenuTabs from "../components/MenuTabs";
import api from "../api/axiosConfig";
import "../styles/prestamos.css";

function Prestamos() {
  const [prestamos, setPrestamos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [clientes, setClientes] = useState([]);

  const [form, setForm] = useState({
    clienteId: "",
    montoPrestado: "",
    interes: "",
    fechaPrestamo: "",
    fechaVencimiento: "",
    tipoPrenda: "",
    descripcionPrenda: "",
    valorEstimado: "",
  });

  // 🚩 saber si vengo desde "Ver Detalle"
  const location = useLocation();
  const navigate = useNavigate();
  const [filtroClienteId, setFiltroClienteId] = useState(null);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);

  // ================== CARGA INICIAL ==================
  useEffect(() => {
    cargarPrestamos();
    cargarClientes();
  }, []);

  const cargarPrestamos = async () => {
    try {
      const response = await api.get("/prestamos");
      setPrestamos(response.data);
    } catch (error) {
      console.error("Error cargando préstamos", error);
    }
  };

  const cargarClientes = async () => {
    try {
      const response = await api.get("/clientes");
      setClientes(response.data); // [{id,nombre,dni,...}]
    } catch (error) {
      console.error("Error cargando clientes", error);
    }
  };

  // ================== LEER QUERY PARAM (clienteId) ==================
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cid = params.get("clienteId");
    setFiltroClienteId(cid);

    if (cid && clientes.length > 0) {
      const cli = clientes.find((c) => String(c.id) === String(cid));
      setClienteSeleccionado(cli || null);
    }
  }, [location.search, clientes]);

  // ================== MODAL ==================
  const abrirModal = () => {
    const hoy = new Date().toISOString().slice(0, 10); // yyyy-mm-dd
    setForm((prev) => ({
      ...prev,
      fechaPrestamo: hoy,
      // si hay cliente filtrado, preseleccionarlo en el formulario
      clienteId: filtroClienteId || "",
    }));
    setShowModal(true);
  };

  const cerrarModal = () => {
    setShowModal(false);
  };

  // ================== GUARDAR NUEVO PRÉSTAMO ==================
  const guardarPrestamo = async () => {
    try {
      await api.post("/prestamos", form);
      setShowModal(false);
      setForm({
        clienteId: "",
        montoPrestado: "",
        interes: "",
        fechaPrestamo: "",
        fechaVencimiento: "",
        tipoPrenda: "",
        descripcionPrenda: "",
        valorEstimado: "",
      });
      cargarPrestamos();
    } catch (error) {
      console.error("Error guardando préstamo", error);
    }
  };

  // ================== ACTUALIZAR ESTADO (PENDIENTE / PAGADO / VENCIDO) ==================
  const actualizarEstadoPrestamo = async (idPrestamo, nuevoEstado) => {
    try {
      // 🔥 Ajusta esta URL si tu backend expone otro endpoint
      await api.put(`/prestamos/${idPrestamo}/estado`, {
        estado: nuevoEstado,
      });

      // Actualizar el estado local para que se vea el cambio sin recargar toda la pantalla
      setPrestamos((prev) =>
        prev.map((p) =>
          p.id === idPrestamo ? { ...p, estado: nuevoEstado } : p
        )
      );
    } catch (error) {
      console.error("Error actualizando estado del préstamo", error);
      alert("No se pudo actualizar el estado del préstamo");
    }
  };

  // Mostrar nombre del cliente en la tabla
  const obtenerNombreCliente = (clienteId) => {
    const cliente = clientes.find((c) => String(c.id) === String(clienteId));
    return cliente ? cliente.nombre : clienteId;
  };

  // ✅ Filtramos los préstamos si viene clienteId en la URL
  const prestamosFiltrados = filtroClienteId
    ? prestamos.filter((p) => String(p.clienteId) === String(filtroClienteId))
    : prestamos;

  // ================== RENDER ==================
  return (
    <div>
      {/* NAVBAR */}
      <Navbar />

      {/* TABS */}
      <MenuTabs />

      {/* CONTENIDO PRINCIPAL */}
      <div className="prestamos-container">
        {/* BARRA SUPERIOR */}
        <div className="prestamos-toolbar">
          <div className="prestamos-filter-wrapper">
            <select
              className="prestamos-filter-select"
              value={filtroClienteId ? "cliente" : "todos"}
              onChange={(e) => {
                // si elige "todos", quitamos filtro y limpiamos query param
                if (e.target.value === "todos") {
                  setFiltroClienteId(null);
                  setClienteSeleccionado(null);
                  navigate("/prestamos");
                }
              }}
            >
              <option value="todos">Todos</option>
              {clienteSeleccionado && (
                <option value="cliente">{clienteSeleccionado.nombre}</option>
              )}
            </select>
          </div>

          <button className="btn-nuevo-prestamo" onClick={abrirModal}>
            <span className="btn-nuevo-icon">💲</span>
            <span>Nuevo Préstamo</span>
          </button>
        </div>

        {/* RESUMEN ARRIBA SI HAY CLIENTE FILTRADO */}
        {clienteSeleccionado && (
          <div className="prestamos-resumen">
            <span>
              Mostrando préstamos de{" "}
              <strong>{clienteSeleccionado.nombre}</strong>
            </span>
            <span>{prestamosFiltrados.length} préstamo(s)</span>
            <button
              className="prestamos-ver-todos"
              onClick={() => {
                setFiltroClienteId(null);
                setClienteSeleccionado(null);
                navigate("/prestamos");
              }}
            >
              Ver todos
            </button>
          </div>
        )}

        {/* TARJETA LISTA / VACÍO */}
        <div className="prestamos-card">
          {prestamosFiltrados.length === 0 ? (
            <p className="prestamos-empty">No hay préstamos</p>
          ) : (
            <table className="prestamos-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Monto</th>
                  <th>Total</th>
                  <th>Estado</th>
                  <th>Fecha Préstamo</th>
                  <th>Vencimiento</th>
                </tr>
              </thead>
              <tbody>
                {prestamosFiltrados.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{obtenerNombreCliente(p.clienteId)}</td>
                    <td>S/ {p.montoPrestado}</td>
                    <td>S/ {p.montoTotal}</td>

                    {/* 👇 AQUÍ VA EL CRUD DE ESTADO */}
                    <td>
                      <select
                        className="prestamo-estado-select"
                        value={p.estado}
                        onChange={(e) =>
                          actualizarEstadoPrestamo(p.id, e.target.value)
                        }
                      >
                        <option value="PENDIENTE">PENDIENTE</option>
                        <option value="PAGADO">PAGADO</option>
                        <option value="VENCIDO">VENCIDO</option>
                      </select>
                    </td>

                    <td>{p.fechaPrestamo}</td>
                    <td>{p.fechaVencimiento}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ============= MODAL ============= */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,23,42,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#f9f6ff",
              borderRadius: "18px",
              padding: "20px 22px 18px",
              width: "520px",
              maxWidth: "95%",
              boxShadow: "0 22px 45px rgba(15, 23, 42, 0.55)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <h3 style={{ margin: 0 }}>Crear Nuevo Préstamo</h3>
              <button
                onClick={cerrarModal}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <label>Cliente *</label>
                <select
                  style={{
                    width: "100%",
                    borderRadius: "999px",
                    padding: "8px 14px",
                    border: "1px solid #e5e7eb",
                    fontSize: "0.86rem",
                  }}
                  value={form.clienteId}
                  onChange={(e) =>
                    setForm({ ...form, clienteId: e.target.value })
                  }
                  required
                >
                  <option value="">Seleccionar cliente</option>
                  {clientes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nombre} - {c.dni}
                    </option>
                  ))}
                </select>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Monto Prestado *</label>
                  <input
                    type="number"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.montoPrestado}
                    onChange={(e) =>
                      setForm({ ...form, montoPrestado: e.target.value })
                    }
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Interés (%) – opcional</label>
                  <input
                    type="number"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.interes}
                    onChange={(e) =>
                      setForm({ ...form, interes: e.target.value })
                    }
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Fecha del Préstamo *</label>
                  <input
                    type="date"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.fechaPrestamo}
                    onChange={(e) =>
                      setForm({ ...form, fechaPrestamo: e.target.value })
                    }
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Fecha de Vencimiento *</label>
                  <input
                    type="date"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.fechaVencimiento}
                    onChange={(e) =>
                      setForm({ ...form, fechaVencimiento: e.target.value })
                    }
                  />
                </div>
              </div>

              <hr />

              <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>
                Garantía / Empeño (opcional)
              </span>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Tipo de Prenda</label>
                  <input
                    type="text"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.tipoPrenda}
                    onChange={(e) =>
                      setForm({ ...form, tipoPrenda: e.target.value })
                    }
                    placeholder="Ej: Laptop, joyas, vehículo"
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label>Valor Estimado</label>
                  <input
                    type="number"
                    style={{
                      borderRadius: "999px",
                      padding: "8px 14px",
                      border: "1px solid #e5e7eb",
                    }}
                    value={form.valorEstimado}
                    onChange={(e) =>
                      setForm({ ...form, valorEstimado: e.target.value })
                    }
                    placeholder="S/ 0.00"
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <label>Descripción Prenda</label>
                <textarea
                  style={{
                    borderRadius: "14px",
                    padding: "8px 14px",
                    border: "1px solid #e5e7eb",
                    minHeight: "70px",
                  }}
                  value={form.descripcionPrenda}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descripcionPrenda: e.target.value,
                    })
                  }
                  placeholder="Color, marca, serie, estado, etc."
                />
              </div>
            </div>

            <div
              style={{
                marginTop: "14px",
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={cerrarModal}
                style={{
                  borderRadius: "999px",
                  padding: "8px 18px",
                  border: "1px solid #d1d5db",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={guardarPrestamo}
                style={{
                  borderRadius: "999px",
                  padding: "8px 18px",
                  border: "none",
                  background:
                    "linear-gradient(135deg, #7c3aed, #ec4899)",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Crear Préstamo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Prestamos;
