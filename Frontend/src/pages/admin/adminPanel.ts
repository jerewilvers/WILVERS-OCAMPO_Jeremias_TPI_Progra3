import { CerrarSesion } from "../../utils/auth";
import type { Pedido } from "../../types/pedido";
import type { ICategory } from "../../types/category";
import type { Product } from "../../types/product";
import type { User } from "../../types/user";

// ✅ Guard de rol: si no es ADMIN, redirige al login
const _userData = localStorage.getItem("userData");
if (!_userData || JSON.parse(_userData).rol !== "ADMIN") {
    window.location.href = "/src/pages/auth/login/login.html";
}

let categorias: ICategory[] = [];
let usuarios: User[] = [];
let pedidos: Pedido[] = [];
let productos: Product[] = [];

const overlay = document.getElementById("overlay");
const overlayCRUD = document.getElementById("overlayCRUD");

addEventListener("DOMContentLoaded", init);

async function init() {
    // ✅ Fix timing: esperar que cargarDashboard termine antes de renderizar tablas
    await cargarDashboard();

    cargarProductos();
    cargarCategorias();
    cargarPedidos();

    mostrarPagina("pageDashboard");

    const btnLogout = document.getElementById("btnLogout") as HTMLButtonElement;
    btnLogout?.addEventListener("click", CerrarSesion);

    document.querySelectorAll('.sideBar button').forEach((btn, i) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sideBar button').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            const paginas = ['pageDashboard', 'pageCategorias', 'pageProductos', 'pagePedidos'];
            mostrarPagina(paginas[i]);
        });
    });

    // Botones crear
    document.getElementById("btnCrearCategoria")?.addEventListener("click", () => abrirModalCategoria());
    document.getElementById("btnCrearProducto")?.addEventListener("click", () => abrirModalProducto());

    // Cerrar overlay CRUD al hacer click fuera del modal
    overlayCRUD?.addEventListener("click", (e) => {
        if (e.target === overlayCRUD) cerrarModalCRUD();
    });
}

// ─────────────────────────────────────────────
//  DASHBOARD
// ─────────────────────────────────────────────

async function cargarDashboard() {
    const tarjetaCategorias = document.getElementById("tarjetaCategorias");
    const tarjetaProductos = document.getElementById("tarjetaProductos");
    const tarjetaUsuarios = document.getElementById("tarjetaUsuarios");
    const tarjetaPedidos = document.getElementById("tarjetaPedidos");

    let data = localStorage.getItem("categorias");
    if (data != null) {
        categorias = JSON.parse(data) as ICategory[];
    } else {
        const res = await fetch("/data/categorias.json");
        categorias = await res.json() as ICategory[];
        localStorage.setItem("categorias", JSON.stringify(categorias));
    }
    tarjetaCategorias!.querySelector('span')!.textContent = categorias.length + " categorias disponibles";

    data = localStorage.getItem("catalogo");
    if (data != null) {
        productos = JSON.parse(data) as Product[];
    } else {
        const res = await fetch("/data/productos.json");
        productos = await res.json() as Product[];
        localStorage.setItem("catalogo", JSON.stringify(productos));
    }
    tarjetaProductos!.querySelector('span')!.textContent = productos.length + " productos listados";

    data = localStorage.getItem("users");
    if (data != null) {
        usuarios = JSON.parse(data) as User[];
        tarjetaUsuarios!.querySelector('span')!.textContent = (usuarios.length - 1) + " usuarios registrados";
    }

    data = localStorage.getItem("pedidosGeneral");
    if (data != null) {
        pedidos = JSON.parse(data) as Pedido[];
    } else {
        const res = await fetch("/data/pedidos.json");
        pedidos = await res.json() as Pedido[];
        localStorage.setItem("pedidosGeneral", JSON.stringify(pedidos));
    }
    tarjetaPedidos!.querySelector('span')!.textContent = pedidos.length + " pedidos realizados";

    document.querySelectorAll('.tarjeta button').forEach((btn, i) => {
        btn.addEventListener('click', () => {
            const paginas = ['categorias', 'productos', 'usuarios', 'pedidos'];
            cargarResumen(paginas[i]);
        });
    });
}

