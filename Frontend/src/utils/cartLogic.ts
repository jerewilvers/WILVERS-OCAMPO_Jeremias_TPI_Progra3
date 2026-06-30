import type { cartItem } from "../types/cartItem";




export function cargarCarrito() {



    const data = localStorage.getItem("cartItems");
    const cartList = document.getElementById("cartList")
    const totalCarrito = document.getElementById("total") as HTMLHeadingElement
    const botonComprar = document.getElementById("botonComprar") as HTMLButtonElement

    botonComprar.addEventListener("click", () => {
        alert("Compra realizada con exito!")
        localStorage.clear();
        cargarCarrito();
    });

    if (!cartList) return;




    cartList.innerHTML = "";

    if (data != null) {

        const carrito = JSON.parse(data) as cartItem[];

        for (const p of carrito) {

            const producto = getProductCard(p);
            cartList?.appendChild(producto);
        }

        if (carrito.length > 0 ) {
            totalCarrito.textContent = "Costo total: "+calcularTotal()+"$"
        } else {
            botonComprar.disabled =true;
            botonComprar.style.cursor = "default"
            totalCarrito.textContent = "Tu carrito esta vacio!"
        }

    }else{
        botonComprar.disabled =true;
        totalCarrito.textContent = "Tu carrito esta vacio!"
    }

}

function quitarDelCarrito(item: cartItem) {


    const data = localStorage.getItem("cartItems");


    if (data != null) {

        let carrito = JSON.parse(data) as cartItem[]
        const itemExiste = carrito.find(i => i.producto.id === item.producto.id)
        if (itemExiste) {
            if (itemExiste.cantidad > 1) {
                itemExiste.cantidad--;
            } else {
                carrito = carrito.filter(i => i.producto.id != itemExiste.producto.id);
            }
        }

        localStorage.setItem("cartItems", JSON.stringify(carrito));
    }

    cargarCarrito();
}

function getProductCard(p: cartItem): HTMLElement {
    const producto = document.createElement("div")
    producto.className = "producto-card"
    producto.innerHTML =
        "<h3>" + p.producto.nombre + "</h3>" +
        "<p>Precio: " + p.producto.precio + "</p>" +
        "<p>Descripcion: " + p.producto.descripcion + "</p>" +
        "<p>Cantidad: " + p.cantidad + "</p>"

    const boton = document.createElement('button')
    boton.textContent = "Quitar del carrito"
    boton.addEventListener("click", () => {
        quitarDelCarrito(p);
        alert(p.producto.nombre + "  eliminado/a del carrito")
        
    });

    producto.appendChild(boton)

    return producto;
}

function calcularTotal(): number {
    let total = 0;
    const data = localStorage.getItem("cartItems");
    if (data != null) {
        let carrito = JSON.parse(data) as cartItem[]
        total = carrito.reduce((t, n) => t + n.producto.precio * n.cantidad, 0)
        return total;
    }
    return total;
}