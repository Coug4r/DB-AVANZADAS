
import './App.css'
import { useState } from 'react'
import { ProductsForm } from './components/productosForm'
import { ProductoLista, ProductoListaPaginado } from './components/productList'
import {
  obtenerProductosDisponibles,
  type Producto
} from './services/productosService'

function App() {
  const [vista, setVista] = useState<'registro' | 'lista' | 'disponibles' | 'listaPag'>('registro')
  const [productoEditar, setProductoEditar] = useState<Producto | null>(null);
  const [productosDisponibles, setProductosDisponibles] = useState<Producto[]>([]);

  const handleEditar = (producto: Producto | null) => {
    setProductoEditar(producto);
    setVista('registro');
  };

  const handleBuscarDisponibles = async () => {
    try {
      const productos = await obtenerProductosDisponibles();
      setProductosDisponibles(productos);
      setVista('disponibles');
    } catch (error) {
      console.error("Error al consultar productos:", error);
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Productos</h1>
        </div>

        <div className="navbar-links">
          <button
            className={`nav-btn ${vista === 'registro' ? 'active' : ''}`}
            onClick={() => handleEditar(null)}
          >
            Registrar Producto
          </button>

          <button
            className={`nav-btn ${vista === 'lista' ? 'active' : ''}`}
            onClick={() => setVista('lista')}
          >
            Lista de Productos
          </button>

          <button
            className={`nav-btn ${vista === 'disponibles' ? 'active' : ''}`}
            onClick={handleBuscarDisponibles}
          >
            Buscar Disponibles
          </button>

          <button
            className={`nav-btn ${vista === 'listaPag' ? 'active' : ''}`}
            onClick={() => setVista('listaPag')}
          >
            Lista de Productos Paginado
          </button>
        </div>
      </nav>

      <main className="main-content">
        {vista === 'registro' ? (
          <ProductsForm
            key={productoEditar?.id ?? "nuevo"}
            productoEditar={productoEditar}
          />
        ) : vista === 'lista' ? (
          <ProductoLista onEditar={handleEditar} />
        ) : vista === 'listaPag' ? (
          <ProductoListaPaginado />
        ) : (
          <div>
            <h2>Productos Disponibles</h2>

            {productosDisponibles.length === 0 ? (
              <p>No existen productos disponibles para esta consulta.</p>
            ) : (
              productosDisponibles.map((producto) => (
                <div key={producto.id}>
                  <h3>ID: {producto.id}</h3>
                  <p>Nombre: {producto.nombre}</p>
                  <p>Categoria: {producto.categoria}</p>
                  <p>Precio: {producto.precio}</p>
                  <p>Stock: {producto.stock}</p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
