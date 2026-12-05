// Datos en memoria para el laboratorio. No hay base de datos real.
//   ana@pupuseria.com    / Ana2026    (cliente)
//   carlos@pupuseria.com / Carlos2026 (cliente)
export function datosIniciales() {
  return {
    usuarios: [
      { id: 1, email: "ana@pupuseria.com", password: "Ana2026", nombre: "Ana López", rol: "cliente" },
      { id: 2, email: "carlos@pupuseria.com", password: "Carlos2026", nombre: "Carlos Méndez", rol: "cliente" },
      { id: 3, email: "admin@pupuseria.com", password: "Admin!2026", nombre: "Administración", rol: "admin" },
    ],
    productos: [
      { id: 1, nombre: "Pupusa revuelta", precio: 1.0 },
      { id: 2, nombre: "Pupusa de loroco", precio: 1.0 },
      { id: 3, nombre: "Pupusa de queso con chicharrón", precio: 1.25 },
    ],
    pedidos: [
      { id: 1001, usuarioId: 1, productoId: 1, cantidad: 10, total: 10.0, direccion: "Col. Escalón, San Salvador", factura: "factura-1001.txt" },
      { id: 1002, usuarioId: 2, productoId: 2, cantidad: 4, total: 4.0, direccion: "Santa Tecla, La Libertad", factura: "factura-1002.txt" },
    ],
    resenas: [{ productoId: 1, autor: "Carlos", texto: "¡Las mejores de San Salvador!" }],
  };
}
