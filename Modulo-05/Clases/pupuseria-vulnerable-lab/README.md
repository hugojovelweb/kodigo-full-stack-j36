# Pupusería Online · Laboratorio de vulnerabilidades (Semana 22)
### By Hugo Jovel Web

Tienda de pupusas en línea hecha con Express. **Funciona, pero tiene fallas de seguridad puestas a propósito**, de las más comunes del OWASP Top 10.

> ⚠️ Esta app es vulnerable a propósito. Córrela solo en tu máquina.

## Arrancar

```bash
npm install
npm test     # 6 vulnerabilidades en rojo, 7 tests funcionales en verde
npm start    # http://localhost:3000
```

## Usuarios de prueba

| Email | Contraseña | Rol |
|---|---|---|
| ana@pupuseria.com | Ana2026 | cliente |
| carlos@pupuseria.com | Carlos2026 | cliente |

## Rutas

| Ruta | Qué hace |
|---|---|
| `POST /api/login` | Devuelve un token (`email`, `password`) |
| `GET /api/perfil` | Tu perfil (pide token) |
| `PATCH /api/perfil` | Edita tu perfil (pide token) |
| `GET /api/admin/usuarios` | Lista de usuarios, solo para admin (pide token) |
| `GET /api/pedidos/:id` | Un pedido (pide token). Ana tiene el 1001 y Carlos el 1002 |
| `POST /api/pedidos` | Crea un pedido: `productoId`, `cantidad`, `precio` (pide token) |
| `GET /api/facturas?archivo=factura-1001.txt` | Descarga una factura |
| `GET /productos/1` | Página del producto con reseñas (ábrela en el navegador) |

## Cómo mandar el token

**Mac / Linux**

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@pupuseria.com","password":"Ana2026"}' \
  | sed 's/.*"token":"\([^"]*\)".*/\1/')

curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/perfil
```

**Windows (PowerShell)**

```powershell
$r = Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/login `
  -ContentType "application/json" -Body '{"email":"ana@pupuseria.com","password":"Ana2026"}'
$h = @{ Authorization = "Bearer $($r.token)" }

Invoke-RestMethod -Uri http://localhost:3000/api/perfil -Headers $h
```

## Regla

`tests/seguridad.test.js` no se modifica. Se corrige `src/app.js` hasta que todo quede en verde.
