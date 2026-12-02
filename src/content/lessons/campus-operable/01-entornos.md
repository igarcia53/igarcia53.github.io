---
title: Entornos que se parecen a producción
summary: Local, staging y producción con el mismo contrato de configuración —sin copiar secretos reales.
course: campus-operable
module: Operación
kind: guia
order: 1
duration: 15 min
---

Antes de hablar de escala, fija tres entornos con el **mismo** esquema de configuración:

1. **Local** — desarrollo y demos. Datos ficticios o anonimizados.
2. **Staging** — misma forma que producción (migrations, colas, storage). Sin PII real si puedes evitarlo.
3. **Producción** — el único con secretos vivos y datos de personas.

Cada entorno tiene su `.env` (o secret store) y su URL. Lo que cambia es el valor, no el nombre de las variables. Si staging “funciona distinto” porque faltan colas o el disk es otro, no estás probando el campus: estás probando una mentira cómoda.

Checklist corta:

- Migraciones aplicables en los tres.
- Jobs/colas presentes al menos en staging y producción.
- Backup restaurable documentado (aunque sea manual al inicio).
- Quién puede promover un release y cómo se revierte.
