import axios from "axios";

const API = axios.create({
  baseURL: "https://gestor-de-productos-backend.onrender.com/api",
});

// PRODUCTOS
export const getProductos = () => API.get("/productos");
export const createProducto = (data) => API.post("/productos", data);
export const updateProducto = (id, data) => API.put(`/productos/${id}`, data);
export const deleteProducto = (id) => API.delete(`/productos/${id}`);

// CATEGORIAS
export const getCategorias = () => API.get("/categorias");
export const createCategoria = (data) => API.post("/categorias", data);
export const updateCategoria = (id, data) => API.put(`/categorias/${id}`, data);
export const deleteCategoria = (id) => API.delete(`/categorias/${id}`);