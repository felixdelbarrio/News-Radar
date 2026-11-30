# Funcional

## Alcance de negocio

Empresas, instituciones, pymes y autónomos. Se incluyen capacidades digitales para clientes y herramientas internas de banca de empresas cuando existe evidencia de una función bancaria. Se excluyen consumo particular, noticias corporativas sin funcionalidad y menciones incidentales. Una referencia a IA o a un banco no basta para justificar relevancia.

## Lectura

Novedades, Noticias y Radar son las tres vistas de lectura identificadas. La documentación describe ventanas naturales de quincena, trimestre y año, con retroceso de un período si no hay publicaciones elegibles en la selección predeterminada. Los filtros personalizados y las ediciones archivadas tienen cálculo independiente. Existen filtros geográficos, búsqueda textual y variantes de idioma. La geografía desconocida no debe convertirse en un país supuesto.

## Clasificación

El catálogo funcional distingue bloques y subfunciones mediante identidades canónicas. No duplicar el catálogo en Markdown: mantenerlo en su fuente operativa. Los nombres, descripciones, alias y contexto bancario aportan evidencia; una función genérica conocida puede quedar en Otros del bloque cuando no existe detalle suficiente.

| Evidencia | Interpretación |
|---|---|
| Pago con tarjeta corporativa | Tarjetas |
| Transferencia financiada con tarjeta | Pagos; el instrumento no sustituye la operación |
| TPV, SoftPOS o aceptación comercial | Adquirencia |
| API/MCP para saldos, movimientos o pagos | Canal API con contexto bancario |
| Agente para clientes o gestores | Función bancaria demostrada, no una categoría inventada de IA |

La cobertura de prensa no mide inversión, adopción, cuota ni éxito comercial. Los recuentos deben interpretarse dentro de su corpus y período.

## Newsletters

Según la documentación editorial más reciente revisada:

| Cadencia | Ventana | Enfoque |
|---|---|---|
| Quincenal | 1–15 o 16–fin de mes | Ejemplos por subpalanca |
| Trimestral | Trimestre natural | Resumen ejecutivo, temas, entidades y pulso mensual |
| Anual | Año natural | Comparación local, grupo y mercado |

La disponibilidad de entrega se documenta para el primer lunes, miércoles o viernes posterior al cierre, respectivamente. Las pruebas utilizan el período actual; una suscripción nueva o editada empieza tras su siguiente cierre.

La comparación anual utiliza corpus disjuntos: entidades de la geografía seleccionada, BBVA fuera de ella dentro del ámbito configurado y otras entidades internacionales identificadas. La trimestral puede usar corpus solapados: no sumar sus totales. Las diferencias de porcentajes se expresan en puntos porcentuales y no se presenta ausencia de corpus como cero.

La selección prioriza novedades para el destinatario, relevancia y recencia. Se documentan hasta tres ejemplos, sujetos a briefingLimit. La quincenal excluye contenido ya recibido; trimestral y anual pueden reutilizar ejemplos cuando no hay alternativas. Una edición sin ejemplos útiles no se envía. Los enlaces históricos deben reproducir los filtros y recuentos de la edición archivada.

Referencias para verificar: `tests/business-policy.test.mjs`, `functional-quality.test.mjs`, `geography-resolution-and-subzones.test.mjs`, `newsletter-cadences.test.mjs`, `newsletter-editorial-selection.test.mjs` y `newsletter-comparison.test.mjs` (todos bajo `tests/`).
