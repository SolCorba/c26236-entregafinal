import { obtenerCarrito } from "./storage.js"
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const contenedor = document.getElementById("contenedor-carrito");
    const divAcciones = document.getElementById("acciones-carrito");

    //estas líneas limpian lso contenedores antes de renderizar tarjetas y botones
    contenedor.innerHTML = "";
    divAcciones.innerHTML = "";
}