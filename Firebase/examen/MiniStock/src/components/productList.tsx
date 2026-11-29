import { useEffect, useState } from "react";
import {
    escucharProductos,
    type Producto,
    eliminarProducto,
    obtenerProductoPaginados
} from "../services/productosService";
import type {
    DocumentData,
    QueryDocumentSnapshot
} from 'firebase/firestore';

interface Props {
    onEditar: (producto: Producto) => void;
}

export const ProductoLista = ({ onEditar }: Props) => {
    const [productos, setProductos] = useState<Producto[]>([]);

    useEffect(() => {
        const unsubscribe = escucharProductos((datos) => {
            setProductos(datos);
        });
        return () => unsubscribe();

    }, []);

    const handleEliminar = async (id: string) => {
        try {
            await eliminarProducto(id);
            console.log("El producto fue eliminado");
        } catch (error) {
            console.log("Error", error);
        }
    };

    return (
        <div>
            <h2 >Lista de productos</h2>

            <div >
                {
                    productos.map((producto) => (
                        <div key={producto.id}>
                            <h3 >ID: {producto.id}</h3>

                            <p >
                                Nombre: {producto.nombre}
                            </p>

                            <p>
                                Categoria: {producto.categoria}
                            </p>

                            <p>
                                Precio: {producto.precio}
                            </p>

                            <p>
                                Stock: {producto.stock}
                            </p>

                            <button onClick={() => onEditar(producto)}>
                                EDITAR
                            </button>

                            <button onClick={() => handleEliminar(producto.id)}>
                                ELIMINAR
                            </button>
                        </div>
                    ))
                }
            </div>
        </div>
    )
};


export const ProductoListaPaginado = () => {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [ultimoDocumento, setUltimoDocumento] = useState<QueryDocumentSnapshot<DocumentData>>();

    const cargarPrimeraPagina = async () => {
        const resultado = await obtenerProductoPaginados();
        setProductos(resultado.productos);
        setUltimoDocumento(resultado.ultimoDocumento);
    };

    const siguientePagina = async () => {
        if (!ultimoDocumento) return;

        const resultados = await obtenerProductoPaginados(ultimoDocumento);
        setProductos(resultados.productos);
        setUltimoDocumento(resultados.ultimoDocumento);
    };

    return (
        <div className="list-section">
            <h2 className="list-title">Productos paginados</h2>

            <button className="form-button" onClick={cargarPrimeraPagina}>
                Cargar Productos
            </button>

            <div className="products-grid">
                {productos.map((producto) => (
                    <div key={producto.id} className="product-card">
                        <h3 className="product-id">ID: {producto.id}</h3>

                        <p className="product-detail">
                            Nombre: {producto.nombre}
                        </p>

                        <p className="product-detail">
                            Nombre: {producto.categoria}
                        </p>

                        <p className="product-detail">
                            Precio: ${producto.precio}
                        </p>

                        <p className="product-detail">
                            Stock: {producto.stock}
                        </p>
                    </div>
                ))}
            </div>

            <button
                className="form-button"
                onClick={siguientePagina}
                disabled={!ultimoDocumento}
            >
                Siguiente
            </button>
        </div>
    );
};

