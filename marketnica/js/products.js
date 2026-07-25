// ====================================================
// MARKETNICA — js/products.js
// Capa de acceso a productos, ahora respaldada en Firestore.
// Cualquier usuario logueado puede publicar un producto
// (modelo marketplace, como Mercado Libre).
// ====================================================
import {
  db,
  auth,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "./firebase-config.js";
import { productosSemilla } from "./seed-products.js";

const COLECCION = "productos";

// ----------------------------------------------------
// Poblar Firestore con productos de ejemplo la primera vez
// (solo corre si la colección está vacía)
// ----------------------------------------------------
async function asegurarSemilla() {
  const ref = collection(db, COLECCION);
  const snap = await getDocs(ref);
  if (!snap.empty) return; // ya hay productos, no hacer nada

  for (const p of productosSemilla) {
    // Usamos un id fijo (setDoc lo haría, pero addDoc genera uno random;
    // como es solo semilla de ejemplo, no pasa nada si el id es random)
    await addDoc(ref, {
      ...p,
      creadoEn: serverTimestamp(),
    });
  }
}

// ----------------------------------------------------
// Obtener TODOS los productos (catálogo)
// ----------------------------------------------------
export async function obtenerProductos() {
  await asegurarSemilla();
  const ref = collection(db, COLECCION);
  let snap;
  try {
    snap = await getDocs(query(ref, orderBy("creadoEn", "desc")));
  } catch {
    // Si algún doc no tiene "creadoEn" (caso borde), traemos sin orden
    snap = await getDocs(ref);
  }
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// ----------------------------------------------------
// Obtener un producto por su id de Firestore
// ----------------------------------------------------
export async function obtenerProductoPorId(id) {
  const ref = doc(db, COLECCION, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

// ----------------------------------------------------
// Publicar un producto nuevo (requiere usuario logueado)
// ----------------------------------------------------
export async function publicarProducto(datos) {
  const user = auth.currentUser;
  if (!user) throw new Error("Debés iniciar sesión para publicar un producto.");

  const ref = collection(db, COLECCION);
  const nuevo = {
    nombre: datos.nombre,
    nombreCorto: datos.nombre,
    categoria: datos.categoria || "General",
    precio: Number(datos.precio),
    rating: 0,
    reviews: 0,
    descripcion: datos.descripcion || "",
    imagenes: [datos.imagenUrl || "../img/producto-generico.svg"],
    imagen: datos.imagenUrl || "../img/producto-generico.svg",
    vendedorId: user.uid,
    vendedorNombre: user.displayName || user.email,
    creadoEn: serverTimestamp(),
  };

  const docRef = await addDoc(ref, nuevo);
  return { id: docRef.id, ...nuevo };
}

// ----------------------------------------------------
// Eliminar un producto (solo si el usuario es el dueño)
// ----------------------------------------------------
export async function eliminarProducto(id, vendedorId) {
  const user = auth.currentUser;
  if (!user || user.uid !== vendedorId) {
    throw new Error("No tenés permiso para eliminar este producto.");
  }
  await deleteDoc(doc(db, COLECCION, id));
}

// ----------------------------------------------------
// Obtener solo los productos publicados por el usuario actual
// ----------------------------------------------------
export async function obtenerMisProductos() {
  const user = auth.currentUser;
  if (!user) return [];
  const todos = await obtenerProductos();
  return todos.filter((p) => p.vendedorId === user.uid);
}
