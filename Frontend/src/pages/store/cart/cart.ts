import type { cartItem } from "../../../types/cartItem";
import type { DetallePedido, Pedido } from "../../../types/pedido";
import type { User } from "../../../types/user";
import { getPedidosPorId } from "../../client/orders/pedidos";
import { aumentarStock } from "../home/home";

cargarCarrito();

const btnCancelar = document.getElementById("btnCancelar");
const botonComprar = document.getElementById("botonComprar");
const overlay = document.getElementById("overlay");

botonComprar?.addEventListener("click", () => {
    overlay!.style.display = "flex";
});

btnCancelar?.addEventListener("click", () => {
    overlay!.style.display = "none";
});

const form = document.querySelector<HTMLFormElement>("#formPedido");
form?.addEventListener("submit", (event: SubmitEvent) => crearPedido(event));


async function crearPedido(event: Event) {
    event?.preventDefault();
    const data = localStorage.getItem("cartItems");
    let carrito: cartItem[] = [];

    try {
        if (data != null) {
            carrito = JSON.parse(data) as cartItem[];
            if (carrito.length > 0) {

                const select = form!.querySelector(".formaPago") as HTMLSelectElement;
                const formData = new FormData(form!);
                const nombre = formData.get("nombre") as string;
                const direccion = formData.get("direccion") as string;
                const telefono = formData.get("telefono") as string;
                const formaPago = select.value;

                let detalles: DetallePedido[] = [];
                const usuario = JSON.parse(localStorage.getItem("userData")!) as User;

                const pedidos = await getPedidosPorId(usuario.id!);
                const id: number = pedidos.length + 1;
                let total = 0;

                for (const item of carrito) {
                    const detalle: DetallePedido = {
                        cantidad: item.cantidad,
                        producto: item.producto,
                        subtotal: item.producto.precio * item.cantidad,
                    };
                    total += detalle.subtotal;
                    detalles.push(detalle);
                }

                let pedido: Pedido = {
                    id: id,
                    nombre: nombre,
                    direccion: direccion,
                    telefono: telefono,
                    fecha: new Date().toISOString(),
                    estado: "PENDIENTE",
                    total: total,
                    formaPago: formaPago,
                    detalles: detalles,
                    usuarioDto: usuario,
                };

                let pedidosGeneral = await getPedidosGeneral();
                pedidosGeneral.push(pedido);
                localStorage.setItem("pedidosGeneral", JSON.stringify(pedidosGeneral));

                pedidos.push(pedido);
                localStorage.removeItem("cartItems");

                const accionesModal = form!.querySelector(".accionesModal");
                const backup = accionesModal?.innerHTML;

                accionesModal!.innerHTML = `<div class="toast" id="toast">Pedido confirmado con exito!</div>`;

                setTimeout(() => {
                    if (accionesModal && backup) {
                        accionesModal.innerHTML = backup;
                        overlay!.style.display = "none";
                        localStorage.removeItem("cartItems");
                        cargarCarrito();
                    }
                }, 2000);
            }
        }
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
}


export async function getPedidosGeneral(): Promise<Pedido[]> {
    const data = localStorage.getItem("pedidosGeneral");
    let pedidos;
    if (data === null) {
        const res = await fetch("/data/pedidos.json");
        pedidos = await res.json() as Pedido[];
        localStorage.setItem("pedidosGeneral", JSON.stringify(pedidos));
    } else {
        pedidos = JSON.parse(data) as Pedido[];
    }
    return pedidos;
}


function cargarCarrito() {
    const cartList = document.getElementById("cartList");
    const total = document.getElementById("total") as HTMLTitleElement;

    // Limpiar siempre antes de renderizar
    cartList!.innerHTML = "";

    const data = localStorage.getItem("cartItems");
    let carrito: cartItem[] = [];

    if (data != null) {
        carrito = JSON.parse(data) as cartItem[];
    }

    if (carrito.length === 0) {
        total.textContent = "Carrito vacío!";
        cartList!.innerHTML = `
            <div class="carritoVacio">
                <p>No tenés productos en el carrito.</p>
                <a href="../home/home.html" class="btnVolverTienda">Volver a la tienda</a>
            </div>
        `;
        return;
    }

    let suma = 0;

    for (const item of carrito) {
        const cartItemEl = document.createElement("div");
        cartItemEl.className = "cartItem";

        cartItemEl.innerHTML = `
            <img src="${item.producto.imagen}" alt="${item.producto.descripcion}">

            <div class="cartItemInfo">
                <h3>${item.producto.nombre}</h3>
                <p>$${item.producto.precio} por unidad</p>
            </div>

            <div class="cantidadCarrito">
                <button class="btnMenosCart" type="button">-</button>
                <span class="cantidadItem">${item.cantidad}</span>
                <button class="btnMasCart" type="button">+</button>
            </div>

            <span class="cartItemPrecio">Subtotal: $${item.producto.precio * item.cantidad}</span>

            <button class="btnEliminar" type="button">✕</button>
        `;

        // ✅ FHU-05 criterio 2: botón "+"
        cartItemEl.querySelector(".btnMasCart")?.addEventListener("click", () => {
            const stockDisponible = item.producto.stock;
            if (item.cantidad < item.cantidad + stockDisponible) {
                // Verificar contra el stock real en localStorage
                const catalogoData = localStorage.getItem("catalogo");
                if (catalogoData) {
                    const productos = JSON.parse(catalogoData);
                    const prod = productos.find((p: any) => p.id === item.producto.id);
                    if (prod && prod.stock > 0) {
                        item.cantidad++;
                        prod.stock--;
                        if (prod.stock <= 0) prod.disponible = false;
                        localStorage.setItem("catalogo", JSON.stringify(productos));
                        localStorage.setItem("cartItems", JSON.stringify(carrito));
                        cargarCarrito();
                    }
                }
            }
        });

        // ✅ FHU-05 criterio 2: botón "-"
        cartItemEl.querySelector(".btnMenosCart")?.addEventListener("click", () => {
            if (item.cantidad > 1) {
                item.cantidad--;
                aumentarStock(item.producto.id, 1);
                localStorage.setItem("cartItems", JSON.stringify(carrito));
                cargarCarrito();
            }
        });

        // Eliminar item del carrito
        cartItemEl.querySelector(".btnEliminar")?.addEventListener("click", () => {
            carrito = carrito.filter(p => p.producto.id !== item.producto.id);
            aumentarStock(item.producto.id, item.cantidad);
            localStorage.setItem("cartItems", JSON.stringify(carrito));
            cargarCarrito();
        });

        cartList?.appendChild(cartItemEl);
        suma += item.producto.precio * item.cantidad;
    }

    total.textContent = "Total: $" + suma;
}