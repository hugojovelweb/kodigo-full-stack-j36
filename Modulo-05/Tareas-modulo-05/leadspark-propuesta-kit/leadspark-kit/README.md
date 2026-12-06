# Kit técnico - Propuesta LeadSpark (captación y administración de leads)

Kit de apoyo de la **Propuesta técnica** (Kodigo Full Stack Jr 36). Contiene lo necesario para
llevar la estrategia CI/CD y el modelo de datos del documento a un repositorio real.

```
.github/workflows/ci.yml          Calidad + seguridad + build en cada push/PR
.github/workflows/deploy.yml      Preview por PR y producción al hacer merge a main (Netlify)
.github/workflows/keepalive.yml   Evita la pausa por inactividad del plan gratuito de Supabase
.github/dependabot.yml            Actualizaciones semanales de dependencias y actions
supabase/schema.sql               Tablas, restricciones y políticas RLS
src/components/site-footer.tsx    Sello de footer (skill sello-footer)
src/app/api/health/route.ts       Endpoint /api/health para el health check
.env.example                      Variables de entorno (sin valores reales)
```

---------------------------------------------------------------------

## 1. Debian XFCE 13 (entorno principal)

### 1.1 Herramientas base
```bash
sudo apt update
sudo apt install -y git curl ca-certificates unzip \
  libreoffice-writer libreoffice-impress libreoffice-l10n-es
```

### 1.2 Node.js 22 (LTS) con nvm
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.bashrc
nvm install 22
node -v && npm -v
```

### 1.3 GitHub CLI (opcional, facilita secrets y repos)
```bash
sudo apt install -y gh
gh auth login
```

### 1.4 Abrir y editar los entregables
```bash
unzip leadspark-propuesta-kit.zip -d ~/kodigo/leadspark
cd ~/kodigo/leadspark
libreoffice --writer Propuesta-Tecnica-LeadSpark.docx &
libreoffice --impress Presentacion-Ejecutiva-LeadSpark.pptx &
```
> Para entregar en PDF: en LibreOffice, *Archivo > Exportar como > Exportar como PDF*.
> O por terminal: `libreoffice --headless --convert-to pdf Propuesta-Tecnica-LeadSpark.docx`

### 1.5 Llevar el kit a un repositorio
```bash
mkdir -p ~/kodigo/leadspark-app && cd ~/kodigo/leadspark-app
npx create-next-app@latest . --ts --eslint --app --src-dir --use-npm
cp -r ~/kodigo/leadspark/leadspark-kit/.github .
cp -r ~/kodigo/leadspark/leadspark-kit/supabase .
cp ~/kodigo/leadspark/leadspark-kit/.env.example .
cp -r ~/kodigo/leadspark/leadspark-kit/src/components src/
cp -r ~/kodigo/leadspark/leadspark-kit/src/app/api src/app/
git init -b main && git add . && git commit -m "chore: base del proyecto LeadSpark con CI/CD"
gh repo create leadspark-app --private --source=. --push
```

### 1.6 Scripts que el pipeline espera en `package.json`
```json
"scripts": {
  "lint": "eslint",
  "typecheck": "tsc --noEmit",
  "test": "vitest",
  "build": "next build"
}
```
Instalar pruebas: `npm i -D @types/node@22 vitest`. Si tu versión de `create-next-app` ya no incluye
`next lint`, usa el comando `eslint .` en su lugar.

**Next 16:** dejar `next.config.ts` con `const nextConfig: NextConfig = {};` (sin `cacheComponents` ni `partialPrefetching`) e importar con rutas relativas en las pruebas (vitest no resuelve el alias `@/`).

### 1.7 Secrets del repositorio
```bash
gh secret set NEXT_PUBLIC_SUPABASE_URL
gh secret set NEXT_PUBLIC_SUPABASE_ANON_KEY
gh secret set NEXT_PUBLIC_TURNSTILE_SITE_KEY
gh secret set NETLIFY_AUTH_TOKEN
gh secret set NETLIFY_SITE_ID
gh secret set PRODUCTION_URL
```
(o desde GitHub: *Settings > Secrets and variables > Actions*).

### 1.8 Base de datos
1. Crear proyecto gratuito en https://supabase.com
2. *SQL Editor* > pegar `supabase/schema.sql` > *Run*
3. Crear el primer usuario en *Authentication* y asignarle rol `admin` en `profiles`.

### 1.9 Probar el CI en local (opcional)
```bash
npm ci && npm run lint && npm run typecheck && npm test -- --run && npm run build
npm audit --omit=dev --audit-level=high
```
Para ejecutar los workflows tal como corren en GitHub se puede usar `act` (requiere Docker:
`sudo apt install -y docker.io && sudo usermod -aG docker $USER`, luego reiniciar sesión).

---------------------------------------------------------------------

## 2. Windows 10/11 (alternativa)

Abrir **PowerShell** y ejecutar:
```powershell
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id GitHub.cli -e
winget install --id TheDocumentFoundation.LibreOffice -e   # opcional si ya tienes Microsoft Office
```
Cerrar y volver a abrir PowerShell, luego:
```powershell
node -v; npm -v
gh auth login
Expand-Archive .\leadspark-propuesta-kit.zip -DestinationPath $HOME\kodigo\leadspark
cd $HOME\kodigo\leadspark
start .\Propuesta-Tecnica-LeadSpark.docx
start .\Presentacion-Ejecutiva-LeadSpark.pptx
```
Los pasos 1.5 a 1.9 son iguales; solo cambia la copia de carpetas:
```powershell
Copy-Item -Recurse -Force $HOME\kodigo\leadspark\leadspark-kit\.github .
Copy-Item -Recurse -Force $HOME\kodigo\leadspark\leadspark-kit\supabase .
```
Alternativa: instalar **WSL2 con Debian** (`wsl --install -d Debian`) y seguir la sección 1 tal cual.

---------------------------------------------------------------------

## 3. Verificación final (checklist)

- [ ] El documento y la presentación abren y se editan en LibreOffice (Debian) y Word/PowerPoint (Windows).
- [ ] `ci.yml` pasa en verde en un Pull Request de prueba.
- [ ] `schema.sql` se ejecuta sin errores y las tablas muestran RLS activo.
- [ ] Un visitante anónimo puede insertar un lead pero **no** leerlo (probar con la API).
- [ ] `/api/health` responde 200 tras el deploy.
- [ ] El sello "© año **Hugo Jovel Web**" aparece en el footer de la web y de los documentos.
- [ ] Ningún secreto en el repositorio (`git log -p | grep -i "secret"`).
