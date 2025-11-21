import api from "../api/axiosConfig";

export const getDashboard = async () => {
  const token = localStorage.getItem("token");

  // Obtener clientes
  const clientesRes = await api.get("/clientes", {
    headers: { Authorization: `Bearer ${token}` }
  });

  // Obtener prestamos
  const prestamosRes = await api.get("/prestamos", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const clientes = clientesRes.data;
  const prestamos = prestamosRes.data;

  // Cálculos
  const totalClientes = clientes.length;

  const prestamosActivos = prestamos.filter(p => p.estado === "ACTIVO").length;

  const totalPrestado = prestamos.reduce(
    (acc, p) => acc + p.montoPrestado,
    0
  );

  const pendienteCobrar = prestamos
    .filter(p => p.estado === "ACTIVO")
    .reduce((acc, p) => acc + p.montoTotal, 0);

  return {
    totalClientes,
    prestamosActivos,
    totalPrestado,
    pendienteCobrar
  };
};
