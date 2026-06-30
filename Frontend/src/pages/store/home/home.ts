import type { Product } from "../../../types/product";
import type { ICategory } from "../../../types/category";
import type { cartItem } from "../../../types/cartItem";
import { CerrarSesion } from "../../../utils/auth";


let global: Product[] = [];

document.addEventListener("DOMContentLoaded", init);


async function init() {

    global = await getCatalogo();

    cargarNav();
    cargarProductos(global);

    const btnLogout = document.getElementById("btnLogout") as HTMLButtonElement;
    btnLogout?.addEventListener("click", CerrarSesion);

    const select = document.getElementById("ordenar") as HTMLSelectElement;
    select?.addEventListener("change", () => {
        ordenarProductos(select.value, global);
    });

    // ✅ FHU-03 criterio 4: búsqueda en tiempo real con oninput
    const input = document.getElementById("productoInput") as HTMLInputElement;
    input?.addEventListener("input", () => {
        const busqueda = input.value.trim();
        if (busqueda !== "") {
            buscarProductos(busqueda);
        } else {
            cargarProductos(global);
        }
    });

    // Mantener también el submit del form para cuando el usuario presione Enter
    const form = document.querySelector<HTMLFormElement>("#form-buscar");
    form?.addEventListener("submit", (event: Event) => {
        event.preventDefault();
        const busqueda = input.value.trim();
        if (busqueda !== "") {
            buscarProductos(busqueda);
        } else {
            cargarProductos(global);
        }
    });
}


function ordenarProductos(tipo: string, prods: Product[]) {
    let ordenados = [...prods];

    switch (tipo) {
        case "default":
            break;
        case "az":
            ordenados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case "za":
            ordenados.sort((a, b) => b.nombre.localeCompare(a.nombre));
            break;
        case "precioAsc":
            ordenados.sort((a, b) => a.precio - b.precio);
            break;
        case "precioDesc":
            ordenados.sort((a, b) => b.precio - a.precio);
            break;
    }

    cargarProductos(ordenados);
}


function mostrarDetalle(producto: Product) {

    document.getElementById("categorias")!.style.display = "none";
    document.getElementById("contenedor")!.style.display = "none";

    const detalleProducto = document.getElementById("detalleProducto");
    detalleProducto!.innerHTML = `<img src="${producto.imagen}"
                alt="${producto.nombre}">
            <div class="detalleInfo" id="detalleInfo">
                <h1>${producto.nombre}</h1>
                <span class="precio">$${producto.precio}</span>
                <span class="estado" id="estado">${producto.disponible ? `disponible (stock: ${producto.stock})` : "No disponible"}</span>
                <p>${producto.descripcion}</p>
                <div class="cantidadContainer">
                <button type="button" id="btnMenos">-</button>
                <span id="cantidad">0</span>
                <button type="button" id="btnMas">+</button>
                <span id="mensaje" class="mensaje"></span>
                </div>
                <button class="btnComprar"type="button" id="btnComprar" >Agregar al carrito</button>
                <button class="btnVolver" type="button" id="btnVolver" >volver</button>
            </div>`;

    let cantidad = 0;

    const spanCantidad = document.getElementById("cantidad");
    const btnMas = document.getElementById("btnMas") as HTMLButtonElement;
    const btnMenos = document.getElementById("btnMenos") as HTMLButtonElement;

    btnMas?.addEventListener("click", () => {
        if (cantidad < producto.stock) {
            cantidad++;
            spanCantidad!.textContent = cantidad.toString();
        }
    });

    btnMenos?.addEventListener("click", () => {
        if (cantidad >= 1) {
            cantidad--;
            spanCantidad!.textContent = cantidad.toString();
        }
    });

    const botonVolver = document.getElementById("btnVolver");
    const btnComprar = document.getElementById("btnComprar") as HTMLButtonElement;
    const estado = detalleProducto!.querySelector<HTMLSpanElement>(".estado");

    if (producto.disponible) {
        estado!.textContent = "Disponible (Stock: " + producto.stock + ")";
        estado!.style.color = "#1e8e3e";
    } else {
        btnComprar!.disabled = true;
        btnMas.disabled = true;
        btnMenos.disabled = true;
        estado!.textContent = "No disponible";
        estado!.style.backgroundColor = "#f8cece";
        estado!.style.color = "red";
    }

    botonVolver?.addEventListener("click", cerrarDetalle);

    btnComprar?.addEventListener("click", () => {
        if (cantidad > 0) {
            descontarStock(producto.id, cantidad);
            añadirALCarrito(producto, cantidad);
            const mensaje = document.getElementById("mensaje") as HTMLSpanElement;
            mensaje.style.display = "block";
            mensaje.textContent = "Agregado con éxito";

            setTimeout(() => { mensaje.style.opacity = "0"; }, 1500);
            setTimeout(() => { mensaje.remove(); }, 2000);
        }
    });

    detalleProducto!.style.display = "flex";
}

