import { createContext, useState, useEffect, useContext } from 'react';
import {
  obtenerProductosAPI,
  crearProductoAPI,
  actualizarProductoAPI,
  eliminarProductoAPI,
} from '../services/productoService';

const ProductosContext = createContext();

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const cargarProductos = async () => {
    setCargando(true);
    try {
      const datos = await obtenerProductosAPI();
      setProductos(datos);
    } catch (error) {
      setMensaje('Error conectando con Spring Boot: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const agregarProducto = async (nuevo) => {
    try {
      const creado = await crearProductoAPI(nuevo);
      setProductos((prev) => [...prev, creado]);
      setMensaje(`Producto "${creado.nombre}" guardado en PostgreSQL (ID #${creado.id}).`);
    } catch (error) {
      setMensaje('No se pudo guardar: ' + error.message);
    }
  };

  const actualizarProducto = async (id, datosActualizados) => {
    try {
      const actualizado = await actualizarProductoAPI(id, datosActualizados);
      setProductos((prev) =>
        prev.map((p) => (p.id === id ? actualizado : p))
      );
      setMensaje(`Stock de "${actualizado.nombre}" actualizado en PostgreSQL (PUT).`);
    } catch (error) {
      setMensaje('No se pudo actualizar: ' + error.message);
    }
  };

  const eliminarProducto = async (id) => {
    try {
      await eliminarProductoAPI(id);
      setProductos((prev) => prev.filter((p) => p.id !== id));
      setMensaje('Producto eliminado de PostgreSQL (DELETE).');
    } catch (error) {
      setMensaje('No se pudo eliminar: ' + error.message);
    }
  };

  return (
    <ProductosContext.Provider
      value={{
        productos,
        cargando,
        mensaje,
        setMensaje,
        cargarProductos,
        agregarProducto,
        actualizarProducto,
        eliminarProducto,
      }}
    >
      {children}
    </ProductosContext.Provider>
  );
}

export function useProductos() {
  return useContext(ProductosContext);
}