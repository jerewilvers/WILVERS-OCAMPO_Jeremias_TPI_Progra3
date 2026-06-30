import type { User } from "./types/user";
import { redireccionar } from "./utils/navigate";

async function initPage() {
    try {
        const users = localStorage.getItem("users");
        if (users == null) {
            const res = await fetch("/data/usuarios.json");
            const usersData = await res.json() as User[];
            localStorage.setItem("users", JSON.stringify(usersData));
        }

        const data = localStorage.getItem("userData");
        if (data != null) {
            const usuario = JSON.parse(data) as User;
            redireccionar(usuario);
        }

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
}

initPage();
document.addEventListener("DOMContentLoaded", initPage);