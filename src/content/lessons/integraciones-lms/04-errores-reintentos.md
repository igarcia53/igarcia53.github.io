---
title: Errores visibles y reintentos
summary: Qué ve quien opera el proceso, cuándo reintentar y cómo no duplicar el efecto.
course: integraciones-lms
module: Laboratorio
kind: laboratorio
order: 4
duration: 15 min
---

Cierra el contrato con el fallo y el reintento. Un conector que solo “devuelve 500” no sirve a soporte ni a la persona que espera un certificado.

En un documento corto, responde:

1. **Error de negocio.** Falta un campo, el alumno no existe, el curso está cerrado. Mensaje legible + código estable.
2. **Error técnico.** Timeout, 502, rate limit. Se puede reintentar; el mensaje interno apunta al `request id`.
3. **Idempotencia.** Si el mismo evento se reenvía, el efecto no se duplica (un certificado, una matrícula, una nota).
4. **Cola o tarea.** Qué queda pendiente, cómo se reanuda solo lo fallido y quién puede forzar un reintento manual.
5. **Corte.** Cómo se detiene una sincronización masiva sin dejar mitad de los registros en un estado desconocido.

Prueba el camino feliz y al menos un fallo de cada tipo en el ambiente de copia. Si el operador no puede distinguir “rechazado por el otro sistema” de “se cayó la red”, el contrato sigue incompleto.
