---
title: Autenticación entre sistemas
summary: Dónde vive el secreto, cómo se rota y qué no debe aparecer en el log de soporte.
course: integraciones-lms
module: Contrato
kind: guia
order: 3
duration: 15 min
videoUrl: https://www.tiktok.com/@ivangarciavega/video/7714724186706480404
---

Una integración LMS–SIS o LMS–Classroom casi siempre necesita un secreto: un token, una clave de API o un cliente OAuth. El contrato tiene que decir **quién** emite ese secreto, **dónde** se guarda y **quién** puede rotarlo sin redeploy improvisado.

Reglas mínimas:

1. El secreto no viaja en el cuerpo de un ticket ni en un documento compartido. Solo el identificador del cliente o del entorno.
2. Cada ambiente (local, staging, producción) tiene credenciales distintas. Reutilizar la de producción en una copia del campus es un incidente, no un atajo.
3. La rotación está escrita: frecuencia, responsable y qué pasa con las tareas en vuelo mientras cambia el token.
4. El log de soporte guarda el `request id` o el id del registro, no el bearer ni la contraseña.

Si el LMS habla con un sistema externo vía webhooks, valida la firma o el origen en el borde. Un endpoint abierto “porque es interno” termina expuesto cuando alguien publica la URL del campus.

Deja estas cuatro respuestas en el mismo documento del checklist. Sin ellas, el conector puede “funcionar” en la demo y fallar el día que alguien rote la clave.