function cargarResumen(id: string) {
    const resumen = document.querySelector(".resumen");

    switch (id) {
        case "categorias": {
            resumen!.innerHTML = `<h2>Resumen de Categorias</h2><span>Lista de categorias:</span>`;
            for (const c of categorias) {
                const span = document.createElement("span");
                const aux = productos.filter(p => p.categoria.id === c.id);
                span.textContent = "Categoria: " + c.nombre + " | Cantidad de productos: " + aux.length;
                resumen?.appendChild(span);
            }
            break;
        }
        case "productos": {
            const aux = productos.filter(p => p.disponible === false);
            resumen!.innerHTML = `
                <h2>Resumen de Productos</h2>
                <span>Disponibilidad de los productos:</span>
                <span>Productos totales: ${productos.length}</span>
                <span>Productos disponibles: ${productos.length - aux.length}</span>
                <span>Productos no disponibles: ${aux.length}</span>
            `;
            break;
        }
        case "usuarios": {
            resumen!.innerHTML = `<h2>Resumen de usuarios</h2><span>Pedidos por usuario:</span>`;
            for (const u of usuarios.slice(1)) {
                const span = document.createElement("span");
                const aux = pedidos.filter(p => p.usuarioDto.id === u.id);
                span.textContent = "Usuario: " + u.nombre + " | Cantidad de pedidos: " + aux.length;
                resumen?.appendChild(span);
            }
            break;
        }
        case "pedidos": {
            let pendiente = 0, confirmado = 0, terminado = 0, cancelado = 0;
            for (const p of pedidos) {
                if (p.estado === "PENDIENTE") pendiente++;
                else if (p.estado === "CONFIRMADO") confirmado++;
                else if (p.estado === "TERMINADO") terminado++;
                else if (p.estado === "CANCELADO") cancelado++;
            }
            resumen!.innerHTML = `
                <h2>Resumen de pedidos</h2>
                <span>Pedidos por estado:</span>
                <span>Pedidos pendientes: ${pendiente}</span>
                <span>Pedidos confirmados: ${confirmado}</span>
                <span>Pedidos terminados: ${terminado}</span>
                <span>Pedidos cancelados: ${cancelado}</span>
            `;
            break;
        }
    }
}

// ─────────────────────────────────────────────
//  FHU-08 | CRUD CATEGORÍAS
// ─────────────────────────────────────────────

function cargarCategorias() {
    const tbody = document.querySelector(".tbodyCat");
    tbody!.innerHTML = "";

    for (const c of categorias) {
        const tr = document.createElement("tr");
        const cantProductos = productos.filter(p => p.categoria.id === c.id).length;

        tr.innerHTML = `
            <td>${c.id}</td>
            <td><img src="${c.imagen}" alt="${c.descripcion}"></td>
            <td>${c.nombre}</td>
            <td>${c.descripcion}</td>
            <td>${cantProductos}</td>
            <td class="tdAcciones">
                <button class="btnEditar">Editar</button>
                <button class="btnEliminarFila">Eliminar</button>
            </td>
        `;

        tr.querySelector(".btnEditar")?.addEventListener("click", () => abrirModalCategoria(c));
        tr.querySelector(".btnEliminarFila")?.addEventListener("click", () => eliminarCategoria(c.id));

        tbody?.appendChild(tr);
    }
}

function abrirModalCategoria(categoria?: ICategory) {
    const esEdicion = categoria !== undefined;
    const modalCRUD = document.querySelector(".modalCRUD") as HTMLElement;

    modalCRUD.innerHTML = `
        <div class="modalTop">
            <h2>${esEdicion ? "Editar categoría" : "Nueva categoría"}</h2>
            <button class="btnCerrarModal" id="btnCerrarCRUD">✕</button>
        </div>
        <form id="formCRUD" class="formCRUD">
            <label>Nombre *</label>
            <input type="text" name="nombre" value="${esEdicion ? categoria!.nombre : ""}" required>

            <label>Descripción *</label>
            <input type="text" name="descripcion" value="${esEdicion ? categoria!.descripcion : ""}" required>

            <label>Imagen (URL) *</label>
            <input type="text" name="imagen" value="${esEdicion ? categoria!.imagen : ""}" required>

            <div class="accionesModal">
                <button type="submit" class="btnConfirmar">${esEdicion ? "Guardar cambios" : "Crear"}</button>
                <button type="button" class="btnModalSecundario" id="btnCancelarCRUD">Cancelar</button>
            </div>
        </form>
    `;

    overlayCRUD!.style.display = "flex";

    document.getElementById("btnCerrarCRUD")?.addEventListener("click", cerrarModalCRUD);
    document.getElementById("btnCancelarCRUD")?.addEventListener("click", cerrarModalCRUD);

    document.getElementById("formCRUD")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const data = new FormData(form);

        const nombre = (data.get("nombre") as string).trim();
        const descripcion = (data.get("descripcion") as string).trim();
        const imagen = (data.get("imagen") as string).trim();

        if (esEdicion) {
            const idx = categorias.findIndex(c => c.id === categoria!.id);
            categorias[idx] = { ...categorias[idx], nombre, descripcion, imagen, eliminado: false };
        } else {
            const newId = categorias.length > 0 ? Math.max(...categorias.map(c => c.id)) + 1 : 1;
            categorias.push({ id: newId, nombre, descripcion, imagen, eliminado: false });
        }

        localStorage.setItem("categorias", JSON.stringify(categorias));
        cargarCategorias();
        cerrarModalCRUD();
    });
}

