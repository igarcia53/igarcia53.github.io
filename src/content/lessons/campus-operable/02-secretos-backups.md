---
title: Secretos y backups
summary: Dónde viven las claves, cómo se rotan y qué significa “poder restaurar” un campus.
course: campus-operable
module: Operación
kind: laboratorio
order: 2
duration: 15 min
---

Completa esto en un documento interno (sin pegar valores):

1. Lista de secretos: DB, mail, OAuth, storage, webhooks.
2. Dónde se almacenan en cada entorno (gestor de secretos, variables del host, vault).
3. Quién rota y con qué frecuencia. Qué jobs quedan a medias durante la rotación.
4. Backup de base y de archivos: frecuencia, retención, prueba de restore en los últimos 90 días.
5. Acceso de emergencia: quién entra si el dueño habitual no está.

Si no puedes restaurar un backup en staging en un tiempo acotado, no tienes backup: tienes un archivo que nadie ha verificado. En un campus con matrícula y calificaciones, eso es riesgo operativo, no un detalle de infra.
