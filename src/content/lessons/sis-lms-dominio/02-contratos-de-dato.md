---
title: Contratos de dato entre SIS y LMS
summary: Identificadores estables, estados y el momento en que un lado solo lee.
course: sis-lms-dominio
module: Dominio
kind: guia
order: 2
duration: 20 min
---

Con el dueño de cada dato claro, define el **contrato**:

1. **Identificador estable.** El id que cruza sistemas no debería ser el nombre del curso ni el correo a pelo. Usa un código de matrícula, un uuid o el id externo que el SIS ya emite.
2. **Estados explícitos.** “Activo”, “retirado”, “suspendido” tienen que mapearse. Un estado inventado en el LMS (“oculto”) no debería significar baja académica en el SIS.
3. **Dirección del flujo.** Matrícula SIS→LMS; consolidado de notas LMS→SIS (si aplica). Documenta también qué no se sincroniza.
4. **Momento.** ¿Al matricular? ¿Cada noche? ¿Al cerrar el periodo? El timing evita que un alumno vea el aula un día y desaparezca al siguiente sin explicación.

Si trabajas en un ecosistema tipo QORASUITE, este contrato es la frontera del producto: unificar la experiencia no implica mezclar las tablas ni los roles de cada capa. El caso completo —SIS, LMS y Campus con capacidades tipo ERP, Laravel/Vue/Inertia, multitenant multi-DB— está en [/qorasuite/](/qorasuite/).
