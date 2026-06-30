import type { Pedido } from "../../../types/pedido";
import type { User } from "../../../types/user";


document.addEventListener("DOMContentLoaded", cargarPedidos);

const overlay = document.getElementById("overlay")


async function cargarPedidos() {

    let usuario;
    const data = localStorage.getItem("userData");
    if (data != null) {
        usuario = JSON.parse(data) as User;
    }

    const pedidos = await getPedidosPorId(usuario!.id!)

    const pedidosPanel = document.querySelector(".pedidosPanel")
    const pedidosheader = document.getElementById("cantidadPedidos")
    pedidosheader!.textContent = (pedidos.length) + " pedidos"


    if (pedidos.length >= 1) {
        for (const p of pedidos) {

            const pedidoCard = getPedidoCard(p)
            pedidosPanel?.appendChild(pedidoCard)

        }
    } else {

        const pedidosVacio = document.createElement("div")
        pedidosVacio.className = "pedidosVacio"
        pedidosVacio.innerHTML = `
                <p>Todavía no hiciste ningún pedido </p>
            `
        pedidosPanel?.appendChild(pedidosVacio)


    }



}

export function getPedidoCard(pedido: Pedido): HTMLDivElement {

    const pedidoCard = document.createElement("div");
    pedidoCard.className = "pedido";

    pedidoCard.innerHTML = `
    
                <div class="pedidoCabecera">
                    <div class="pedidoMeta">
                        <span class="pedidoNumero">Pedido #${pedido.id}</span>
                        <span class="pedidoFecha">${pedido.fecha}</span>
                    </div>
                    
                </div>

                <div class="pedidoItems">
                    
                </div>

                <div class="pedidoPie">
                    <span class="pedidoTotal">Total: <span>$${pedido.total}</span></span>
                    <button class="btnDetalle">Ver detalle</button>
                </div>

    `;

    const pedidoItems = pedidoCard.querySelector(".pedidoItems")
    const cabecera = pedidoCard.querySelector(".pedidoCabecera")

    for (const d of pedido.detalles) {

        const pedidoItem = document.createElement("div")
        pedidoItem.className = "pedidoItem"
        pedidoItem.innerHTML = `
                    
                        <img src="${d.producto.imagen}" alt="${d.producto.descripcion}">
                        <div class="pedidoItemInfo">
                            <h4>${d.producto.nombre}</h4>
                            <p>x${d.cantidad}</p>
                        </div>
                        <span class="pedidoItemPrecio">$` + d.cantidad * d.producto.precio + `</span>
                    
        `
        pedidoItems?.appendChild(pedidoItem);


    }

    const estado = document.createElement("span")

    switch (pedido.estado) {

        case "PENDIENTE":
            estado.className = "badge pendiente"
            estado.textContent = "Pendiente"
            break;

        case "CONFIRMADO":
            estado.className = "badge confirmado"
            estado.textContent = "Confirmado"
            break;

        case "TERMINADO":
            estado.className = "badge terminado"
            estado.textContent = "Terminado"
            break;

        case "CANCELADO":
            estado.className = "badge cancelado"
            estado.textContent = "Cancelado"
            break;

    }

    const btnDetalle = pedidoCard.querySelector(".btnDetalle")

    btnDetalle?.addEventListener("click", () => {
        overlay!.style.display = "flex"
        cargarOverlay(pedido)

    });


    cabecera?.appendChild(estado)
    return pedidoCard;


}


async function cargarOverlay(pedido: Pedido) {

    const modalDetalle = document.querySelector(".modalDetalle")
    modalDetalle!.innerHTML = `
    <div class="modalTop">
                    <h2 id="modalNumero">Pedido #${pedido.id }</h2>
                    <button class="btnCerrarModal" id="btnCerrar">✕</button>
                </div>
                <p class="modalFecha" id="modalFecha">${pedido.fecha}</p>
                <span class="" id="modalBadge"></span> 

                <hr class="modalDivider">

                <div class="modalInfoGrid">
                    <div class="modalInfoItem">
                        <div class="label">Nombre</div>
                        <div class="value" id="modalNombre">${pedido.nombre}</div>
                    </div>
                    <div class="modalInfoItem">
                        <div class="label">Teléfono</div>
                        <div class="value" id="modalTelefono">${pedido.telefono}</div>
                    </div>
                    <div class="modalInfoItem full">
                        <div class="label">Dirección</div>
                        <div class="value" id="modalDireccion">${pedido.direccion}</div>
                    </div>
                    <div class="modalInfoItem">
                        <div class="label">Pago</div>
                        <div class="value" id="modalPago">${pedido.formaPago}</div> 
                    </div>
                </div>

                <hr class="modalDivider">

                <div id="modalItems">
                    
                </div>

                <hr class="modalDivider">

                <div class="modalTotalRow">
                    <span>Total</span>
                    <span id="modalTotal">$${pedido.total}</span>
                </div>

                <div class="modalFooter">
                    <button class="btnModalSecundario" id="btnCerrar2">Cerrar</button>
                    
                </div>
    `

    const estado = document.getElementById("modalBadge")

    switch (pedido.estado) {

        case "PENDIENTE":
            estado!.className = "badge pendiente"
            estado!.textContent = "Pendiente"
            break;

        case "CONFIRMADO":
            estado!.className = "badge confirmado"
            estado!.textContent = "Confirmado"
            break;

        case "TERMINADO":
            estado!.className = "badge terminado"
            estado!.textContent = "Terminado"
            break;

        case "CANCELADO":
            estado!.className = "badge cancelado"
            estado!.textContent = "Cancelado"
            break;

    }

    const modalItems = document.getElementById("modalItems")

    for (const detalle of pedido.detalles) {
        const modalItem = document.createElement("div")
        modalItem.className="modalItem"

        modalItem.innerHTML = `
                        <div>
                            <div class="modalItemNombre">${detalle.producto.nombre}</div>
                            <div class="modalItemCant">x${detalle.cantidad}</div>
                        </div>
                        <span class="modalItemPrecio">$${detalle.subtotal}</span>
                        `

                        

        modalItems?.appendChild(modalItem)
    }

const botonesCerrar = document.querySelectorAll(".btnCerrarModal")
botonesCerrar!.forEach(boton => {
    boton.addEventListener("click", () => {
        overlay!.style.display = "none"
    });
});

const botonCerrar2 = document.querySelector(".btnModalSecundario")

    botonCerrar2!.addEventListener("click", () => {
        overlay!.style.display = "none"
    });

}

// ✅ FIX FHU-06: guarda el array COMPLETO en pedidosGeneral, 
// filtra solo para el retorno sin tocar localStorage
export async function getPedidosPorId(id: number): Promise<Pedido[]> {
    const data = localStorage.getItem("pedidosGeneral");
    let pedidos: Pedido[];

    if (data === null) {
        const res = await fetch("/data/pedidos.json");
        pedidos = await res.json() as Pedido[];
        // ✅ Guardar el array COMPLETO sin filtrar
        localStorage.setItem("pedidosGeneral", JSON.stringify(pedidos));
    } else {
        pedidos = JSON.parse(data) as Pedido[];
    }

    // Filtrar solo para el retorno, sin pisar pedidosGeneral
    return pedidos.filter(p => p.usuarioDto.id === id);
}