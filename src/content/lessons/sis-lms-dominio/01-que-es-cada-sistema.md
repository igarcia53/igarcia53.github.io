---
title: Qué resuelve el SIS y qué el LMS
summary: Separar gestión académica de aprendizaje virtual antes de dibujar APIs.
course: sis-lms-dominio
module: Dominio
kind: guia
order: 1
duration: 15 min
videoUrl: https://www.tiktok.com/@ivangarciavega/video/7714422073271045382
---

El **SIS** (Student Information System) suele mandar sobre personas, programas, periodos lectivos, matrículas y estados administrativos. El **LMS** manda sobre el aula: contenidos, actividades, entregas, participación y, a menudo, la calificación de la actividad.

Cuando los dos escriben el mismo dato —por ejemplo el nombre del curso o la nota final— aparece el conflicto. Antes de unificar pantallas o “sincronizar todo”, escribe una tabla corta:

| Dato | Dueño | El otro sistema |
| --- | --- | --- |
| Matrícula / inscripción | SIS | LMS la recibe |
| Estructura del aula | LMS | SIS no la edita |
| Nota de actividad | LMS | SIS puede recibir el consolidado |
| Estado académico del periodo | SIS | LMS no lo redefine |

Esta tabla es el dominio. Sin ella, cualquier conector termina peleanando por el mismo registro.
