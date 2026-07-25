// ====================================================
// MARKETNICA — js/cart.js
// Carrito de compras.
// - Si hay usuario logueado: se guarda en Firestore (colección "carritos/{uid}")
// - Si es invitado: se guarda en localStorage
// ====================================================
import { auth, db, doc, setDoc, getDoc } from "./firebase-config.js";
import { onAuthStateChanged } from "./firebase-config.js";

const CART_KEY = "marketnica_carrito";

function leerCarritoLocal() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function guardarCarritoLocal(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

let usuarioActual = null;
onAuthStateChanged(auth, (user) => {
  usuarioActual = user;
  actualizarContadorCarrito();
});

// -------- Obtener carrito (Firestore o local) --------
export async function obtenerCarrito() {
  if (usuarioActual) {
    const ref = doc(db, "carritos", usuarioActual.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) return snap.data().items || [];
    return [];
  }
  return leerCarritoLocal();
}

// -------- Guardar carrito completo --------
async function guardarCarrito(items) {
  if (usuarioActual) {
    const ref = doc(db, "carritos", usuarioActual.uid);
    await setDoc(ref, { items, actualizadoEn: new Date().toISOString() });
  } else {
    guardarCarritoLocal(items);
  }
  actualizarContadorCarrito();
}

// -------- Agregar producto al carrito --------
export async function agregarAlCarrito(producto, cantidad = 1) {
  const items = await obtenerCarrito();
  const existente = items.find((i) => i.id === producto.id);

  if (existente) {
    existente.cantidad += cantidad;
  } else {
    items.push({
      id: producto.id,
      nombre: producto.nombreCorto || producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      cantidad,
    });
  }

  await guardarCarrito(items);
  return items;
}

// -------- Quitar producto del carrito --------
export async function quitarDelCarrito(id) {
  const items = await obtenerCarrito();
  const nuevos = items.filter((i) => i.id !== id);
  await guardarCarrito(nuevos);
  return nuevos;
}

// -------- Cambiar cantidad --------
export async function cambiarCantidad(id, cantidad) {
  const items = await obtenerCarrito();
  const item = items.find((i) => i.id === id);
  if (item) {
    item.cantidad = Math.max(1, cantidad);
  }
  await guardarCarrito(items);
  return items;
}

// -------- Vaciar carrito --------
export async function vaciarCarrito() {
  await guardarCarrito([]);
}

// -------- Calcular total --------
export function calcularTotal(items) {
  return items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

// -------- Actualizar el número en el ícono del carrito (header) --------
export async function actualizarContadorCarrito() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const items = await obtenerCarrito();
  const total = items.reduce((acc, i) => acc + i.cantidad, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? "flex" : "none";
}

// Ejecutar al cargar cualquier página que tenga el ícono del carrito
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);
