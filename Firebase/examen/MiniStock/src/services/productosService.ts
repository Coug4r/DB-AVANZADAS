
import {
    collection,
    addDoc,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    getDocs,
    limit,
    QueryDocumentSnapshot,
    type DocumentData,
    startAfter,
    endBefore,
    limitToLast
} from 'firebase/firestore';

import { db } from '../firebase';

export const TAMANO_PAGINA = 5;

export interface Proveedor {
    nombre: string,
    ciudad: string
}

export interface Producto {
    id: string,
    nombre: string,
    categoria: string,
    precio: number,
    stock: number
}

// Crear producto

export const guardarProducto = async (
    nombre: string,
    categoria: string,
    precio: number,
    stock: number,
    proveedor: Proveedor
) => {
    try {
        const docRef = await addDoc(collection(db, "productos"), {
            nombre,
            categoria,
            precio: Number(precio),
            stock: Number(stock),
            proveedor: {
                nombre: proveedor.nombre.trim(),
                ciudad: proveedor.ciudad.trim()
            }
        });

        console.log("Producto creado: ", docRef.id);
    } catch (error) {
        console.log("Error: " + error);
    }
};

// Escuchar productos en tiempo real

export const escucharProductos = (
    callback: (productos: Producto[]) => void
) => {
    const productosRef = collection(db, "productos");

    const unsubscribe = onSnapshot(
        productosRef,
        (querySnapshot) => {
            const productos = querySnapshot.docs.map((documento) => ({
                id: documento.id,
                ...documento.data()
            })) as Producto[];

            callback(productos);
        },
        (error) => {
            console.log("Error al escuchar productos: ", error);
        }
    );

    return unsubscribe;
};

// Actualizar producto

export const actualizarProducto = async (
    id: string,
    nombre: string,
    categoria: string,
    precio: number,
    stock: number,
    proveedor: Proveedor
) => {
    const productoRef = doc(db, "productos", id);

    await updateDoc(productoRef, {
        nombre,
        categoria,
        precio,
        stock,
        proveedor
    });
};

// Eliminar producto

export const eliminarProducto = async (id: string) => {
    const productoRef = doc(db, "productos", id);

    await deleteDoc(productoRef);
};

// Obtener productos disponibles

export const obtenerProductosDisponibles = async (): Promise<Producto[]> => {
    const consulta = query(
        collection(db, "productos"),
        where("categoria", "==", "Tecnología"),
        where("stock", ">", 0),
        orderBy("stock", "asc")
    );

    const querySnapshot = await getDocs(consulta);

    const productos = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
    })) as Producto[];

    return productos;
};

// Obtener primera página o siguiente página

export const obtenerProductoPaginados = async (
    ultimoDocumento?: QueryDocumentSnapshot<DocumentData>
) => {
    let consulta;

    if (ultimoDocumento) {
        consulta = query(
            collection(db, "productos"),
            orderBy("precio", "asc"),
            startAfter(ultimoDocumento),
            limit(TAMANO_PAGINA)
        );
    } else {
        consulta = query(
            collection(db, "productos"),
            orderBy("precio", "asc"),
            limit(TAMANO_PAGINA)
        );
    }

    const snapshot = await getDocs(consulta);

    const productos = snapshot.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
    })) as Producto[];

    return {
        productos,
        primerDocumento: snapshot.docs[0] ?? null,
        ultimoDocumento: snapshot.docs[snapshot.docs.length - 1] ?? null
    };
};

// Obtener página anterior

export const obtenerPaginaAnterior = async (
    primerDocumento: QueryDocumentSnapshot<DocumentData>,
    tamanoPagina: number
) => {
    const consulta = query(
        collection(db, "productos"),
        orderBy("precio", "asc"),
        endBefore(primerDocumento),
        limitToLast(tamanoPagina)
    );

    const snapshot = await getDocs(consulta);

    const productos = snapshot.docs.map(documento => ({
        id: documento.id,
        ...documento.data()
    })) as Producto[];

    return {
        productos,
        primerDocumento: snapshot.docs[0] ?? null,
        ultimoDocumento: snapshot.docs[snapshot.docs.length - 1] ?? null
    };
};
