import type { User } from "../types/user";
const path = window.location.pathname;
const adminPath = "/src/pages/admin/adminPanel.html";
const clientPath = "/src/pages/store/home/home.html";

export function redireccionar(usuario:User){
    if(usuario.rol==="ADMIN" && path != adminPath){
        navigate(adminPath);
    }
    if(usuario.rol==="USUARIO" && path != clientPath){
        navigate(clientPath);
    }
}

export const navigate = (route: string) => {
    window.location.href = route;
};
