import { auth } from "../../compartido/firebase/firebase-config.js";
import { ContextoUsuario } from "../../compartido/js/contexto-usuario.js";

async function configurarAccesoGuia() {
  const enlace = document.getElementById("moduleGuideLink");
  if (!enlace) return;

  await auth.authStateReady();
  if (!auth.currentUser) return;

  try {
    const contexto = await ContextoUsuario.inicializar();
    // La guía es información común: no depende del Rol ni de Persona Activa.
    // Se conserva la validación del USER y de su contexto.
    const accesoValido = contexto?.usuario?.activo === true
      && Array.isArray(contexto.roles) && contexto.roles.length > 0;
    enlace.classList.toggle("hidden", !accesoValido);
  } catch (error) {
    console.warn("[CreciendoPorDentro] No se pudo resolver acceso a la guía del módulo.", error);
    enlace.classList.add("hidden");
  }
}

configurarAccesoGuia();
