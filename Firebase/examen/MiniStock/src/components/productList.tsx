
import { useEffect, useState } from "react";

import {
    escucharProductos,
    type Producto,
    eliminarProducto,
    obtenerProductoPaginados,
    obtenerPaginaAnterior,
    TAMANO_PAGINA
} from "../services/productosService";

import type {
    DocumentData,
    QueryDocumentSnapshot
} from "firebase/firestore";

interface Props {
    onEditar: (producto: Producto) => void;
}

// Lista normal de productos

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
            <h2>Lista de productos</h2>

            <div>
                {productos.map((producto) => (
                    <div key={producto.id}>
                        <h3>ID: {producto.id}</h3>

                        <p>
                            Nombre: {producto.nombre}
                        </p>

                        <p>
                            Categoría: {producto.categoria}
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
                ))}
            </div>
        </div>
    );
};

// Lista de productos con paginación

export const ProductoListaPaginado = () => {
    const [productos, setProductos] = useState<Producto[]>([]);

    const [primerDocumento, setPrimerDocumento] =
        useState<QueryDocumentSnapshot<DocumentData> | null>(null);

    const [ultimoDocumento, setUltimoDocumento] =
        useState<QueryDocumentSnapshot<DocumentData> | null>(null);

    const [historialPaginas, setHistorialPaginas] =
        useState<QueryDocumentSnapshot<DocumentData>[]>([]);

    // Cargar primera página

    const cargarPrimeraPagina = async () => {
        try {
            const resultado = await obtenerProductoPaginados();

            setProductos(resultado.productos);
            setPrimerDocumento(resultado.primerDocumento);
            setUltimoDocumento(resultado.ultimoDocumento);
            setHistorialPaginas([]);

        } catch (error) {
            console.error("Error al cargar productos:", error);
        }
    };

    // Cargar siguiente página

    const siguientePagina = async () => {
        if (!ultimoDocumento) return;

        try {
            const resultados = await obtenerProductoPaginados(
                ultimoDocumento
            );

            if (resultados.productos.length === 0) return;

            if (primerDocumento) {
                setHistorialPaginas(prev => [
                    ...prev,
                    primerDocumento
                ]);
            }

            setProductos(resultados.productos);
            setPrimerDocumento(resultados.primerDocumento);
            setUltimoDocumento(resultados.ultimoDocumento);

        } catch (error) {
            console.error("Error al cargar la siguiente página:", error);
        }
    };

    // Regresar a la página anterior

    const paginaAnterior = async () => {
        if (historialPaginas.length === 0) return;

        try {
            const documentoAnterior =
                historialPaginas[historialPaginas.length - 1];

            const resultados = await obtenerPaginaAnterior(
                documentoAnterior,
                TAMANO_PAGINA
            );

            setProductos(resultados.productos);
            setPrimerDocumento(resultados.primerDocumento);
            setUltimoDocumento(resultados.ultimoDocumento);

            setHistorialPaginas(prev => prev.slice(0, -1));

        } catch (error) {
            console.error("Error al regresar de página:", error);
        }
    };

    return (
        <div className="list-section">

            <h2 className="list-title">
                Productos paginados
            </h2>

            <button
                className="form-button"
                onClick={cargarPrimeraPagina}
            >
                Cargar Productos
            </button>

            <div className="products-grid">

                {productos.map((producto) => (
                    <div
                        key={producto.id}
                        className="product-card"
                    >
                        <h3 className="product-id">
                            ID: {producto.id}
                        </h3>

                        <p className="product-detail">
                            Nombre: {producto.nombre}
                        </p>

                        <p className="product-detail">
                            Categoría: {producto.categoria}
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

            <div className="pagination-buttons">

                <button
                    className="form-button"
                    onClick={paginaAnterior}
                    disabled={historialPaginas.length === 0}
                >
                    Anterior
                </button>

                <button
                    className="form-button"
                    onClick={siguientePagina}
                    disabled={!ultimoDocumento || productos.length === 0}
                >
                    Siguiente
                </button>

            </div>

        </div>
    );
};
