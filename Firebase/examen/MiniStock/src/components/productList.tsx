import { useEffect, useState } from "react";
import {
    escucharProductos,
    type Producto
} from "../services/productosService";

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
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