function añadirALCarrito(p: Product, cantidad: number) {
    p.stock -= cantidad;
    if (p.stock == 0) {
        p.disponible = false;
    }
    mostrarDetalle(p);

    const data = localStorage.getItem("cartItems");
    const item: cartItem = { producto: p, cantidad: cantidad };

    if (data != null) {
        const carrito = JSON.parse(data) as cartItem[];
        const itemExiste = carrito.find(i => i.producto.id === p.id);
        if (itemExiste) {
            itemExiste.cantidad += cantidad;
        } else {
            carrito.push(item);
        }
        localStorage.setItem("cartItems", JSON.stringify(carrito));
    } else {
        const carrito: cartItem[] = [];
        carrito.push(item);
        localStorage.setItem("cartItems", JSON.stringify(carrito));
    }
}

async function cerrarDetalle() {
    global = await getCatalogo();
    cargarProductos(global);

    document.getElementById("categorias")!.style.display = "flex";
    document.getElementById("contenedor")!.style.display = "block";
    document.getElementById("detalleProducto")!.style.display = "none";
}

function cargarProductos(lista: Product[]) {
    const titulo = document.getElementById("tituloCategorias");
    if (titulo) {
        titulo.textContent = "Todos los productos";
    }

    const items = document.querySelector(".items");
    if (items) {
        items.innerHTML = "";
    }
    for (const p of lista) {
        cargarTarjeta(p);
    }
}

async function cargarProductosCategoria(categoria: ICategory) {
    const titulo = document.getElementById("tituloCategorias");
    titulo!.textContent = categoria.nombre;

    const items = document.querySelector(".items");
    if (items) {
        items.innerHTML = "";
    }

    const catalogo = await getCatalogo();
    for (const p of catalogo) {
        if (p.categoria.nombre == categoria.nombre) {
            cargarTarjeta(p);
        }
    }
}

async function cargarNav() {
    const catalogo = await getCatalogo();
    const data = localStorage.getItem("categorias");
    let categorias;
    if (data === null) {
        const res = await fetch("/data/categorias.json");
        categorias = await res.json() as ICategory[];
        localStorage.setItem("categorias", JSON.stringify(categorias));
    } else {
        categorias = JSON.parse(data) as ICategory[];
    }

    const nav = document.querySelector(".categorias");

    const btnTodos = document.createElement("button");
    btnTodos.textContent = "Todos los productos";
    btnTodos.addEventListener("click", () => cargarProductos(catalogo));
    nav?.appendChild(btnTodos);

    for (const c of categorias) {
        const btnCategoria = document.createElement("button");
        btnCategoria.textContent = c.nombre;
        btnCategoria.addEventListener("click", () => cargarProductosCategoria(c));
        nav?.appendChild(btnCategoria);
    }
}

function buscarProductos(busqueda: string) {
    const resultado = global.filter(n =>
        n.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    const titulo = document.getElementById("tituloCategorias");
    const items = document.querySelector(".items");
    items!.innerHTML = "";

    if (resultado.length !== 0) {
        titulo!.textContent = "Resultados de búsqueda:";
        for (const p of resultado) {
            cargarTarjeta(p);
        }
    } else {
        titulo!.textContent = "No se encontraron productos =(";
    }
}

function cargarTarjeta(p: Product) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";

    tarjeta.innerHTML = `
    <img src="${p.imagen}" alt="${p.nombre}" />
    <h3>${p.nombre}</h3>
    <p>${p.descripcion}</p>
    <div class="tarjetaFooter">
        <span class="precio">$${p.precio}</span>
    </div>
    `;

    const estado = document.createElement("span");
    estado.className = "estado";
    if (p.disponible) {
        estado.textContent = "Disponible";
        estado.style.color = "#1e8e3e";
    } else {
        estado.textContent = "No disponible";
        estado.style.backgroundColor = "#f8cece";
        estado.style.color = "red";
    }

    const footer = tarjeta.querySelector(".tarjetaFooter");
    footer?.appendChild(estado);

    tarjeta.addEventListener("click", () => mostrarDetalle(p));
    const items = document.querySelector(".items");
    items?.appendChild(tarjeta);
}

// ✅ FHU-03 criterio 6: filtra productos con disponible=true y eliminado=false
async function getCatalogo(): Promise<Product[]> {
    const data = localStorage.getItem("catalogo");

    if (data === null) {
        const res = await fetch("/data/productos.json");
        const todos = await res.json() as Product[];
        localStorage.setItem("catalogo", JSON.stringify(todos));
        global = todos.filter(p => p.disponible === true && p.eliminado === false);
    } else {
        global = (JSON.parse(data) as Product[]).filter(p => p.disponible === true && p.eliminado === false);
    }

    return global;
}


function descontarStock(idProducto: number, cantidad: number) {
    const data = localStorage.getItem("catalogo");
    if (!data) return;

    const productos = JSON.parse(data) as Product[];
    const producto = productos.find(p => p.id === idProducto);
    if (!producto) return;

    producto.stock -= cantidad;
    if (producto.stock <= 0) {
        producto.stock = 0;
        producto.disponible = false;
    }

    localStorage.setItem("catalogo", JSON.stringify(productos));
}

export function aumentarStock(idProducto: number, cantidad: number) {
    const data = localStorage.getItem("catalogo");
    if (!data) return;

    const productos = JSON.parse(data) as Product[];
    const producto = productos.find(p => p.id === idProducto);
    if (!producto) return;

    producto.stock += cantidad;
    if (producto.stock > 0) {
        producto.disponible = true;
    }
    localStorage.setItem("catalogo", JSON.stringify(productos));
}