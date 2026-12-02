---
title: Probar el plugin en un campus de copia
summary: Checklist corta antes de instalar un local_ en un entorno con datos reales de prueba.
course: componentes-moodle
module: Laboratorio
kind: laboratorio
order: 3
duration: 15 min
videoUrl: https://www.tiktok.com/@ivangarciavega/video/7711450209137577268
---

El esqueleto ya está. Antes de llevarlo a un campus con gente, pásalo por una copia.

1. Instala desde una rama o paquete con `version.php` y cadenas en `lang/en` presentes.
2. Abre Notificaciones / Actualizaciones y confirma que Moodle registra el componente sin error de esquema.
3. Entra con un rol no administrador y verifica permisos: qué ve un docente, qué ve un estudiante.
4. Ejecuta la tarea o la pantalla principal una vez. Revisa el log: sin stack trace, con id de contexto.
5. Desinstala (o desactiva) y comprueba que no quedan páginas rotas ni tablas huérfanas que el upgrade siguiente no sepa manejar.

Si algún paso falla, corrige en la copia. Un plugin local que “casi funciona” en producción se convierte en deuda del próximo upgrade de Moodle.
