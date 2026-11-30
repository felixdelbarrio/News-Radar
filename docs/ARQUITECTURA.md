# Arquitectura

## Componentes

La copia contiene una aplicación Google Apps Script con persistencia en Google Sheets y distribución por Gmail. El proyecto local utiliza Node.js >=24 y módulos ES. `package.json` declara esbuild y una dependencia del clasificador funcional fijada a una revisión concreta.

| Ruta | Responsabilidad orientativa |
|---|---|
| src/server/ | Lógica de servidor |
| src/client/ | Lógica de navegador |
| src/shared/ | Componentes compartidos |
| src/views/, src/styles/, src/design/ | Presentación y diseño |
| src/appsscript.json | Manifiesto Apps Script |
| scripts/ | Build, preview, controles y auditorías |
| tests/ | Contratos y regresiones |
| dist/ | Distribución generada |

## Flujo lógico

```mermaid
flowchart TD
 A[Fuentes] --> B[Recopilación]
 B --> C[Normalización y deduplicación]
 C --> D[Clasificación y traducción]
 D --> E[Datos y generaciones]
 E --> F[Snapshots de lectura]
 F --> G[Novedades / Noticias / Radar]
 E --> H[Selección editorial]
 H --> I[Archivo y entrega]
```

Es un mapa conceptual derivado de los documentos e inventario, no un grafo de llamadas verificado. El inventario incluye pruebas de clasificación incremental, trabajos de recopilación, deduplicación, categorización LLM y recuperación de publicación. No se certifican aquí modelos, prompts, cuotas ni orden exacto de ejecución.

## Persistencia y publicación

La documentación de snapshots describe `DashboardSnapshots` como almacenamiento de vistas materializadas comprimidas (gzip/base64), fragmentadas en celdas de hasta 40.000 caracteres, con dos espacios por vista y hasta 64 fragmentos por espacio. Se escribe el espacio inactivo y se publica el manifiesto al final; la lectura valida generación, orden y SHA-256. La pérdida de caché rápida no debe invalidar el almacenamiento persistente. Una vista ausente o inválida permite cálculo normal y solicitud de regeneración.

La revisión incorpora aplicación, configuración, noticias, taxonomía, traducciones y período. Los trabajos de snapshots se agrupan y la documentación asigna prioridad a recopilación diaria y clasificación. No materializar permisos ni datos personales en vistas compartidas.

## Persistencia editorial

`NewsletterEdiciones.editorial` conserva tarjetas, recuentos y contexto necesarios para reproducir la edición. Evita duplicar el corpus completo y agrega descartes por motivo. Google Sheets limita cada celda a 50.000 caracteres; validar antes de escribir para evitar contenido parcial.

`NewsletterEnvios` conserva la memoria de entregas por correo normalizado. La documentación describe huellas SHA-256 de URL canónica y titular/extracto normalizados, reserva previa a Gmail y conservación de la reserva ante resultado incierto. La política de reutilización depende de la cadencia (ver Funcional). No reconstruir huellas históricas a partir de filtros actuales ni podar este historial como si fuera telemetría.

Referencias para verificar en `tests/`: `dashboard-snapshots.test.mjs`, `ingestion-generations.test.mjs`, `incremental-storage.test.mjs`, `publication-dependency-recovery.test.mjs`, `newsletter-storage-limits.test.mjs`, `newsletter-periods-and-recipient-history.test.mjs`, `mail.test.mjs`.
