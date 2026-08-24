# Conectar ARGOS con Google Sheets

La hoja de destino ya está fijada en el receptor:

- Spreadsheet ID: `15PIdq_OUKQHGTJvrdQ38eJjLM0jo34yA5pj1u1trjZs`
- Pestaña: `gid=0`

## Activación en Google

1. Abre la hoja y entra a **Extensiones → Apps Script**.
2. Reemplaza el contenido de `Code.gs` por el archivo `google-apps-script/Code.gs` de este proyecto.
3. En **Configuración del proyecto → Propiedades de la secuencia de comandos**, crea `ARGOS_WEBHOOK_TOKEN` con una clave privada larga.
4. Pulsa **Implementar → Nueva implementación → Aplicación web**.
5. Elige **Ejecutar como: Yo** y permite acceso a cualquier usuario que tenga la URL.
6. Copia la URL terminada en `/exec`.

## Activación en la landing

Crea `.env.local` basándote en `.env.example` y coloca:

- La URL `/exec` en `GOOGLE_SHEETS_WEBHOOK_URL`.
- La misma clave privada en `GOOGLE_SHEETS_WEBHOOK_TOKEN`.

Reinicia el servidor local. Los nuevos leads aparecerán como filas con fecha, ID, nombre, apellido, email, celular, cargo, empresa, país y origen.
