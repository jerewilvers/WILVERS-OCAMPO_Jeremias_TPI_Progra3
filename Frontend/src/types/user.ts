import type { rol } from "./rol";

export type User = {

    id?: number
    nombre?: string,
    apellido?: string,
    mail: string,
    celular?: string,
    rol?: rol,
    password: string

};