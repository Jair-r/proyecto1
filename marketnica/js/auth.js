// ====================================================
// MARKETNICA — js/auth.js
// Registro, login, logout y estado de sesión
// ====================================================
import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  doc,
  setDoc,
  getDoc,
} from "./firebase-config.js";

// -------- Mostrar mensajes en los formularios --------
function showMessage(el, text, type) {
  el.textContent = text;
  el.className = `form-message show ${type}`;
}

// -------- Traducir errores de Firebase a español --------
function traducirError(code) {
  const errores = {
    "auth/email-already-in-use": "Ese correo ya está registrado.",
    "auth/invalid-email": "El correo no es válido.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/user-not-found": "No existe una cuenta con ese correo.",
    "auth/wrong-password": "Contraseña incorrecta.",
    "auth/invalid-credential": "Correo o contraseña incorrectos.",
    "auth/missing-password": "Ingresá tu contraseña.",
    "auth/too-many-requests": "Demasiados intentos. Probá de nuevo más tarde.",
  };
  return errores[code] || "Ocurrió un error. Intentá de nuevo.";
}

// ======================================================
// REGISTRO
// ======================================================
const formRegistro = document.getElementById("form-registro");
if (formRegistro) {
  formRegistro.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("registro-msg");
    const btn = formRegistro.querySelector("button[type=submit]");

    const nombres = document.getElementById("nombres").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const pass = document.getElementById("password").value;
    const pass2 = document.getElementById("password2").value;

    if (pass !== pass2) {
      showMessage(msg, "Las contraseñas no coinciden.", "error");
      return;
    }
    if (pass.length < 6) {
      showMessage(msg, "La contraseña debe tener al menos 6 caracteres.", "error");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Creando cuenta...";

    try {
      const cred = await createUserWithEmailAndPassword(auth, correo, pass);
      await updateProfile(cred.user, { displayName: `${nombres} ${apellidos}` });

      // Guardar datos extra del usuario en Firestore
      await setDoc(doc(db, "usuarios", cred.user.uid), {
        nombres,
        apellidos,
        correo,
        creadoEn: new Date().toISOString(),
      });

      showMessage(msg, "¡Cuenta creada! Redirigiendo...", "success");
      setTimeout(() => (window.location.href = "../index.html"), 1200);
    } catch (err) {
      showMessage(msg, traducirError(err.code), "error");
      btn.disabled = false;
      btn.textContent = "Registrarse";
    }
  });
}

// ======================================================
// LOGIN
// ======================================================
const formLogin = document.getElementById("form-login");
if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("login-msg");
    const btn = formLogin.querySelector("button[type=submit]");

    const correo = document.getElementById("correo").value.trim();
    const pass = document.getElementById("password").value;

    btn.disabled = true;
    btn.textContent = "Ingresando...";

    try {
      await signInWithEmailAndPassword(auth, correo, pass);
      showMessage(msg, "¡Bienvenido! Redirigiendo...", "success");
      setTimeout(() => (window.location.href = "../index.html"), 900);
    } catch (err) {
      showMessage(msg, traducirError(err.code), "error");
      btn.disabled = false;
      btn.textContent = "Sesión Iniciar";
    }
  });
}

// ======================================================
// LOGOUT (botón con id="btn-logout" en cualquier página)
// ======================================================
document.addEventListener("click", async (e) => {
  if (e.target && e.target.id === "btn-logout") {
    await signOut(auth);
    window.location.href = "/index.html";
  }
});

// ======================================================
// ESTADO DE SESIÓN GLOBAL
// Actualiza el header: muestra "Acceso" o el nombre del usuario
// ======================================================
onAuthStateChanged(auth, async (user) => {
  const accesoLink = document.getElementById("nav-acceso");
  if (!accesoLink) return;

  if (user) {
    let nombre = user.displayName || "Mi cuenta";
    accesoLink.innerHTML = `👤 ${nombre.split(" ")[0]}`;
    accesoLink.setAttribute("href", accesoLink.dataset.perfilHref || "pages/perfil.html");
  } else {
    accesoLink.innerHTML = `Acceso`;
    accesoLink.setAttribute("href", accesoLink.dataset.loginHref || "pages/login.html");
  }
});

// ======================================================
// PROTECCIÓN DE PÁGINA (usar en perfil.html)
// Si no hay usuario logueado, redirige a login
// ======================================================
export function requireAuth(redirectTo = "login.html") {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = redirectTo;
    }
  });
}

export { auth, getDoc, doc, db };
