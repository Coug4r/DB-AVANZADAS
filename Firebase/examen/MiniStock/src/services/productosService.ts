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
} from 'firebase/firestore';

import { db } from '../firebase';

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
    stock: number
) => {
    try {
        const docRef = await addDoc(collection(db, "productos"), {
            nombre,
            categoria,
            precio: Number(precio),
            stock: Number(stock),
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
    stock: number
) => {
    const productoRef = doc(db, "productos", id);

    await updateDoc(productoRef, {
        nombre,
        categoria,
        precio,
        stock
    });
}