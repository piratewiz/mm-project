# AGENTS.md - Guía General del Proyecto

> Documento vivo para orientar el trabajo asistido por IA en cualquier proyecto del workspace.

## 📌 Quick Reference
- Objetivo: mantener criterios claros para definir, implementar, probar y documentar cambios de forma consistente.
- Stack: adapta la tecnología al proyecto actual; prioriza TypeScript cuando exista soporte en el repositorio.
- Testing: usa el framework ya adoptado por el proyecto y añade pruebas para los caminos críticos.
- Convenciones: archivos en kebab-case; camelCase para variables y funciones; PascalCase para componentes y clases; UPPER_SNAKE_CASE para constantes.
- Commits: Conventional Commits (`feat`, `fix`, `docs`, `chore`, `test`, `refactor`, `ci`, `perf`).
- Entregable: cambios ejecutables localmente, con criterios de aceptación cubiertos y documentación actualizada cuando aplique.

## 🎯 Propósito y Alcance
- Validar cómo la IA acelera definición, codificación, pruebas y documentación.
- Mantener el alcance alineado con la tarea o historia actual, sin introducir cambios no solicitados.
- Evitar acoplar la guía a un dominio, producto o arquitectura específica.
- No incluir despliegues, integraciones o automatizaciones adicionales salvo que la tarea lo pida.

## 🏗️ Arquitectura de Referencia
```
project-root/
├── src/ or app/               # código principal del proyecto
├── tests/                     # pruebas unitarias, de integración o e2e
├── public/ or assets/        # recursos estáticos si aplican
├── docs/                      # documentación del proyecto
└── package.json               # scripts y dependencias, si aplica
```
- Mantén la estructura coherente con el stack existente.
- Si el proyecto usa monorepo, respeta sus paquetes y límites entre módulos.
- Si hay backend, frontend o librerías compartidas, conserva sus contratos y responsabilidades.

## 🔌 Integración y Datos
- Evita importar datos de forma directa entre capas cuando exista un contrato de API o servicio.
- Valida entradas antes de persistir o enviar a otros sistemas.
- Usa valores configurables para límites, rutas y prefijos cuando el proyecto lo requiera.
- Devuelve estados y errores coherentes: éxito para operaciones válidas, 4xx para errores controlados y 5xx para fallos inesperados.

## 🧩 Guía Funcional
- Define el comportamiento esperado por caso de uso, no por tecnología.
- Cubre estados de carga, vacío, error y éxito cuando la interfaz o el flujo lo necesiten.
- Mantén la edición, visualización y persistencia consistentes entre sí.
- Si un campo o dato depende de una condición de negocio, ocúltalo, límpialo o desactívalo según corresponda.

## 🧭 Flujos Recomendados
- Identifica la entrada del usuario o evento principal.
- Muestra el estado adecuado mientras se procesa la acción.
- Valida antes de guardar o enviar.
- Refresca la vista o el estado local después de una operación exitosa.
- Limpia datos dependientes cuando cambie la condición que los habilita.

## 🛠️ Estándares de Código
- Sintaxis: usa el estándar moderno del proyecto; preferir TypeScript si está disponible.
- Componentes y funciones: pequeños, enfocados y fáciles de probar.
- Estado: usa la solución más simple que encaje con el proyecto; evita introducir complejidad innecesaria.
- Estilos: respeta el sistema de diseño o la convención visual existente.
- Accesibilidad: labels asociados, roles y atributos ARIA cuando correspondan, foco visible y navegación por teclado.
- Manejo de errores: muestra mensajes claros y no silencies fallos relevantes.

## 🛠️ Estándares de Backend
- Usa la versión de runtime definida por el proyecto.
- Expón rutas o comandos claros y consistentes con el dominio.
- Valida y sanitiza entradas antes de procesarlas.
- Si persistes datos en archivos o almacenamiento local, protege la escritura concurrente cuando sea necesario.
- Registra información útil sin generar ruido excesivo.

## ✅ Testing Mínimo
- Añade pruebas para los caminos felices y los errores relevantes.
- Cubre validaciones, persistencia, renderizado y comportamiento condicional cuando aplique.
- Usa mocks o fixtures solo donde aporten claridad y estabilidad.
- No persigas cobertura por sí sola; prioriza valor funcional.

## 🔄 Workflow Git
- Trabaja sobre la rama base definida por el repositorio.
- Usa commits con Conventional Commits.
- En PR o revisión, incluye resumen breve, pruebas ejecutadas y riesgos conocidos.

## 📂 Nombres y Estructura
- Archivos y carpetas en kebab-case salvo que el stack exija otra convención.
- Tests: `*.test.ts[x]` o `*.spec.ts[x]`, junto al código o bajo `tests/`.
- Mantén nombres descriptivos y consistentes con el dominio del proyecto.

## ⚙️ Setup Rápido
- Requisitos: usa la versión de Node, runtime o SDK que indique el proyecto.
- Si el repositorio no tiene estructura definida, crea una base simple y coherente con el stack elegido.
- Scripts: define `dev`, `test` y, si aplica, `build` y `lint`.

## 📄 Documentación y Ayuda IA
- Mantén este AGENTS.md actualizado cuando cambien las reglas de trabajo.
- Pide tests para los cambios funcionales y documentación para APIs, componentes o flujos públicos.
- Registra decisiones importantes en `docs/` o en el PR.

## 🔍 Checklist General
- El cambio resuelve el problema raíz.
- La solución no introduce dependencias o complejidad innecesarias.
- La validación y el manejo de errores están cubiertos.
- Las pruebas relevantes existen y pasan.
- La documentación o notas necesarias quedaron actualizadas.

## 📢 Contacto
- Si falta contexto funcional, revisa la documentación del proyecto o pregunta antes de asumir.
- Si hay dudas técnicas, prioriza simplicidad, consistencia y mantenibilidad.
