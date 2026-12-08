# Bitácora Docente · Artes Visuales 2026–2027

Aplicación web ligera para registrar avances de clase, incidencias, acuerdos y reconocimientos de los grupos **1° A–F** y **2° A–D**, sincronizada en tiempo real con Google Sheets y lista para usar en **Mac y iPhone**.

## Acceso en vivo (GitHub Pages)
- **App web:** `https://karocris-design.github.io/bitacora-docente-artes-2026-2027/`

## Conectar con Google Sheets
1. Abre tu hoja **Bitácora Docente Artes 2026-2027** en Google Sheets.
2. Ve a **Extensiones → Apps Script**.
3. Reemplaza el contenido de `Code.gs` por el código incluido en [`Code.gs`](./Code.gs) (o cópialo desde el botón **Conectar Sheets** dentro de la app) y guarda.
4. Haz clic en **Implementar → Nueva implementación → Aplicación web**:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquier usuario
5. Copia la URL generada (`https://script.google.com/macros/s/.../exec`), abre la app, pulsa **Conectar Sheets**, pégala y haz clic en **Conectar**.
6. Usa el botón **Copiar enlace para otro dispositivo** dentro del modal para abrirlo en tu iPhone o Mac sin tener que volver a pegar la URL manualmente.

## Instalar como app en iPhone y Mac
- **iPhone (Safari):** Abre la URL en Safari → toca el botón **Compartir** → **Agregar a inicio**.
- **Mac (Safari):** Abre la URL en Safari → menú **Archivo → Agregar al Dock…**.
