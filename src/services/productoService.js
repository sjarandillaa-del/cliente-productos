const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const API_URL = `${BASE_URL}/api/productos`;

function obtenerCabeceras() {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}


export async function obtenerProductosAPI() {
  const respuesta = await fetch(API_URL, {
    method: 'GET',
    headers: obtenerCabeceras(),
  });
  if (!respuesta.ok) throw new Error('Error al obtener los productos');
  return await respuesta.json();
}


export async function crearProductoAPI(producto) {
  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: obtenerCabeceras(),
    body: JSON.stringify(producto),
  });
  if (!respuesta.ok) throw new Error('Error al crear el producto');
  return await respuesta.json();
}


export async function actualizarProductoAPI(id, producto) {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: obtenerCabeceras(),
    body: JSON.stringify(producto),
  });
  if (!respuesta.ok) throw new Error('Error al actualizar el producto');
  return await respuesta.json();
}


export async function eliminarProductoAPI(id) {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: obtenerCabeceras(),
  });
  if (!respuesta.ok) throw new Error('Error al eliminar el producto');
}