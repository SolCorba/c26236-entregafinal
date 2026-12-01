import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarProductos = () => {
    const contenedor = document.getElementById("contenedor-cards");
    contenedor.classList.add("contenedor-cards");

    fetch("./data/productos.json")
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            data.forEach((producto) => {
                const tarjeta = document.createElement("article");
                tarjeta.classList.add("cards", "bg-primary");

                const img = document.createElement("img");
                img.src = `./assets/img/${producto.imagen}`;
                img.alt = producto.nombre;

                const titulo = document.createElement("h2");
                titulo.textContent = producto.nombre;

                const precio = document.createElement("p");
                precio.textContent = `$${producto.precio.toLocaleString(`es-AR`, {minimumFractionDigits: 2})}`;

                const boton = document.createElement("button");
                boton.textContent = "Agregar al carrito";
                boton.classList.add("btn");
                boton.addEventListener("click", () => {
                    agregarAlCarrito(producto);
                });

                tarjeta.appendChild(img);
                tarjeta.appendChild(titulo);
                tarjeta.appendChild(precio);
                tarjeta.appendChild(boton);

                contenedor.appendChild(tarjeta);

            });
        })
        .catch((error) => {
            console.log(error);           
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