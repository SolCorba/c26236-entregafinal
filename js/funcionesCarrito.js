import { guardarCarrito, obtenerCarrito, vaciarCarritoStorage } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
    //usamor la función que pide el carrito al localStorage
    const carrito = obtenerCarrito();
    carrito.push(producto);

    //usamos la función que guarda el carrito en el localStorage
    guardarCarrito(carrito);

    //usamos la función UI que actualiza el número en carrito
    actualizarContador(carrito);
    mostrarMensaje("Producto agregado 🎉");
};

export const eliminarProducto = (indice) => {
    //usamos la función que pide el carrito al localStorage
    const carrito = obtenerCarrito();
    carrito.splice(indice, 1);

    //actualizamos el carrito en el localStorage
    guardarCarrito(carrito);

    //actualizamos el contador
    actualizarContador(carrito);
    mostrarMensaje("Producto eliminado ✅");
};

export const vaciarCarrito = () => {
    const confirmacion = confirm("¿Estás seguro de vaciar el carrito?");
    if (confirmacion){
        vaciarCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("Carrito vaciado");
        return;
    }
};