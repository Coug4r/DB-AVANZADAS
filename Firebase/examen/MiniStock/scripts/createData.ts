
import { db } from "../src/firebase";
import { collection, addDoc } from "firebase/firestore";

const productos = [
    // TECNOLOGÍA
    {
        nombre: "Laptop Lenovo IdeaPad",
        categoria: "Tecnología",
        precio: 750,
        stock: 12,
        proveedor: { nombre: "TechSolutions", ciudad: "Loja" }
    },
    {
        nombre: "Mouse Logitech M170",
        categoria: "Tecnología",
        precio: 15,
        stock: 25,
        proveedor: { nombre: "CompuCenter", ciudad: "Quito" }
    },
    {
        nombre: "Teclado Mecánico Redragon",
        categoria: "Tecnología",
        precio: 55,
        stock: 10,
        proveedor: { nombre: "GamerStore", ciudad: "Guayaquil" }
    },
    {
        nombre: "Monitor Samsung 24 pulgadas",
        categoria: "Tecnología",
        precio: 180,
        stock: 8,
        proveedor: { nombre: "TechSolutions", ciudad: "Loja" }
    },
    {
        nombre: "Disco SSD Kingston 1TB",
        categoria: "Tecnología",
        precio: 85,
        stock: 0,
        proveedor: { nombre: "CompuCenter", ciudad: "Quito" }
    },
    {
        nombre: "Memoria RAM DDR4 16GB",
        categoria: "Tecnología",
        precio: 45,
        stock: 15,
        proveedor: { nombre: "HardwarePro", ciudad: "Cuenca" }
    },

    // ACCESORIOS
    {
        nombre: "Cable HDMI 2 metros",
        categoria: "Accesorios",
        precio: 8,
        stock: 30,
        proveedor: { nombre: "ElectroMax", ciudad: "Loja" }
    },
    {
        nombre: "Hub USB-C 6 en 1",
        categoria: "Accesorios",
        precio: 32,
        stock: 12,
        proveedor: { nombre: "CompuCenter", ciudad: "Quito" }
    },
    {
        nombre: "Mousepad Gamer XL",
        categoria: "Accesorios",
        precio: 18,
        stock: 20,
        proveedor: { nombre: "GamerStore", ciudad: "Guayaquil" }
    },
    {
        nombre: "Soporte para Laptop",
        categoria: "Accesorios",
        precio: 25,
        stock: 0,
        proveedor: { nombre: "ElectroMax", ciudad: "Loja" }
    },
    {
        nombre: "Cargador USB-C 65W",
        categoria: "Accesorios",
        precio: 28,
        stock: 14,
        proveedor: { nombre: "HardwarePro", ciudad: "Cuenca" }
    },

    // OFICINA
    {
        nombre: "Silla Ergonómica",
        categoria: "Oficina",
        precio: 210,
        stock: 5,
        proveedor: { nombre: "OfficePlus", ciudad: "Quito" }
    },
    {
        nombre: "Escritorio de Oficina",
        categoria: "Oficina",
        precio: 150,
        stock: 7,
        proveedor: { nombre: "OfficePlus", ciudad: "Quito" }
    },
    {
        nombre: "Lámpara LED de Escritorio",
        categoria: "Oficina",
        precio: 22,
        stock: 18,
        proveedor: { nombre: "ElectroMax", ciudad: "Loja" }
    },
    {
        nombre: "Calculadora Científica Casio",
        categoria: "Oficina",
        precio: 25,
        stock: 0,
        proveedor: { nombre: "PapeleriaCentral", ciudad: "Cuenca" }
    },
    {
        nombre: "Organizador de Escritorio",
        categoria: "Oficina",
        precio: 12,
        stock: 22,
        proveedor: { nombre: "PapeleriaCentral", ciudad: "Cuenca" }
    },

    // AUDIO Y VIDEO
    {
        nombre: "Audífonos Bluetooth JBL",
        categoria: "Audio y Video",
        precio: 65,
        stock: 9,
        proveedor: { nombre: "AudioTech", ciudad: "Guayaquil" }
    },
    {
        nombre: "Micrófono USB Condensador",
        categoria: "Audio y Video",
        precio: 55,
        stock: 6,
        proveedor: { nombre: "AudioTech", ciudad: "Guayaquil" }
    },
    {
        nombre: "Parlante Bluetooth Portátil",
        categoria: "Audio y Video",
        precio: 40,
        stock: 13,
        proveedor: { nombre: "ElectroMax", ciudad: "Loja" }
    },
    {
        nombre: "Webcam Full HD",
        categoria: "Audio y Video",
        precio: 45,
        stock: 0,
        proveedor: { nombre: "TechSolutions", ciudad: "Loja" }
    },
    {
        nombre: "Aro de Luz LED",
        categoria: "Audio y Video",
        precio: 24,
        stock: 16,
        proveedor: { nombre: "AudioTech", ciudad: "Guayaquil" }
    },
];

const generarProductos = async () => {
    try {
        console.log("Iniciando generación de productos...");

        const coleccion = collection(db, "productos");

        for (const producto of productos) {
            const documento = await addDoc(coleccion, producto);

            console.log(
                `Producto agregado: ${producto.nombre} (${producto.categoria}) - ID: ${documento.id}`
            );
        }

        console.log(
            `\nProceso finalizado: ${productos.length} productos agregados.`
        );

    } catch (error) {
        console.error("Error al generar productos:", error);
    }
};

generarProductos();
