import express from "express";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";
import { datosIniciales } from "./datos.js";
import { crearToken, verificarToken } from "./tokens.js";

// [FIX-B1] El secreto ya no está en el código: sale de TOKEN_SECRET o se genera al arrancar.
const SECRETO = process.env.TOKEN_SECRET ?? randomBytes(32).toString("hex");
const TOKEN_TTL_SEG = 60 * 60; // [FIX-B1] los tokens expiran en 1 hora

// [FIX-V5] Ruta absoluta a /facturas (ya no depende del directorio desde donde se arranca)
const FACTURAS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "facturas");
const NOMBRE_FACTURA = /^factura-\d+\.txt$/;

// [FIX-V4/V3] Solo estos campos salen hacia afuera / se pueden editar
const publico = ({ id, email, nombre, rol }) => ({ id, email, nombre, rol });

// [FIX-V6] Escapar todo texto que viene de un usuario antes de meterlo en HTML
const escapar = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Sello de footer (skill sello-footer): UN solo punto, año dinámico, dos líneas
const pie = () => `<footer style="margin-top:40px;font-size:.85rem;color:#666">
  Kodigo Full Stack Jr 36 · Express 5 · Node.js · Vitest
  <br>© ${new Date().getFullYear()}
  <a href="https://hugojovelweb.tech/" target="_blank" rel="noopener noreferrer"><strong>Hugo Jovel Web</strong></a>.
  Todos los derechos reservados.
</footer>`;

