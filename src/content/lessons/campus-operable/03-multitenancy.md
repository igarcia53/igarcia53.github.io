---
title: Multitenancy a nivel concepto
summary: Una institución, un aislamiento; por qué multi-DB encaja en EdTech y qué no mezclar.
course: campus-operable
module: Tenancy
kind: guia
order: 3
duration: 15 min
---

Cuando varias instituciones comparten el mismo producto, el **tenant** es la frontera: identidad, datos y a menudo la base.

Modelo habitual en plataformas tipo QORASUITE:

1. El borde resuelve **qué institución** está operando (dominio, subdominio o header).
2. El dominio de aplicación (SIS, LMS, Campus) corre con ese contexto.
3. La persistencia apunta a la **DB del tenant** (multi-DB) o a un esquema aislado —nunca a “la tabla de todos mezclados” sin controles duros.

Decisiones que debes dejar escritas:

- ¿Qué es global (catálogo de producto, billing del vendor) y qué es del tenant?
- ¿Cómo se provisiona un tenant nuevo (DB, migraciones, usuario admin)?
- ¿Qué pasa si un job corre sin tenant resuelto?
- ¿Cómo auditas acceso cruzado? (no debería existir en el camino feliz)

Profundiza: el aislamiento no es solo una línea en el diagrama. Es el contrato que evita que la matrícula de una universidad aparezca en el campus de otra. Caso real de producto: [/qorasuite/](/qorasuite/).
