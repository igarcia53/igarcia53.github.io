---
title: Operar sin mezclar dominios
summary: Checklist para soporte, upgrades y cambios de periodo sin romper el campus.
course: sis-lms-dominio
module: Operación
kind: laboratorio
order: 3
duration: 15 min
---

Antes de un cambio grande (nuevo periodo, upgrade del LMS, migración de usuarios), valida:

1. El SIS sigue siendo dueño de matrícula; nadie crea usuarios “a mano” en el LMS como atajo permanente.
2. Los jobs de sincronización tienen dueño, ventana horaria y un lugar donde ver fallos con id de registro.
3. Un upgrade de Moodle (o del LMS que uses) no pisa scripts propios que asumen tablas del SIS dentro del núcleo.
4. Soporte sabe a qué sistema mirar según el síntoma: “no aparece en el aula” suele ser matrícula; “no entrega la tarea” suele ser LMS.
5. Hay un ambiente de copia con datos anonimizados para probar el cruce SIS↔LMS.

Si alguna respuesta depende de una persona concreta sin documentación, el dominio vuelve a mezclarse en la práctica aunque el diagrama diga lo contrario.
