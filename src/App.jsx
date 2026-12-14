import { ProductosProvider, useProductos } from './context/ProductosContext';
import ProductoPanel from './components/ProductoPanel';

function ContenidoPrincipal() {
  const {
    productos,
    agregarProducto,
    actualizarProducto,
    eliminarProducto,
    mensaje,
    setMensaje,
  } = useProductos();

  return (
    <main>
      {mensaje && (
        <div
          style={{
            maxWidth: '850px',
            margin: '1rem auto',
            padding: '0.8rem 1rem',
            backgroundColor: 'green',
            color: 'black',
            fontWeight: 'bold',
            border: '2px solid white',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{mensaje}</span>
          <button
            onClick={() => setMensaje(null)}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'black',
              cursor: 'pointer',
              fontWeight: '900',
              fontSize: '1rem',
            }}
          >
            ✕
          </button>
        </div>
      )}

      <ProductoPanel
        productos={productos}
        onAgregarProducto={agregarProducto}
        onActualizarProducto={actualizarProducto}
        onEliminarProducto={eliminarProducto}
      />
    </main>
  );
}

export default function App() {
  return (
    <ProductosProvider>
      <ContenidoPrincipal />
    </ProductosProvider>
  );
}