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
    startAfter
} from 'firebase/firestore';

import { db } from '../firebase';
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

//Crear la colecion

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
        console.log("Producto creado: ", docRef.id)
    } catch (error) {
        console.log("Error: " + error)
    }
}

export const escucharProductos = (
    callback: (productos: Producto[]) => void
) => {
    const productosRef = collection(db, "productos");

    const unsubscribe = onSnapshot(productosRef, (querySnapshot) => {
        const productos = querySnapshot.docs.map((documento) => ({
            id: documento.id,
            ...documento.data()
        })) as Producto[];

        callback(productos);
    }, (error) => {
        console.log("Error al escuchar productos: ", error);
    });

    return unsubscribe;
}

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
}

export const eliminarProducto = async (id: string) => {
    const productoRef = doc(db, "productos", id);

    await deleteDoc(productoRef);
}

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
}

export const obtenerProductoPaginados = async (ultimoDocumento?: QueryDocumentSnapshot<DocumentData>) => {
    let consulta;
    if (ultimoDocumento) {
        consulta = query(collection(db, "productos"), orderBy("precio", "asc"), startAfter(ultimoDocumento),
            limit(5))
    } else {
        consulta = query(collection(db, "productos"), orderBy("precio", "asc"), limit(5))
    }

    const snapshot = await getDocs(consulta);

    const productos = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    })) as Producto[];

    const nuevoUltimoDocumento = snapshot.docs[snapshot.docs.length - 1];

    return { productos, ultimoDocumento: nuevoUltimoDocumento };
}