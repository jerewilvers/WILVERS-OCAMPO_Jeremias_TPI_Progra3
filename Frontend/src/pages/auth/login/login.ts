import type { User } from "../../../types/user";
import { IniciarSesionAsync } from "../../../utils/auth";

const form = document.querySelector<HTMLFormElement>("#login-form");

form?.addEventListener("submit", async (event: Event) => {
    try {
        event.preventDefault();

        const formData = new FormData(form);

        const usuario: User = {
            mail: formData.get("email") as string,
            password: formData.get("contraseña") as string,
        };

        const ok = await IniciarSesionAsync(usuario);
        if (!ok) {
            alert("Usuario o contraseña incorrecto");
        }

        form.reset();

    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
});
