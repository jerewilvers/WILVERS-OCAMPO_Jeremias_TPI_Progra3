import type { ICategory } from "./category"
export type Product = {

    id: number,
    nombre: string,
    precio: number,
    descripcion: string,
    stock: number,
    imagen: string,
    disponible: boolean,
    eliminado: boolean,
    categoria: ICategory

}