function eliminarCategoria(id: number) {
    const cat = categorias.find(c => c.id === id);
    if (!confirm(`¿Eliminar la categoría "${cat?.nombre}"? Esta acción no se puede deshacer.`)) return;

    categorias = categorias.filter(c => c.id !== id);
    localStorage.setItem("categorias", JSON.stringify(categorias));
    cargarCategorias();
}

// ─────────────────────────────────────────────
//  FHU-09 | CRUD PRODUCTOS
// ─────────────────────────────────────────────

function cargarProductos() {
    const tbody = document.querySelector(".tbodyProd");
    tbody!.innerHTML = "";

    for (const p of productos) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${p.id}</td>
            <td><img src="${p.imagen}" alt="${p.descripcion}"></td>
            <td>${p.nombre}</td>
            <td>${p.descripcion}</td>
            <td>$${p.precio}</td>
            <td>${p.categoria.nombre}</td>
            <td>${p.stock}</td>
            <td class="tdEstado"></td>
            <td class="tdAcciones">
                <button class="btnEditar">Editar</button>
                <button class="btnEliminarFila">Eliminar</button>
            </td>
        `;

        const estadoSpan = document.createElement("span");
        estadoSpan.className = "estado";
        if (p.disponible) {
            estadoSpan.textContent = "Disponible";
            estadoSpan.style.color = "#1e8e3e";
        } else {
            estadoSpan.textContent = "No disponible";
            estadoSpan.style.backgroundColor = "#f8cece";
            estadoSpan.style.color = "red";
        }
        tr.querySelector(".tdEstado")!.appendChild(estadoSpan);

        tr.querySelector(".btnEditar")?.addEventListener("click", () => abrirModalProducto(p));
        tr.querySelector(".btnEliminarFila")?.addEventListener("click", () => eliminarProducto(p.id));

        tbody?.appendChild(tr);
    }
}

function abrirModalProducto(producto?: Product) {
    const esEdicion = producto !== undefined;
    const modalCRUD = document.querySelector(".modalCRUD") as HTMLElement;

    const opcionesCategorias = categorias.map(c =>
        `<option value="${c.id}" ${esEdicion && producto!.categoria.id === c.id ? "selected" : ""}>${c.nombre}</option>`
    ).join("");

    modalCRUD.innerHTML = `
        <div class="modalTop">
            <h2>${esEdicion ? "Editar producto" : "Nuevo producto"}</h2>
            <button class="btnCerrarModal" id="btnCerrarCRUD">✕</button>
        </div>
        <form id="formCRUD" class="formCRUD">
            <label>Nombre *</label>
            <input type="text" name="nombre" value="${esEdicion ? producto!.nombre : ""}" required>

            <label>Descripción *</label>
            <input type="text" name="descripcion" value="${esEdicion ? producto!.descripcion : ""}" required>

            <label>Precio *</label>
            <input type="number" name="precio" min="0.01" step="0.01"
                   value="${esEdicion ? producto!.precio : ""}" required>

            <label>Stock *</label>
            <input type="number" name="stock" min="0"
                   value="${esEdicion ? producto!.stock : ""}" required>

            <label>Categoría *</label>
            <select name="categoriaId" required>
                <option value="">Seleccionar categoría...</option>
                ${opcionesCategorias}
            </select>

            <label>Imagen (URL) *</label>
            <input type="text" name="imagen" value="${esEdicion ? producto!.imagen : ""}" required>

            <label class="labelCheckbox">
                <input type="checkbox" name="disponible"
                       ${esEdicion && producto!.disponible ? "checked" : ""}> Disponible
            </label>

            <div class="accionesModal">
                <button type="submit" class="btnConfirmar">${esEdicion ? "Guardar cambios" : "Crear"}</button>
                <button type="button" class="btnModalSecundario" id="btnCancelarCRUD">Cancelar</button>
            </div>
        </form>
    `;

    overlayCRUD!.style.display = "flex";

    document.getElementById("btnCerrarCRUD")?.addEventListener("click", cerrarModalCRUD);
    document.getElementById("btnCancelarCRUD")?.addEventListener("click", cerrarModalCRUD);

    document.getElementById("formCRUD")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const data = new FormData(form);

        const precio = parseFloat(data.get("precio") as string);
        const stock = parseInt(data.get("stock") as string);
        const categoriaId = parseInt(data.get("categoriaId") as string);

        // Validaciones FHU-09 criterio 4
        if (isNaN(precio) || precio <= 0) {
            alert("El precio debe ser mayor a 0");
            return;
        }
        if (isNaN(stock) || stock < 0) {
            alert("El stock no puede ser negativo");
            return;
        }
        const categoriaSeleccionada = categorias.find(c => c.id === categoriaId);
        if (!categoriaSeleccionada) {
            alert("Seleccioná una categoría válida");
            return;
        }

        const disponible = data.get("disponible") === "on";
        const nombre = (data.get("nombre") as string).trim();
        const descripcion = (data.get("descripcion") as string).trim();
        const imagen = (data.get("imagen") as string).trim();

        if (esEdicion) {
            const idx = productos.findIndex(p => p.id === producto!.id);
            productos[idx] = {
                ...productos[idx],
                nombre,
                descripcion,
                precio,
                stock,
                categoria: categoriaSeleccionada,
                imagen,
                disponible,
            };
        } else {
            const newId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
            productos.push({
                id: newId,
                nombre,
                descripcion,
                precio,
                stock,
                categoria: categoriaSeleccionada,
                imagen,
                disponible,
                eliminado: false,
            });
        }

        localStorage.setItem("catalogo", JSON.stringify(productos));
        cargarProductos();
        cerrarModalCRUD();
    });
}

function eliminarProducto(id: number) {
    const prod = productos.find(p => p.id === id);
    if (!confirm(`¿Eliminar el producto "${prod?.nombre}"? Esta acción no se puede deshacer.`)) return;

    productos = productos.filter(p => p.id !== id);
    localStorage.setItem("catalogo", JSON.stringify(productos));
    cargarProductos();
}

// ─────────────────────────────────────────────
//  FHU-10 | GESTIÓN DE PEDIDOS (ADMIN)
// ─────────────────────────────────────────────

function cargarPedidos() {
    const contenedorPedidos = document.querySelector(".pedidos");
    contenedorPedidos!.innerHTML = "";

    // ✅ FHU-10 criterio 6: ordenar por fecha, más recientes primero
    const pedidosOrdenados = [...pedidos].sort(
        (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );

    const pedidosheader = document.getElementById("cantidadPedidos");
    pedidosheader!.textContent = pedidosOrdenados.length + " pedidos";

    for (const p of pedidosOrdenados) {
        const pedidoCard = getPedidoCard(p);
        contenedorPedidos?.appendChild(pedidoCard);
    }

    const select = document.getElementById("filtrarEstado") as HTMLSelectElement;

    select?.addEventListener("change", () => {
        contenedorPedidos!.innerHTML = "";

        const filtrados = select.value === "default"
            ? pedidosOrdenados
            : pedidosOrdenados.filter(p => p.estado === select.value);

        for (const p of filtrados) {
            contenedorPedidos?.appendChild(getPedidoCard(p));
        }
    });
}

function getPedidoCard(pedido: Pedido): HTMLDivElement {
    const pedidoCard = document.createElement("div");
    pedidoCard.className = "pedido";

    pedidoCard.innerHTML = `
                <div class="pedidoCabecera">
                    <div class="pedidoMeta">
                        <span class="pedidoNumero">Pedido #${pedido.id} | ${pedido.usuarioDto.nombre} ${pedido.usuarioDto.apellido}</span>
                        <span class="pedidoFecha">${pedido.fecha}</span>
                    </div>
                </div>
                <div class="pedidoItems"></div>
                <div class="pedidoPie">
                    <span class="pedidoTotal">Total: <span>$${pedido.total}</span></span>
                    <button class="btnDetalle">Ver detalle</button>
                </div>
    `;

    const pedidoItems = pedidoCard.querySelector(".pedidoItems");
    const cabecera = pedidoCard.querySelector(".pedidoCabecera");

    for (const d of pedido.detalles) {
        const pedidoItem = document.createElement("div");
        pedidoItem.className = "pedidoItem";
        pedidoItem.innerHTML = `
            <img src="${d.producto.imagen}" alt="${d.producto.descripcion}">
            <div class="pedidoItemInfo">
                <h4>${d.producto.nombre}</h4>
                <p>x${d.cantidad}</p>
            </div>
            <span class="pedidoItemPrecio">$${d.cantidad * d.producto.precio}</span>
        `;
        pedidoItems?.appendChild(pedidoItem);
    }

    const estado = document.createElement("span");
    aplicarBadge(estado, pedido.estado);

    pedidoCard.querySelector(".btnDetalle")?.addEventListener("click", () => {
        overlay!.style.display = "flex";
        cargarOverlay(pedido);
    });

    cabecera?.appendChild(estado);
    return pedidoCard;
}

async function cargarOverlay(pedido: Pedido) {
    const modalDetalle = document.querySelector(".modalDetalle");
    modalDetalle!.innerHTML = `
        <div class="modalTop">
            <h2>Pedido #${pedido.id}</h2>
            <select id="cambiarEstado">
                <option value="default">Cambiar estado:</option>
                <option value="PENDIENTE" ${pedido.estado === "PENDIENTE" ? "selected" : ""}>Pendiente</option>
                <option value="CONFIRMADO" ${pedido.estado === "CONFIRMADO" ? "selected" : ""}>Confirmado</option>
                <option value="TERMINADO" ${pedido.estado === "TERMINADO" ? "selected" : ""}>Terminado</option>
                <option value="CANCELADO" ${pedido.estado === "CANCELADO" ? "selected" : ""}>Cancelado</option>
            </select>
            <button class="btnCerrarModal" id="btnCerrar">✕</button>
        </div>
        <p class="modalFecha">${pedido.fecha}</p>
        <span id="modalBadge"></span>
        <hr class="modalDivider">
        <div class="modalInfoGrid">
            <div class="modalInfoItem">
                <div class="label">Nombre</div>
                <div class="value">${pedido.nombre}</div>
            </div>
            <div class="modalInfoItem">
                <div class="label">Teléfono</div>
                <div class="value">${pedido.telefono}</div>
            </div>
            <div class="modalInfoItem full">
                <div class="label">Dirección</div>
                <div class="value">${pedido.direccion}</div>
            </div>
            <div class="modalInfoItem">
                <div class="label">Pago</div>
                <div class="value">${pedido.formaPago}</div>
            </div>
        </div>
        <hr class="modalDivider">
        <div id="modalItems"></div>
        <hr class="modalDivider">
        <div class="modalTotalRow">
            <span>Total</span>
            <span>$${pedido.total}</span>
        </div>
        <div class="modalFooter">
            <button class="btnModalSecundario" id="btnCerrar2">Cerrar</button>
        </div>
    `;

    const estadoBadge = document.getElementById("modalBadge") as HTMLSpanElement;
    aplicarBadge(estadoBadge, pedido.estado);

    const modalItems = document.getElementById("modalItems");
    for (const detalle of pedido.detalles) {
        const modalItem = document.createElement("div");
        modalItem.className = "modalItem";
        modalItem.innerHTML = `
            <div>
                <div class="modalItemNombre">${detalle.producto.nombre}</div>
                <div class="modalItemCant">x${detalle.cantidad}</div>
            </div>
            <span class="modalItemPrecio">$${detalle.subtotal}</span>
        `;
        modalItems?.appendChild(modalItem);
    }

    document.querySelectorAll(".btnCerrarModal").forEach(btn => {
        btn.addEventListener("click", () => { overlay!.style.display = "none"; });
    });
    document.querySelector(".btnModalSecundario")?.addEventListener("click", () => {
        overlay!.style.display = "none";
    });

    const selectEstado = document.getElementById("cambiarEstado") as HTMLSelectElement;
    selectEstado?.addEventListener("change", () => {
        if (selectEstado.value === "default") return;
        pedido.estado = selectEstado.value as Pedido["estado"];
        aplicarBadge(estadoBadge, pedido.estado);
        localStorage.setItem("pedidosGeneral", JSON.stringify(pedidos));
        cargarPedidos();
    });
}

// ─────────────────────────────────────────────
//  UTILS
// ─────────────────────────────────────────────

function aplicarBadge(el: HTMLElement, estado: string) {
    switch (estado) {
        case "PENDIENTE":
            el.className = "badge pendiente";
            el.textContent = "Pendiente";
            break;
        case "CONFIRMADO":
            el.className = "badge confirmado";
            el.textContent = "Confirmado";
            break;
        case "TERMINADO":
            el.className = "badge terminado";
            el.textContent = "Terminado";
            break;
        case "CANCELADO":
            el.className = "badge cancelado";
            el.textContent = "Cancelado";
            break;
    }
}

function cerrarModalCRUD() {
    overlayCRUD!.style.display = "none";
}

function mostrarPagina(id: string) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('activo'));
    const aux = document.getElementById(id);
    if (aux) aux.classList.add('activo');
}