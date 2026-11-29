# Pescasur Arequipa — sitio web

Sitio estático listo para Vercel. No necesita build ni dependencias.

## Incluye

- 48 productos con foto, nombre y descripción verificados uno por uno con visión artificial.
- Los 5 modelos de atarraya muestran precio exacto leído del catálogo (S/ 140 a S/ 200).
- Los demás productos sin precio claro se muestran como "Consultar precio".
- Buscador y filtros combinables por categoría.
- Catálogos completos incrustados: recorre las 4 guías oficiales página por página sin salir de la web.
- Secciones de catálogos, cómo comprar, precios destacados y preguntas frecuentes.
- Formulario que abre WhatsApp con el producto seleccionado.
- Datos estructurados JSON-LD para SEO.

## Subir a Vercel desde la computadora

1. Instala Node.js y la CLI de Vercel:

   ```powershell
   npm install -g vercel
   ```

2. Entra a la carpeta del sitio:

   ```powershell
   cd "C:\Users\gabri\OneDrive\Desktop\copiloto\pescasur-web"
   ```

3. Inicia el despliegue de prueba:

   ```powershell
   vercel
   ```

4. Cuando pregunte:
   - **Set up and deploy?** Sí.
   - **Which scope?** Tu cuenta.
   - **Link to existing project?** No, si es nuevo.
   - **Project name?** `pescasur-arequipa` (o el que prefieras).
   - **Directory?** `./`
   - **Build command?** Déjalo vacío.
   - **Output directory?** Déjalo vacío o `.`.
   - **Development command?** Déjalo vacío.

5. Para publicar en producción:

   ```powershell
   vercel --prod
   ```

## Subir a Vercel desde GitHub

1. Crea un repositorio nuevo en GitHub.
2. Sube **el contenido de esta carpeta** como raíz del repositorio:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `vercel.json`
   - `assets/`
3. En Vercel: **Add New → Project → Import** el repositorio.
4. Configuración:
   - **Framework Preset:** Other / Static.
   - **Root Directory:** `./` si subiste el contenido de esta carpeta; `pescasur-web` si subiste toda la carpeta de trabajo.
   - **Build Command:** vacío.
   - **Output Directory:** vacío o `.`.
5. Haz clic en **Deploy**.

## Verificación después de publicar

- La portada debe mostrar el logo circular de Pescasur Arequipa.
- Las 11 fotos de productos deben cargar.
- Los filtros de categorías deben funcionar.
- Todos los enlaces de WhatsApp deben usar `918 923 221`.
- El TikTok debe apuntar a `@pescasurarequipa`.

## Notas

- Los catálogos originales pueden contener datos antiguos. Este sitio no reproduce esos datos y pide confirmar disponibilidad por WhatsApp.
- No subas a Vercel la carpeta `catalogos-revisados`, capturas ni archivos temporales.
