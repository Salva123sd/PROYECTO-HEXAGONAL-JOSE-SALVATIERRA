// src/pages/Clientes.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import MenuTabs from "../components/MenuTabs.jsx";
import api from "../api/axiosConfig";
import "../styles/clientes.css";

import { FaArrowLeft, FaDollarSign, FaEye, FaIdCard, FaUser } from "react-icons/fa6";
import { FiPhone, FiMapPin } from "react-icons/fi";

function Clientes() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);

  // MODAL CREAR CLIENTE
  const [showModal, setShowModal] = useState(false);
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [nota, setNota] = useState("");

  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

  // DETALLE CLIENTE
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [prestamosCliente, setPrestamosCliente] = useState([]);
  const [loadingDetalle, setLoadingDetalle] = useState(false);

  // MODAL NUEVO PRÉSTAMO
  const [showPrestamoModal, setShowPrestamoModal] = useState(false);
  const [formPrestamo, setFormPrestamo] = useState({
    clienteId: "",
    montoPrestado: "",
    interes: "",
    fechaPrestamo: "",
    fechaVencimiento: "",
    tipoPrenda: "",
    descripcionPrenda: "",
    valorEstimado: "",
  });

  // ===========================
  // CARGAR CLIENTES
  // ===========================
  const cargarClientes = async () => {
    try {
      setLoading(true);
      const resp = await api.get("/clientes");
      setClientes(resp.data);
    } catch (e) {
      setError("Error al cargar clientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  // FILTRAR CLIENTES
  const clientesFiltrados = clientes.filter((c) => {
    const texto = `${c.nombre ?? ""} ${c.dni ?? ""} ${c.telefono ?? ""}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  // ===========================
  // DETALLE CLIENTE
  // ===========================
  const verDetalleCliente = async (cliente) => {
    setClienteSeleccionado(cliente);
    setLoadingDetalle(true);

    try {
      const resp = await api.get("/prestamos");
      const filtrados = resp.data.filter(
        (p) => String(p.clienteId) === String(cliente.id)
      );
      setPrestamosCliente(filtrados);
    } catch (e) {
      console.error("Error cargando prestamos", e);
    } finally {
      setLoadingDetalle(false);
    }
  };

  const volverALista = () => {
    setClienteSeleccionado(null);
    setPrestamosCliente([]);
  };

  // RESUMEN DEL CLIENTE
  const totalPrestamosActivos = prestamosCliente.length;
  const totalPrincipal = prestamosCliente.reduce(
    (acc, p) => acc + (Number(p.montoPrestado) || 0),
    0
  );
  const totalAdeudado = prestamosCliente.reduce(
    (acc, p) => acc + (Number(p.montoTotal) || 0),
    0
  );

  // ===========================
  // CREAR NUEVO PRÉSTAMO
  // ===========================
  const abrirModalPrestamoDetalle = () => {
    if (!clienteSeleccionado) return;

    const hoy = new Date().toISOString().slice(0, 10);

    setFormPrestamo({
      clienteId: clienteSeleccionado.id,
      montoPrestado: "",
      interes: "",
      fechaPrestamo: hoy,
      fechaVencimiento: "",
      tipoPrenda: "",
      descripcionPrenda: "",
      valorEstimado: "",
    });

    setShowPrestamoModal(true);
  };

  const cerrarModalPrestamo = () => setShowPrestamoModal(false);

  const guardarPrestamoCliente = async () => {
    try {
      await api.post("/prestamos", formPrestamo);
      setShowPrestamoModal(false);

      // recargar detalle
      await verDetalleCliente(clienteSeleccionado);
    } catch (e) {
      alert("Error al guardar préstamo");
    }
  };

  // =================================================================
  // ========================  RENDER  ===============================
  // =================================================================
  return (
    <div>
      <Navbar user={user} />
      <MenuTabs />

      <div style={{ padding: "32px 80px", background: "#f9f5ff" }}>
        {/* ===========================
            DETALLE CLIENTE
        ============================ */}
        {clienteSeleccionado ? (
          <>
            <button
              style={{
                border: "none",
                background: "transparent",
                color: "#6b7280",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer",
                marginBottom: "12px",
              }}
              onClick={volverALista}
            >
              <FaArrowLeft /> Volver
            </button>

            {/* CARD DETALLE */}
            {/* .... NO CAMBIÉ NADA AQUÍ .... */}

            <div
              style={{
                background: "#fff",
                borderRadius: "18px",
                padding: "16px 22px",
                boxShadow: "0 18px 36px rgba(0,0,0,0.08)",
                marginBottom: "18px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: "14px" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "999px",
                      background: "#f3e8ff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      color: "#7c3aed",
                    }}
                  >
                    <FaUser />
                  </div>

                  <div>
                    <h2 style={{ margin: 0 }}>{clienteSeleccionado.nombre}</h2>
                    <p style={{ margin: 0 }}>
                      <FaIdCard /> DNI: {clienteSeleccionado.dni}
                    </p>
                    <p style={{ margin: 0 }}>
                      <FiPhone /> {clienteSeleccionado.telefono}
                    </p>
                    <p style={{ margin: 0 }}>
                      <FiMapPin /> {clienteSeleccionado.direccion}
                    </p>

                    {clienteSeleccionado.nota && (
                      <div
                        style={{
                          marginTop: "6px",
                          padding: "6px 10px",
                          background: "#f3f4f6",
                          borderRadius: "6px",
                        }}
                      >
                        {clienteSeleccionado.nota}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p>Préstamos activos</p>
                  <h3>{totalPrestamosActivos}</h3>
                  <p>Total Adeudado:</p>
                  <h3 style={{ color: "#dc2626" }}>S/ {totalAdeudado.toFixed(2)}</h3>

                  <button
                    onClick={abrirModalPrestamoDetalle}
                    style={{
                      marginTop: "12px",
                      border: "none",
                      borderRadius: "999px",
                      padding: "8px 18px",
                      background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                      color: "#fff",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <FaDollarSign /> Nuevo Préstamo
                  </button>
                </div>
              </div>
            </div>

            {/* LISTA DE PRÉSTAMOS */}
            {prestamosCliente.length === 0 ? (
              <p>Este cliente no tiene préstamos.</p>
            ) : (
              prestamosCliente.map((p) => (
                <div
                  key={p.id}
                  style={{
                    background: "#fff",
                    padding: "16px",
                    borderRadius: "16px",
                    marginBottom: "12px",
                    boxShadow: "0 14px 30px rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <strong>
                      <FaUser /> {clienteSeleccionado.nombre}
                    </strong>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "999px",
                        background: "#fef3c7",
                        color: "#92400e",
                        fontSize: ".75rem",
                      }}
                    >
                      {p.estado || "PENDIENTE"}
                    </span>
                  </div>

                  <div style={{ marginTop: "10px" }}>
                    <p>Monto Prestado: S/ {p.montoPrestado}</p>
                    <p>Monto Total: S/ {p.montoTotal}</p>
                    <p>Fecha: {p.fechaPrestamo}</p>
                    <p>Vence: {p.fechaVencimiento}</p>
                  </div>

                  <button style={{ marginTop: "8px" }}>
                    <FaEye /> Ver Detalle
                  </button>
                </div>
              ))
            )}

            {/* MODAL NUEVO PRÉSTAMO */}
            {showPrestamoModal && (
              <div
                style={{
                  position: "fixed",
                  inset: 0,
                  background: "rgba(0,0,0,0.5)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "18px",
                    width: "420px",
                  }}
                >
                  <h3>Nuevo Préstamo</h3>

                  <input
                    type="number"
                    placeholder="Monto Prestado"
                    value={formPrestamo.montoPrestado}
                    onChange={(e) =>
                      setFormPrestamo({ ...formPrestamo, montoPrestado: e.target.value })
                    }
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                  />

                  <input
                    type="number"
                    placeholder="Interés (%)"
                    value={formPrestamo.interes}
                    onChange={(e) =>
                      setFormPrestamo({ ...formPrestamo, interes: e.target.value })
                    }
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                  />

                  <input
                    type="date"
                    value={formPrestamo.fechaPrestamo}
                    onChange={(e) =>
                      setFormPrestamo({ ...formPrestamo, fechaPrestamo: e.target.value })
                    }
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                  />

                  <input
                    type="date"
                    value={formPrestamo.fechaVencimiento}
                    onChange={(e) =>
                      setFormPrestamo({
                        ...formPrestamo,
                        fechaVencimiento: e.target.value,
                      })
                    }
                    style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
                  />

                  <button
                    onClick={guardarPrestamoCliente}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "none",
                      background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                      borderRadius: "999px",
                      color: "#fff",
                    }}
                  >
                    Crear Préstamo
                  </button>

                  <button
                    onClick={cerrarModalPrestamo}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "1px solid #ccc",
                      borderRadius: "999px",
                      marginTop: "10px",
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          // ===========================
          // LISTA DE CLIENTES
          // ===========================
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "16px",
              }}
            >
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{
                  padding: "10px",
                  borderRadius: "999px",
                  width: "320px",
                }}
              />

              <button
                onClick={() => setShowModal(true)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  border: "none",
                  background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <FaUser /> Nuevo Cliente
              </button>
            </div>

            {/* LISTA */}
            {clientesFiltrados.length === 0 ? (
              <p>No hay clientes registrados</p>
            ) : (
              clientesFiltrados.map((c) => (
                <div
                  key={c.id}
                  style={{
                    background: "#fff",
                    padding: "16px",
                    borderRadius: "16px",
                    marginBottom: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <strong>{c.nombre}</strong>
                    <br />
                    DNI: {c.dni}
                    <br />
                    {c.telefono}
                  </div>

                  <button
                    onClick={() => verDetalleCliente(c)}
                    style={{
                      padding: "6px 14px",
                      border: "1px solid #ccc",
                      borderRadius: "999px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      background: "#fafafa",
                      cursor: "pointer",
                    }}
                  >
                    <FaEye /> Ver Detalle
                  </button>
                </div>
              ))
            )}
          </>
        )}

        {/* MODAL NUEVO CLIENTE */}
        {showModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 9999,
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "18px",
                width: "420px",
              }}
            >
              <h3>Nuevo Cliente</h3>

              <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "999px",
                }}
              />

              <input
                type="text"
                placeholder="DNI"
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "999px",
                }}
              />

              <input
                type="text"
                placeholder="Teléfono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "999px",
                }}
              />

              <input
                type="text"
                placeholder="Dirección"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "999px",
                }}
              />

              <textarea
                placeholder="Nota (opcional)"
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "12px",
                }}
              />

              <button
                onClick={async () => {
                  try {
                    await api.post("/clientes", {
                      nombre,
                      dni,
                      telefono,
                      direccion,
                      nota,
                    });

                    setShowModal(false);
                    setNombre("");
                    setDni("");
                    setTelefono("");
                    setDireccion("");
                    setNota("");

                    cargarClientes();
                  } catch (e) {
                    alert("Error al crear cliente");
                  }
                }}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginTop: "16px",
                  borderRadius: "999px",
                  border: "none",
                  background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                  color: "#fff",
                }}
              >
                Crear Cliente
              </button>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "999px",
                  marginTop: "8px",
                  border: "1px solid #ccc",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Clientes;
