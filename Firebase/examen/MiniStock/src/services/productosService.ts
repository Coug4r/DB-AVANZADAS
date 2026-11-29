import {
    collection,
    addDoc,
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

