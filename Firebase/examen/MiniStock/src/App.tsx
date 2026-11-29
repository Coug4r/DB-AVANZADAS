import './App.css'
import { useState } from 'react'
import { ProductsForm } from './components/productosForm'
import { ProductoLista } from './components/productList'
import { type Producto } from './services/productosService'
function App() {
  const [vista, setVista] = useState<'registro' | 'lista' >('registro')
  const [productoEditar, setProductoEditar] = useState<Producto | null>(null);

  const handleEditar = (producto: Producto | null) => {
    setProductoEditar(producto);
    setVista('registro');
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
        </div>
      </nav>

      <main className="main-content">
        {vista === 'registro' ? (
          <ProductsForm key={productoEditar?.id ?? "nuevo"} productoEditar={productoEditar}/>
        ) : (
          <ProductoLista onEditar={handleEditar}/>
        )}
      </main>
    </div>
  )
}

export default App
