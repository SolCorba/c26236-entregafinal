//⚠️PROVISORIO: un array, que luego se reemplazará por archivo JSON y petición HTTP
import { productos } from "./productos.js";

import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarProductos = () => {
    const contenedor = document.getElementById("contenedor-cards");
    contenedor.classList.add("contenedor-cards");

    productos.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("cards", "bg-primary");

        const imgTarjeta = document.createElement("img");
        imgTarjeta.src = `./assets/img/${producto.imagen}`;
        imgTarjeta.alt = producto.nombre;

        const tituloTarjeta = document.createElement("h2");
        tituloTarjeta.textContent = producto.nombre;

        const precioTarjeta = document.createElement("p");
        precioTarjeta.textContent = `$${producto.precio.toLocaleString(`es-AR`, {minimumFractionDigits: 2})}`;

        const botonTarjeta = document.createElement("button");
        botonTarjeta.textContent = "Agregar al carrito";
        botonTarjeta.classList.add("btn");
        botonTarjeta.addEventListener("click", () => {
            agregarAlCarrito(producto);
        });

        tarjeta.appendChild(imgTarjeta);
        tarjeta.appendChild(tituloTarjeta);
        tarjeta.appendChild(precioTarjeta);
        tarjeta.appendChild(botonTarjeta);

        contenedor.appendChild(tarjeta);
    });
};

/*
El evento "DOMContentLoaded" sirve para que no intentemos acceder a un nodo 
HTML con el código js antes que el navegador lo cree:
Por ejemplo: que no lea un getElementById cuando aún no existe ese id.
*/
document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
});