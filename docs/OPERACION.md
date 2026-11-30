# Operación

## Desarrollo local

Requisitos declarados: Node.js >=24 y npm. Desde la raíz:

```sh
npm ci
npm run build
npm run preview
npm run verify
```

Comandos confirmados en package.json:

| Comando | Finalidad |
|---|---|
| npm run build | Generar distribución mediante scripts/build.mjs |
| npm run check:dist | Comprobar distribución |
| npm run check | Ejecutar scripts/check.mjs |
| npm test | Build previo y tests Node con concurrencia 2 |
| npm run test:coverage | Build previo y cobertura |
| npm run verify | Check y cobertura |
| npm run preview | Build previo y vista local |

La instalación y los comandos no se han ejecutado durante esta consolidación. La documentación histórica menciona un umbral de cobertura superior al 80 %; verificar la política vigente en `scripts/coverage-policy.mjs` antes de asumirlo.

## Publicación

Procedimiento recomendado, sujeto a contraste con la configuración vigente:

1. Confirmar revisión de develop, cambios de contratos y resultados de verificación.
2. Identificar versión desplegada y generación activa; realizar respaldo nativo verificable de Sheets cuando haya cambios de datos o configuración.
3. Generar dist y revisar manifiesto, permisos y archivos.
4. Publicar mediante el procedimiento autorizado del proyecto, conservando URL y controles de acceso.
5. Ejecutar únicamente migraciones requeridas por el cambio y comprobar lectura, generación, snapshots y telemetría. No enviar correos reales como prueba sin autorización.
6. Si falla la validación, conservar o restaurar la versión y los datos compatibles mediante el mecanismo de recuperación aplicable.

## Mantenimiento y diagnóstico

Distinguir fallos de fuente, recopilación, clasificación, publicación, lectura y entrega. Revisar estado del trabajo, progreso, generación activa y errores antes de reintentar. No marcar un trabajo incompleto como correcto ni publicar derivados sin validar. Preservar noticias originales, identidades y ediciones archivadas.

La documentación describe `initializeConfiguration` para inicialización y migraciones de configuración, y `reportFunctionalRuleUpgrade`, `applyFunctionalRuleUpgrade` y `rollbackFunctionalRuleUpgrade` para una actualización funcional concreta. Confirmar su disponibilidad y precondiciones en el código antes de ejecutarlas; no son pasos universales de cada publicación.

Medir rendimiento separando servidor, transporte RPC y renderizado. Comparar el mismo corpus, filtros y revisión; distinguir aciertos de caché y snapshots. No utilizar mediciones históricas como SLA vigente. Preservar historial de entregas y adopción según sus contratos; no aplicar políticas de poda indiscriminadas.

## Verificación antes de sustituir docs/

- Buscar referencias a docs/ en README raíz, scripts, tests y workflows. El inventario contiene auditorías y benchmarks que podrían consumir o generar JSON y recursos de presentación. Conservar o reubicar cualquier fixture necesario antes de retirar archivos.
- Contrastar los documentos con el código de develop y ejecutar los controles de distribución, tests y cobertura.
- Revisar especialmente `tests/configuration.test.mjs`, `job-progress-recovery.test.mjs`, `maintenance-recovery.test.mjs`, `distribution.test.mjs`, `newsletter-presentation.test.mjs` y `coverage.test.mjs`.

No se certifica el estado productivo, la ejecución de CI ni la ausencia de dependencias de los documentos antiguos en esta edición.
