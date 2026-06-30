import type { Product } from "./product";
import type { User } from "./user";

export type Pedido = {

    id?: number;
    nombre:string;
    direccion:string;
    telefono:string;
    fecha: string;
    estado: string;
    total: number;
    formaPago: string;
    detalles: DetallePedido[];
    usuarioDto: User;
}

export type DetallePedido = {
    cantidad: number;
    subtotal: number;
    producto: Product;
}

export type EstadoPedido = | "PENDIENTE" | "CONFIRMADO" | "TERMINADO" | "CANCELADO";