// ====================================================
// MARKETNICA — js/seed-products.js
// Productos de ejemplo (semilla).
// Se usan para poblar Firestore la primera vez que alguien
// visita la tienda y la colección "productos" está vacía.
// ====================================================

export const productosSemilla = [
  {
    id: "iphone17-naranja",
    nombre: "iPhone 17 Pro Max 12GB + 256GB Plateado",
    nombreCorto: "iPhone 17 Pro Max naranja",
    categoria: "Smartphones",
    precio: 1590,
    rating: 5.0,
    reviews: 12345,
    descripcion:
      "El iPhone 17 Pro Max combina un diseño en titanio con el chip más potente de Apple hasta la fecha. Cámara triple de 48MP, pantalla Super Retina XDR y batería de larga duración.",
    imagenes: [
      "../img/iphone17-1.svg",
      "../img/iphone17-2.svg",
      "../img/iphone17-3.svg",
    ],
    imagen: "../img/iphone17-1.svg",
    vendedorId: "semilla",
    vendedorNombre: "MarketNica",
  },
  {
    id: "samsung-a37",
    nombre: "Samsung Galaxy A37 128GB Negro",
    nombreCorto: "Samsung Galaxy A37 128GB Negro",
    categoria: "Smartphones",
    precio: 400,
    rating: 4.6,
    reviews: 3210,
    descripcion:
      "El Galaxy A37 ofrece un equilibrio perfecto entre precio y rendimiento, con cámara de alta resolución y batería para todo el día.",
    imagenes: [
      "../img/a37-1.svg",
      "../img/a37-2.svg",
      "../img/a37-3.svg",
    ],
    imagen: "../img/a37-1.svg",
    vendedorId: "semilla",
    vendedorNombre: "MarketNica",
  },
  {
    id: "galaxy-s26-ultra",
    nombre: "Samsung Galaxy S26 Ultra 256GB Violet",
    nombreCorto: "Samsung Galaxy S26 Ultra 256GB Violet",
    categoria: "Smartphones",
    precio: 1330,
    rating: 4.9,
    reviews: 8890,
    descripcion:
      "El Galaxy S26 Ultra incorpora S Pen integrado, pantalla Dynamic AMOLED 2X y un sistema de cámaras profesional para los usuarios más exigentes.",
    imagenes: [
      "../img/s26-1.svg",
      "../img/s26-2.svg",
      "../img/s26-3.svg",
    ],
    imagen: "../img/s26-1.svg",
    vendedorId: "semilla",
    vendedorNombre: "MarketNica",
  },
];