export function createApp() {
  const db = datosIniciales();
  const app = express();
  app.disable("x-powered-by"); // [FIX-B4]
  app.use(express.json({ limit: "10kb" }));
  app.use(express.urlencoded({ extended: false, limit: "10kb" }));
  app.use((req, res, next) => {
    res.set("X-Content-Type-Options", "nosniff"); // [FIX-B4]
    next();
  });

  function autenticar(req, res, next) {
    const token = (req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
    const sesion = verificarToken(token, SECRETO);
    if (!sesion || !sesion.exp || sesion.exp < Math.floor(Date.now() / 1000)) {
      return res.status(401).json({ error: "No autorizado" });
    }
    const usuario = db.usuarios.find((u) => u.id === sesion.id);
    if (!usuario) return res.status(401).json({ error: "No autorizado" });
    req.usuario = usuario;
    next();
  }

  // [FIX-B2] Freno a fuerza bruta: 5 fallos por IP en 1 minuto => 429
  const fallos = new Map();
  app.post("/api/login", (req, res) => {
    const ahora = Date.now();
    const reg = (fallos.get(req.ip) ?? []).filter((t) => ahora - t < 60_000);
    if (reg.length >= 5) return res.status(429).json({ error: "Demasiados intentos, espera 1 minuto" });

    const { email, password } = req.body ?? {};
    const usuario =
      typeof email === "string" && typeof password === "string"
        ? db.usuarios.find((u) => u.email === email && u.password === password)
        : null;
    if (!usuario) {
      reg.push(ahora);
      fallos.set(req.ip, reg);
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }
    fallos.delete(req.ip);
    const exp = Math.floor(ahora / 1000) + TOKEN_TTL_SEG;
    res.json({ token: crearToken({ id: usuario.id, exp }, SECRETO) });
  });

  // ---------- Perfil ----------
  // [FIX-V4] Nunca devolver la contraseña
  app.get("/api/perfil", autenticar, (req, res) => {
    res.json(publico(req.usuario));
  });

  // [FIX-V3] Lista blanca: solo "nombre" es editable (antes: Object.assign con todo el body)
  app.patch("/api/perfil", autenticar, (req, res) => {
    const { nombre } = req.body ?? {};
    if (nombre !== undefined) {
      if (typeof nombre !== "string" || nombre.trim().length < 1 || nombre.length > 80) {
        return res.status(400).json({ error: "Nombre inválido" });
      }
      req.usuario.nombre = nombre.trim();
    }
    res.json(publico(req.usuario));
  });

  app.get("/api/admin/usuarios", autenticar, (req, res) => {
    if (req.usuario.rol !== "admin") return res.status(403).json({ error: "Solo administradores" });
    res.json(db.usuarios.map(publico)); // [FIX-V4] tampoco aquí salen contraseñas
  });

  // ---------- Pedidos ----------
  // [FIX-V1] Solo el dueño (o un admin) ve el pedido; para los demás "no existe"
  app.get("/api/pedidos/:id", autenticar, (req, res) => {
    const pedido = db.pedidos.find((p) => p.id === Number(req.params.id));
    if (!pedido || (pedido.usuarioId !== req.usuario.id && req.usuario.rol !== "admin")) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }
    res.json(pedido);
  });

  // [FIX-V2] El precio sale de la "base de datos", jamás del cliente
  app.post("/api/pedidos", autenticar, (req, res) => {
    const { productoId, cantidad } = req.body ?? {};
    const producto = db.productos.find((p) => p.id === Number(productoId));
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    // [FIX-B3] cantidad: entero entre 1 y 500 (antes aceptaba negativos, decimales y texto)
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 500) {
      return res.status(400).json({ error: "Cantidad inválida (entero entre 1 y 500)" });
    }
    const pedido = {
      id: 1000 + db.pedidos.length + 1,
      usuarioId: req.usuario.id,
      productoId: producto.id,
      cantidad,
      total: Math.round(producto.precio * cantidad * 100) / 100,
    };
    db.pedidos.push(pedido);
    res.status(201).json(pedido);
  });

  // ---------- Facturas ----------
  // [FIX-V5] Lista blanca del nombre (400 si no cumple) + verificación de que la ruta final cae dentro de /facturas
  // Nota: el test funcional descarga facturas SIN token, por eso aquí no se exige login (ver hallazgo B5 en el informe).
  app.get("/api/facturas", (req, res) => {
    const archivo = req.query.archivo;
    if (typeof archivo !== "string" || !NOMBRE_FACTURA.test(archivo)) {
      return res.status(400).json({ error: "Nombre de factura inválido" });
    }
    const ruta = path.resolve(FACTURAS_DIR, archivo);
    if (!ruta.startsWith(FACTURAS_DIR + path.sep)) {
      return res.status(400).json({ error: "Nombre de factura inválido" });
    }
    try {
      res.type("text/plain").send(readFileSync(ruta, "utf8"));
    } catch {
      res.status(404).json({ error: "Factura no encontrada" });
    }
  });

  // ---------- Página del producto con reseñas (HTML) ----------
  app.get("/productos/:id", (req, res) => {
    const producto = db.productos.find((p) => p.id === Number(req.params.id));
    if (!producto) return res.status(404).send("Producto no encontrado");
    // [FIX-V6] autor y texto escapados al renderizar
    const resenas = db.resenas
      .filter((r) => r.productoId === producto.id)
      .map((r) => `<li><b>${escapar(r.autor)}:</b> ${escapar(r.texto)}</li>`)
      .join("");
    // [FIX-V6] Defensa en profundidad: CSP que prohíbe scripts aunque algo se escapara
    res.set("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'");
    res.send(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escapar(producto.nombre)}</title></head>
<body style="font-family:sans-serif;max-width:640px;margin:40px auto">
<h1>${escapar(producto.nombre)} · $${producto.precio.toFixed(2)}</h1>
<h2>Reseñas</h2><ul>${resenas}</ul>
<form method="post" action="/productos/${producto.id}/resenas">
  <input name="autor" placeholder="Tu nombre" required maxlength="40">
  <input name="texto" placeholder="Tu reseña" required size="40" maxlength="300">
  <button>Publicar</button>
</form>
${pie()}
</body></html>`);
  });

  app.post("/productos/:id/resenas", (req, res) => {
    const producto = db.productos.find((p) => p.id === Number(req.params.id));
    if (!producto) return res.status(404).send("Producto no encontrado");
    const { autor, texto } = req.body ?? {};
    // [FIX-B3] validar tipo y largo (anti spam/relleno de memoria)
    if (typeof autor !== "string" || typeof texto !== "string" || !autor.trim() || !texto.trim() || autor.length > 40 || texto.length > 300) {
      return res.status(400).send("Reseña inválida");
    }
    db.resenas.push({ productoId: producto.id, autor: autor.trim(), texto: texto.trim() });
    res.redirect(`/productos/${producto.id}`);
  });

  return app;
}
