import type { User } from "../types/user";
import { navigate, redireccionar } from "./navigate";

export function IniciarSesion(usuario: User): boolean {
    try {
        let users: User[] = getUsers();

        for (const u of users) {
            if (usuario.mail === u.mail) {
                if (usuario.password === u.password) {
                    const parseUser = JSON.stringify(u);
                    localStorage.setItem("userData", parseUser);
                    redireccionar(u);
                    return true;
                } else {
                    return false;
                }
            }
        };

        return false;

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
        return false;
    }
};

export function RegistrarUsuario(usuario: User) {
    try {
        let users: User[] = getUsers();

        users.forEach((u) => {
            if (usuario.mail === u.mail) {
                alert("El email ya esta registrado");
                throw new Error("Email ya registrado");
            }
        });

        users.push(usuario);
        const parseUsers = JSON.stringify(users);
        localStorage.setItem("users", parseUsers);
        alert("Usuario registrado con exito");
        IniciarSesion(usuario);

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
        return false;
    }
};

export function CerrarSesion() {
    navigate("/src/pages/auth/login/login.html");
    localStorage.removeItem("userData");
    localStorage.removeItem("cartItems");
    localStorage.removeItem("pedidosUsuario");
}

// ✅ Fix: si localStorage no tiene usuarios, los fetchea y pide reintentar
async function fetchYGuardarUsuarios(): Promise<User[]> {
    const res = await fetch("/data/usuarios.json");
    const users = await res.json() as User[];
    localStorage.setItem("users", JSON.stringify(users));
    return users;
}

function getUsers(): User[] {
    const data = localStorage.getItem("users");
    if (data != null) {
        return JSON.parse(data) as User[];
    }
    throw new Error("Error al cargar usuarios");
}

// Versión async para el login que hace fetch si es necesario
export async function IniciarSesionAsync(usuario: User): Promise<boolean> {
    try {
        let users: User[];
        const data = localStorage.getItem("users");

        if (data != null) {
            users = JSON.parse(data) as User[];
        } else {
            // ✅ Fetchea y guarda si localStorage estaba vacío
            users = await fetchYGuardarUsuarios();
        }

        for (const u of users) {
            if (usuario.mail === u.mail) {
                if (usuario.password === u.password) {
                    localStorage.setItem("userData", JSON.stringify(u));
                    redireccionar(u);
                    return true;
                } else {
                    return false;
                }
            }
        }
        return false;

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
        return false;
    }
}