import type { User } from "../../../types/user";
import { RegistrarUsuario } from "../../../utils/auth";

const form = document.querySelector<HTMLFormElement>("#form-registro");

form?.addEventListener("submit", (event: Event) => {
    try {
        event.preventDefault();

        const formData = new FormData(form);
        const password = formData.get("contraseña") as string;

        // ✅ FHU-02 criterio 2: validar longitud mínima de contraseña
        if (password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        let id: number;
        const data = localStorage.getItem("users");
        if (data != null) {
            const usuarios = JSON.parse(data) as User[];
            id = usuarios.length + 1;
        } else {
            id = 1;
        }

        let usuario: User = {
            id: id,
            nombre: formData.get("nombre") as string,
            apellido: formData.get("apellido") as string,
            mail: formData.get("email") as string,
            celular: formData.get("celular") as string,
            password: password,
            rol: "USUARIO"
        };

        RegistrarUsuario(usuario);
        form.reset();

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
});
