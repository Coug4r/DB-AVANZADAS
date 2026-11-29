import { useState, type SubmitEvent } from "react";
import { guardarProducto } from "../services/productosService";

export const ProductsForm = () => {
    const [nombre, setNombre] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");
    const [error, setError] = useState("");

    const guardar = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        const nombreLimpio = nombre.trim();
        const categoriaLimpia = categoria.trim();
        const precioNum = Number(precio);
        const stockNum = Number(stock);

        
        if (!nombreLimpio || !categoriaLimpia || precio === "" || stock === "") {
            setError("Todos los campos son obligatorios y no pueden estar vacíos.");
            return;
        }

       
        if (isNaN(precioNum) || precioNum < 0 || isNaN(stockNum) || stockNum < 0) {
            setError("El precio y el stock no pueden ser negativos.");
            return;
        }

        try {
            const id = await guardarProducto(nombreLimpio, categoriaLimpia, precioNum, stockNum);
            console.log("Producto creado:", id);

            setNombre("");
            setCategoria("");
            setPrecio("");
            setStock("");
        } catch (err) {
            console.error("Error al crear producto", err);
            setError("No se pudo guardar el producto.");
        }
    };

    return (
        <div>
            <h1>Ingresar Productos</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={guardar}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Categoria"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Precio"
                    min="0"
                    step="0.01" 
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Stock"
                    min="0"
                    step="1" 
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                />

                <button type="submit">Crear</button>
            </form>
        </div>
    );
};