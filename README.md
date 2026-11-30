# BBVA Empresas · EDC News Radar

News Radar es una aplicación de inteligencia competitiva que permite seguir la evolución de la banca digital a partir de noticias públicas, identificar novedades funcionales y comparar la actividad editorial de entidades y geografías. Está orientada a Empresas e instituciones (incluidas pymes y autónomos), con soporte para Retail.

La aplicación utiliza Google Apps Script, Google Sheets y Gmail API. La versión del código se define en `RADAR.version`, en [`src/server/config/Config.gs`](src/server/config/Config.gs).

## Funcionalidades

| Vista | Propósito | Período inicial |
| --- | --- | --- |
| Novedades | Identificar lanzamientos, mejoras de oferta y alianzas | Quincena natural |
| Noticias | Explorar, filtrar y consultar las publicaciones originales | Trimestre natural |
| Radar | Comparar cobertura, entidades, geografías y evolución temporal | Año natural |
| Newsletter | Gestionar suscripciones y consultar ediciones | Según periodicidad |
| Administración | Gestionar configuración, fuentes, trabajos, auditoría y seguimiento operativo | Según herramienta |

La selección inicial prioriza Empresas e instituciones y Canal digital. Los filtros y catálogos permiten adaptar el ámbito de lectura. Las newsletters admiten cadencias quincenal, trimestral y anual, con ventanas naturales y criterios propios de cada suscripción.

La clasificación funcional utiliza un catálogo de capacidades bancarias, reglas y evidencias. La revisión LLM externa complementa la clasificación determinista mediante un contrato de importación; no convierte una inferencia en un hecho verificado. La cobertura de prensa no equivale a cuota de mercado, inversión, adopción ni disponibilidad comercial. El enlace original permite contrastar cada noticia.

## Arquitectura

```mermaid
flowchart LR
    A[Fuentes públicas] --> B[Recopilación y normalización]
    B --> C[Deduplicación y clasificación]
    C --> D[(Google Sheets)]
    D --> E[Generaciones y snapshots]
    E --> F[WebApp Apps Script]
    D --> G[Selección editorial]
    G --> H[Gmail API]
    I[Configuración de negocio] --> B
    I --> C
```

- **Frontend:** HTML, CSS y JavaScript modular, empaquetado con esbuild; comunicación RPC con Apps Script.
- **Servidor:** módulos `.gs` separados por responsabilidad; autorización en endpoints públicos y lógica de negocio compartida con la vista local.
- **Persistencia:** Google Sheets conserva noticias, candidatos, configuración, catálogos, clasificación, ediciones, entregas y registros operativos.
- **Publicación de datos:** generaciones aisladas y snapshots verificables protegen la lectura ante trabajos incompletos; la caché acelera las consultas, pero no sustituye al almacenamiento persistente.
- **Correo:** Gmail API, con remitente autorizado y registro persistente de entregas. Los resultados inciertos requieren revisión antes de repetir un envío.

## Estructura del repositorio

```text
src/
  client/       Cliente y funcionalidades de interfaz
  server/       Servicios y lógica de negocio Apps Script
  shared/       Lógica compartida
  views/        Plantillas HTML
  styles/       Estilos
  design/       Tokens de diseño
  appsscript.json
assets/         Configuración inicial y recursos
scripts/        Build, comprobaciones y herramientas locales
tests/          Pruebas y fixtures
dist/           Distribución generada para Apps Script
docs/           Documentación funcional, técnica y operativa
.github/        Automatización de integración continua
```

`src/` y `assets/` son las fuentes de la distribución. `dist/` se versiona para garantizar su trazabilidad y no debe editarse directamente. La configuración de negocio efectiva reside en Sheets; los valores iniciales del repositorio no representan necesariamente los valores de producción.

## Desarrollo local

Requisitos: Node.js 24 o superior, npm y GNU Make. Consultar `.nvmrc` para la versión de referencia.

```sh
make install
make run
```

Abrir <http://127.0.0.1:4173>. Para cambiar el puerto: `make run PORT=4180`. Para detener el servidor: `make kill`.

Para explorar Administración en local, ejecutar `PREVIEW_ADMIN=1 make run`. La vista local trabaja con datos de muestra y servicios simulados; no acredita permisos corporativos ni comportamiento real de Google, y no envía correos reales.

| Comando | Función |
| --- | --- |
| `make build` | Generar la distribución |
| `make check-dist` | Verificar que la distribución coincide con las fuentes |
| `make check` | Ejecutar comprobaciones de integridad |
| `make test` | Ejecutar pruebas |
| `make verify` | Ejecutar comprobaciones y cobertura |
| `make preview` | Generar una vista autónoma |
| `make codeql` | Preparar fuentes para análisis CodeQL |
| `make clean` | Limpiar archivos generados |

## Integración y publicación

`develop` es la rama de integración y referencia del desarrollo. `master` contiene las versiones estables. Crear ramas de trabajo desde `develop`, integrar mediante pull request y promover a `master` desde `develop`.

Antes de publicar:

```sh
make build check-dist verify
```

1. Actualizar `RADAR.version` conforme al alcance del cambio e incluir fuentes y distribución en el mismo commit.
2. Revisar los checks de CI, las pruebas y las implicaciones de configuración o migración.
3. Verificar el respaldo de producción y la posibilidad de recuperación cuando el cambio afecte a datos.
4. Actualizar manualmente los archivos de `dist/` en Apps Script, sin conservar módulos obsoletos. En instalaciones nuevas, utilizar `setupRadar`; en actualizaciones, revisar los requisitos de `initializeConfiguration` y las migraciones específicas.
5. Publicar una nueva versión de la WebApp y verificar acceso, lecturas, generación activa, trabajos y, cuando corresponda, entrega de newsletters.

El build y las pruebas locales no despliegan la aplicación ni certifican el funcionamiento de producción. No ejecutar migraciones o envíos reales como parte de una comprobación local.

## Documentación

| Documento | Contenido |
| --- | --- |
| [Índice](docs/README.md) | Organización de la documentación |
| [Funcional](docs/FUNCIONAL.md) | Alcance, reglas de negocio y experiencia de usuario |
| [Arquitectura](docs/ARQUITECTURA.md) | Componentes, flujos y contratos técnicos |
| [Operación](docs/OPERACION.md) | Configuración, mantenimiento, recuperación y pruebas |

Actualizar estos documentos cuando cambie el comportamiento del sistema. El historial de cambios pertenece a Git; los catálogos, contratos y reglas ejecutables deben mantenerse en sus fuentes correspondientes.

## Seguridad y licencia

Consultar [SECURITY.md](SECURITY.md) y [LICENSE](LICENSE). No incorporar credenciales, datos corporativos, copias de producción ni información personal a Git. La autorización se aplica en el servidor; ocultar una opción en la interfaz no sustituye el control de acceso.

Los logotipos y las tipografías conservan los derechos de sus respectivos titulares.
