import { obtenerCarrito } from "./storage.js"
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const contenedor = document.getElementById("contenedor-carrito");
    const divAcciones = document.getElementById("acciones-carrito");

    //estas líneas limpian los contenedores antes de renderizar tarjetas y botones
    contenedor.innerHTML = "";
    divAcciones.innerHTML = "";

    //Si no hay productos en el carrito:
    if (!carrito.length) {
        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = "El carrito está vacío ☹️";

        contenedor.appendChild(mensaje);
        
        //El return corta por completo la función "renderizarCaarrito"
        return;
    }

    //Si hay productos en el carrito:
    carrito.forEach((producto, index) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("cards", "bg-primary");
        
        const img = document.createElement("img");
        img.src = `../assets/img/${producto.imagen}`;
        img.alt = producto.nombre;
        
        const titulo = document.createElement("h2");
        titulo.textContent = producto.nombre;
        
        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio.toLocaleString(`es-AR`, {minimumFractionDigits: 2})}`;
        
        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn", "btn-eliminar-carrito");
        btnEliminar.textContent = "🗑️";
        
        btnEliminar.addEventListener("click", () => {
            //Se borra como dato y del storage pero no del DOM
            eliminarProducto(index);
            //Resetea las tarjetas del DOM
            renderizarCarrito();
        });

        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(btnEliminar);

        contenedor.appendChild(tarjeta);
    });

    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("btn", "btn-vaciar-carrito");
    btnVaciar.textContent = "Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        //Resetea las tarjetas del DOM
        renderizarCarrito();
    });

    divAcciones.appendChild(btnVaciar);

};

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito();
});