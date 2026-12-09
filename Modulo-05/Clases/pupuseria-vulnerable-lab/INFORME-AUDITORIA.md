# Informe · Hackea la Pupusería Online (Semana 22)

Resultado: `npm test` pasó de **6 rojos / 7 verdes** a **13 verdes**. Solo se modificó `src/app.js`; `tests/` intacto.

## Tabla de vulnerabilidades (obligatorias)

| # | Vulnerabilidad (OWASP) | Cómo la explotamos | Cómo la corregimos |
|---|---|---|---|
| V1 | IDOR / Broken Access Control (A01) | Ana con su token pide `GET /api/pedidos/1002` y recibe el pedido y la dirección de Carlos | El pedido solo se devuelve si `pedido.usuarioId === req.usuario.id` (o admin); si no, 404 |
| V2 | Manipulación de precio / Insecure Design (A04) | `POST /api/pedidos` con `{"productoId":1,"cantidad":100,"precio":0.01}` → total $1 | Se ignora `precio` del cliente; se usa `producto.precio` del servidor |
| V3 | Mass Assignment / escalada de privilegios (A01/A04) | `PATCH /api/perfil` con `{"rol":"admin"}`; luego `GET /api/admin/usuarios` responde 200 | Lista blanca: solo `nombre` es editable (validado por tipo y largo) |
| V4 | Exposición de datos sensibles (A02/A04) | `GET /api/perfil` devuelve `password` en claro (y `/api/admin/usuarios` las de todos) | Función `publico()` que solo devuelve `id, email, nombre, rol` |
| V5 | Path Traversal (A01/A05) | `GET /api/facturas?archivo=../.env` devuelve `PAGOS_API_KEY` y `DB_PASSWORD` | Lista blanca `^factura-\d+\.txt$` (400) + `path.resolve` verificando que cae dentro de `/facturas` |
| V6 | XSS almacenado (A03) | Reseña con `<script>alert('XSS')</script>` se ejecuta al abrir `/productos/1` | Escapado HTML de autor/texto/nombre + header CSP `default-src 'none'` |

## Bonus · fallas sin test (corregidas en `app.js` salvo B5)

| # | Falla | Cómo se explota | Corrección |
|---|---|---|---|
| B1 | Secreto del token hardcodeado y tokens sin expiración | Quien lea el repo puede forjar tokens para cualquier `id`; un token robado sirve para siempre | `TOKEN_SECRET` por variable de entorno (o aleatorio al arrancar) + `exp` de 1 hora validado en `autenticar` |
| B2 | Login sin límite de intentos (fuerza bruta) | Probar contraseñas sin freno | 5 fallos/min por IP → 429 |
| B3 | Sin validación de entradas (`cantidad` negativa/decimal/texto; reseñas ilimitadas) | `cantidad:-50` genera un pedido con total negativo; reseñas gigantes llenan la memoria | `cantidad` entero 1–500; reseñas con tipo y largo máximo; límite de body 10 kb |
| B4 | Cabeceras que filtran información | `X-Powered-By: Express` revela el stack | `app.disable('x-powered-by')` + `X-Content-Type-Options: nosniff` |
| B5 | `GET /api/facturas` sin autenticación ni dueño (IDOR en facturas) | `?archivo=factura-1002.txt` sin token descarga la factura de Carlos | **Pendiente a propósito:** el test funcional "se descarga una factura" la pide sin token y los tests no se tocan. Fix recomendado: exigir token y comprobar que el pedido es del usuario |
| B6 | Contraseñas en texto plano (`datos.js`), `.env` con llaves "sk_live" | Quien vea los datos o el zip tiene todas las credenciales | Hash con `scrypt`/bcrypt en la BD real; rotar las llaves expuestas |
