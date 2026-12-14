import { useState } from 'react';
import './ProductoPanel.css';

export default function ProductoPanel({ productos, onAgregarProducto, onEliminarProducto }) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [filtro, setFiltro] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombre.trim() || Number(precio) <= 0) return;
	if (!nombre.trim() || Number(precio) <= 0 || Number(stock) < 0) return;

    onAgregarProducto({
      nombre,
      descripcion,
      precio: parseFloat(precio),
      stock: parseInt(stock, 10) || 0,
    });

    setNombre('');
    setDescripcion('');
    setPrecio('');
    setStock('');
  };

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <section className="panel-container">
      <h2>Gestión de Inventario de Productos</h2>

      <form className="formulario-producto" onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Nombre del producto (ej. Ratón)"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Precio (€)"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Stock disponible"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <button type="submit" className="btn-guardar">
          Añadir Producto
        </button>
      </form>

      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Filtrar productos por nombre..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
      </div>

     
      {productosFiltrados.length === 0 ? (
        <p className="estado-vacio">No hay productos registrados que coincidan con la búsqueda.</p>
      ) : (
        <table className="tabla-productos">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.nombre}</td>
                <td>{prod.descripcion}</td>
                <td>{prod.precio} €</td>
                <td>{prod.stock} uds.</td>
                <td>
                  <button
                    className="btn-eliminar"
                    onClick={() => onEliminarProducto(prod.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}