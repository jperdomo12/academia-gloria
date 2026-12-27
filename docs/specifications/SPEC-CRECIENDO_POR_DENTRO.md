# 🌱 Creciendo por Dentro
## Especificación funcional · Academia Gloria Valentina

| Campo | Valor |
|---|---|
| **Ruta oficial** | `docs/specifications/SPEC-CRECIENDO_POR_DENTRO.md` |
| **Código** | SPEC-CRECIENDO_POR_DENTRO |
| **Versión** | 1.8 |
| **Estado** | Activo |
| **Fecha de origen** | Agosto 2026 |
| **Última actualización** | 27/12/2026 |
| **Propietario** | Producto · Creciendo por Dentro |
| **Responsables** | Product Owner + AI Collaborator |
| **Ámbito** | Comportamiento funcional del módulo Creciendo por Dentro y su Motor de Semillas |

## 🔗 Documentos relacionados

| Documento / fuente | Relación |
|---|---|
| `docs/FOUNDATION.md` | **Fundamenta:** propósito humano, dignidad, acompañamiento y límites no clínicos. |
| `docs/project/ADN_ACADEMIA_GLORIA_VALENTINA.md` | **Fundamenta/complementa:** principios estables de producto. |
| `docs/specifications/SPEC-CRECIENDO_POR_DENTRO_MULTI_ESCENARIO.md` | **Gobierna:** Fase A curada del piloto Yo sí puedo, compatibilidad histórica y validación familiar. |
| `docs/product/DESIGN-MOTOR_SEMILLAS-v1.0.md` | **Diseña:** decisiones de producto del Motor de Semillas. |
| `docs/models/MODEL_MOTORES_DE_APRENDIZAJE.md` | **Modela:** patrón Motor → sesión → evidencia. |
| `docs/standards/STD-CRECIENDO_POR_DENTRO_SEMILLAS.md` | **Gobierna:** creación, imagen, integración, documentación y cierre de nuevas Semillas. |
| `docs/manuales/GUIA-SEMILLAS-CRECIENDO-POR-DENTRO.md` | **Explica:** propósito, práctica y aspectos observables de las Semillas para familias y profesionales. |
| `docs/standards/STD-LIA.md` | **Gobierna:** comportamiento transversal de Lía. |
| `docs/standards/STD-MIS_TAREAS_Y_MISIONES.md` | **Gobierna:** Misiones, evidencia, finalización, revisión y Persona Activa. |
| `docs/standards/STD-SEGUIMIENTO_Y_MOTIVACION.md` | **Gobierna:** seguimiento y motivación no punitiva. |
| `docs/standards/STD-USUARIOS_ROLES_Y_ACCESOS.md` | **Gobierna:** Usuario, Persona Activa, relaciones y permisos. |
| `mi-universo/creciendo-por-dentro/` | **Implementa:** módulo actual. |
| `compartido/api/academia.js` | **Implementa:** persistencia de sesiones e integración con evidencias. |

## 🕘 Historial de versiones

| Versión | Fecha | Responsables | Cambios |
|---|---:|---|---|
| 1.8 | 27/12/2026 | Product Owner + AI Collaborator | Cierre técnico: #313 aprobada, integrada y publicada; Pages #912 success, HTML y JS públicos idénticos al commit aprobado. Uso familiar pendiente. |
| 1.8-rc | 27/12/2026 | Product Owner + AI Collaborator | PO aprueba «Elegir una Semilla»: navegación explícita al catálogo existente, con elección por tarjeta y conservación del contexto de Misión. Candidata validada en navegador local; integración pendiente. |
| 1.7 | 27/12/2026 | Product Owner + AI Collaborator | Cierre técnico de acceso alumno y nuevo nombre: #311 aprobada e integrada, Pages #910 exitosa y seis archivos públicos verificados. Consulta voluntaria; sin ampliación de permisos. |
| 1.7-rc | 27/12/2026 | Product Owner + AI Collaborator | PO aprueba acceso voluntario a la guía también para alumnos y nuevo nombre «Guía del módulo Creciendo por Dentro». Candidata; conserva autenticación, permisos y contenido común. |
| 1.6 | 27/12/2026 | Product Owner + AI Collaborator | Cierre técnico de la ampliación de la guía adulta: #309 aprobada e integrada, Pages #908 success y cinco archivos públicos verificados. Uso familiar/profesional pendiente. |
| 1.6-rc | 27/12/2026 | Product Owner + AI Collaborator | Evolución adulta aprobada: orientación práctica, fichas individuales y recorridos de habilidades complementarias; guía existente, sin cambios del Motor ni permisos. Candidata a revisión. |
| 1.5 | 02/11/2026 | Product Owner + AI Collaborator | Sincroniza el contrato general con escenario opcional de Misión para una sola Semilla; fuente de detalle en SPEC Misiones y SPEC multi-escenario. No cambia el contenido ni la compatibilidad histórica. |
| 1.4 | 02/11/2026 | Product Owner + AI Collaborator | Incorpora Fase A multi-escenario como evolución aditiva del Motor: piloto único, selector, sesión e histórico compatibles y Misiones por semillaId. Prueba familiar pendiente. |
| 1.3 | 15/09/2026 | Product Owner + AI Collaborator | Incorpora la guía para familias y profesionales como capacidad real del módulo: acceso desde Creciendo por Dentro para USER adultos autorizados, separación respecto de la experiencia infantil, uso del Rol autenticado para decidir visibilidad y documentación de acompañamiento sincronizada con el catálogo. |
| 1.2 | 04/09/2026 | Product Owner + AI Collaborator | P2. Activa la especificación contra el producto implementado. Corrige ruta/modelo relacionados, sustituye lenguaje de piloto futuro por estado real, alinea Semilla/Misión con STD-011, incorpora Persona Activa, catálogo `semillas.json`, sesión + evidencia, historial actual, límites de voz/privacidad y separa Jardín completo/backlog como evolución futura. |
| 1.1 | Agosto 2026 | Product Owner + AI Collaborator | Incorporó expresión oral, grabación, integración con Misiones, contenido configurable, historial e insumos del piloto. |
| 1.0 | Agosto 2026 | Product Owner + AI Collaborator | Primera definición integral de Creciendo por Dentro, Semillas y primera experiencia inspirada en DESC. |

## 🧭 Resumen de contenido

Propósito y capacidades actuales; catálogo, recorrido, sesiones e integración con Misiones. La SPEC multi-escenario gobierna exclusivamente el piloto curado y sus criterios de aceptación.

---

## 🎯 1. Propósito

Definir **qué debe hacer Creciendo por Dentro**, qué experiencia ofrece al alumno y qué límites deben mantenerse al evolucionarlo.

El módulo acompaña la práctica de habilidades personales, comunicativas, emocionales y sociales mediante experiencias breves denominadas **Semillas**.

No es una herramienta clínica. No diagnostica, no interpreta psicológicamente a la Persona y no sustituye a familia, docentes, logopedas, psicólogos u otros profesionales.

---

## 🌿 2. Estado actual

Creciendo por Dentro está **implementado** dentro de:

```text
Mi Universo
└── 🌱 Creciendo por Dentro
```

La capacidad actual dispone de:

- catálogo configurable `semillas.json`;
- filtros por familia;
- acceso libre;
- acceso desde una Misión compatible mediante `misionId`;
- recorrido guiado por pasos;
- selector previo solo cuando la Semilla declara `escenarios`; `Yo sí puedo` conserva una tarjeta y ofrece tres situaciones;
- respuestas seleccionadas y respuestas propias;
- dictado de respuestas propias cuando el navegador lo permite;
- construcción de una frase/respuesta final;
- grabación y transcripción opcionales;
- repetición;
- persistencia de sesiones mediante `Academia.semillas`;
- evidencia `semilla_completada` cuando existe Misión válida;
- actualización de progreso de la Misión;
- historial de Semillas guardadas;
- Persona Activa;
- navegación compartida y retorno contextual;
- cierre positivo y celebración;
- guía del módulo para alumnos, familias y profesionales;
- acceso voluntario a esa guía desde el propio módulo para USER autenticados con contexto válido, incluidos alumnos.

La existencia de ideas históricas como un Jardín Personal completo o informes longitudinales **no significa que estén implementadas**.

---

## 🧭 3. Principios funcionales

1. **No se evalúa a la Persona.** Una emoción, opinión o necesidad no se trata como correcta/incorrecta.
2. **Se guía sin imponer.** Se ofrecen estructura, ejemplos y opciones sin apropiarse de la voz del alumno.
3. **Una Semilla trabaja un propósito principal reconocible.**
4. **El alumno conserva control.** Puede repetir, volver, cambiar respuestas y salir sin mensajes punitivos.
5. **La voz es una vía de práctica, no una obligación.**
6. **La transcripción y métricas observables son educativas/orientativas, nunca diagnósticas.**
7. **El cierre reconoce práctica y esfuerzo, no “acierto emocional”.**
8. **La privacidad y el mínimo dato necesario son parte del diseño.**
9. **El módulo acompaña; no sustituye acompañamiento humano.**
10. **La experiencia debe invitar a regresar sin generar dependencia artificial.**

---

## 🌱 4. Concepto de Semilla

Una **Semilla** es una experiencia breve para practicar una habilidad personal, comunicativa, emocional o social.

Una Semilla puede contener:

- título y propósito;
- familia;
- situación;
- pasos;
- opciones y ayudas;
- nivel de apoyo;
- recursos visuales o auditivos;
- plantilla de respuesta cuando corresponde;
- cierre.

Una Semilla **no es**:

- examen;
- test psicológico;
- diagnóstico;
- clasificación de personalidad;
- recompensa;
- ranking.

### 4.1 Semilla y Misión

Una Semilla puede realizarse:

```text
libremente
```

o dentro del contexto de una:

```text
Misión / Tarea
```

En el modelo vigente, **Tarea y Misión son dos perspectivas de una misma asignación**, no una jerarquía obligatoria `Misión → Tarea`.

Cuando una Semilla pertenece a una Misión:

```text
Misión
  ↓ abre Creciendo por Dentro con contexto
Semilla realizada
  ↓
sesión guardada
  ↓
evidencia semilla_completada
  ↓
progreso / revisión de la Misión
```

La evidencia referencia la sesión; no debe copiar todo el contenido personal dentro de la Misión.

---

## 👤 5. Persona Activa y acceso

La experiencia opera sobre la **Persona Activa** autorizada.

Debe preservarse la diferencia entre:

```text
Usuario autenticado
Persona propia
Persona Activa
```

La sesión, historial y evidencia deben pertenecer al contexto correcto.

Un adulto relacionado puede consultar el trabajo únicamente conforme a su Relación/nivel y a las reglas de seguridad vigentes.

La UI no sustituye Firestore Rules.

### 5.1 Guía del módulo Creciendo por Dentro

Creciendo por Dentro dispone de una única guía explicativa consultable por alumnos, familias y profesionales:

```text
mi-universo/creciendo-por-dentro/guia-familias-profesionales.html
```

Su propósito es explicar, en lenguaje comprensible:

- qué son las Semillas;
- cómo utilizarlas y acompañarlas;
- cómo pueden interpretarse prudencialmente en conversación con profesionales;
- qué situación aborda cada Semilla;
- cuál es su objetivo;
- cómo se practica;
- qué puede ser útil observar;
- y cuál es su mensaje clave.

La guía es una consulta voluntaria, independiente de la práctica de Semillas y sin evaluación de respuestas. Conserva el lenguaje riguroso orientado a familias y profesionales, ahora accesible también a los alumnos para favorecer su autonomía.

Regla vigente aprobada por el PO (27/12/2026):

- USER autenticado, activo y con contexto válido (incluido rol alumno): puede ver el acceso «Guía del módulo Creciendo por Dentro» y consultar la misma guía directamente.
- Sin autenticación: retorna al login. USER inactivo o con contexto no válido: no se muestra la guía.
- La Persona Activa no determina el acceso a este contenido común. Se conservan las comprobaciones del modelo vigente; la guía no concede acceso a gestión de Misiones, sesiones, respuestas ni datos personales.

Se conserva la URL existente para enlaces y navegación; no hay una segunda guía ni una práctica obligatoria.

**Validación del acceso (27/12/2026):** `tests/guia-semillas-browser.cjs` y `tests/semilla-013-browser.cjs` superadas en Chromium real con identidades/SDK/medios controlados: entrada desde catálogo por gestión, consulta y alumno, URL directa y anclas de fichas, 13 fichas y cinco recorridos, retorno de usuario inactivo y anónimo, cero escrituras educativas; cinco anchos (320/390/768/1024/1440), teclado/foco y revisión visual del título y acceso en móvil/escritorio. Regresión de 013 completa; aviso decorativo 404 preexistente. Pendiente validación de uso con cuentas reales.

**Cierre de acceso alumno (27/12/2026):** [PR #311](https://github.com/jperdomo12/academia-gloria/pull/311) aprobada expresamente por el PO e integrada en `main` (`794f5f8ddfc74c139f87a2ed8769b5a73597278e`), con el árbol de archivos probado. [Pages #910](https://github.com/jperdomo12/academia-gloria/actions/runs/52103841143) completada con éxito para ese commit. Verificación pública HTTP 200: página del módulo, script de acceso, HTML/JS/CSS de guía y catálogo JSON: seis hashes Git idénticos al producto revisado. Sin cambios de catálogo, Motor, Misiones, datos o costes. Publicada para validación de uso; no declarada estable.

La fuente documental de acompañamiento es:

```text
docs/manuales/GUIA-SEMILLAS-CRECIENDO-POR-DENTRO.md
```

La presentación web debe mantenerse coherente con esa guía oficial y con el catálogo activo.

**Evolución aprobada por el Product Owner (27/12/2026):** ampliar esta guía existente, conservando el acceso adulto, en tres ámbitos: conocer el módulo (propósito, uso, acompañamiento, Misiones, límites), conocer cada Semilla (objetivo, situaciones, práctica, observación y transferencia) y Semillas que se complementan (mapa y ejemplos de recorridos). El lenguaje será adulto, riguroso, claro y proporcionado; lectura progresiva y apoyos visuales cuando representan relaciones. El contenido pedagógico propietario permanece en la guía oficial y la web lo presenta de forma equivalente.

Los recorridos sugieren relaciones y secuencias cuando aportan valor, sin imponer prerrequisitos, obligación, diagnóstico o medición de dominio. Una Semilla puede participar en varias agrupaciones. Los enlaces abren las fichas explicativas existentes; el catálogo permite iniciar la práctica con sus contratos vigentes. No se modifica la clasificación del catálogo, el Motor, las Misiones, los permisos, las sesiones, ni se añaden datos o costes. Validación: navegación/foco y anclas, correspondencia de los 13 títulos, accesos adulto/alumno, cero escrituras educativas, responsive y revisión de contenido/visual. Estado: ampliación aprobada, integrada y publicada para validación de uso familiar/profesional.

**Validación técnica (27/12/2026):** `tests/guia-semillas-browser.cjs` y `tests/semilla-013-browser.cjs` superadas en Chromium con identidad, SDK y voz/medios controlados. La guía verifica 13 fichas y sugerencias de transferencia, cinco recorridos con referencias a todas las Semillas, títulos coincidentes con catálogo, acceso gestión/consulta, redirección de alumno, apertura/foco por teclado y enlace directo, abrir/cerrar todas, cero escrituras educativas y anchos 320/390/768/1024/1440 sin desbordamiento. Revisión visual real de accesos, recorrido y Misiones en 390/1440 con Outfit. Regresión 013: tres escenarios, 12 Semillas anteriores intactas, composición, voz, guardado e histórico en entorno simulado; permanece el aviso 404 decorativo preexistente de guacamaya, ajeno a la guía. No acredita uso con cuenta real ni validación pedagógica familiar/profesional.

**Cierre técnico (27/12/2026):** [PR #309](https://github.com/jperdomo12/academia-gloria/pull/309) aprobada expresamente por el Product Owner e integrada en `main` (`f996b12971c315e7808fbd79728fc9e4d2123ee3`), con el árbol de archivos probado. [Pages #908](https://github.com/jperdomo12/academia-gloria/actions/runs/52100131750) completada con éxito para ese commit. Verificación pública HTTP 200: HTML, CSS y JS de guía, catálogo JSON y página principal del módulo; cinco hashes Git idénticos al producto revisado. Catálogo 1.13 y Motor sin cambios. No quedan integración ni publicación de producto pendientes; falta uso real con familias y profesionales antes de considerar estable la evolución.

---

## 🧩 6. Catálogo y selección

El contenido activo procede de:

```text
mi-universo/creciendo-por-dentro/semillas.json
```

El Motor no debe mantener una segunda copia integral del catálogo dentro del HTML/JS.

### 6.1 Exploración libre

Sin Misión activa, el alumno puede explorar las Semillas disponibles y filtrar por familia.

La acción principal «🌱 Elegir una Semilla» abre o enfoca el catálogo existente «Mis Semillas», restablece el filtro a Todas y permite elegir expresamente una tarjeta. No inicia una Semilla recomendada ni la primera del catálogo automáticamente. Se traslada el foco al título del catálogo y se respeta la preferencia de movimiento reducido. La acción queda deshabilitada hasta resolver el contexto inicial.

La tarjeta puede indicar, según historial:

- ✨ Nueva;
- ✅ Practicada;
- 🔁 Practicar otra vez.

### 6.2 Desde una Misión

Una Misión válida puede restringir el catálogo mediante filtros como:

```text
criterioCumplimiento.filtros.semillasIds
```

El módulo no debe mostrar temporalmente Semillas ajenas a la Misión mientras resuelve ese contexto. «Elegir una Semilla» conserva el filtro de Semillas permitidas. Se mantiene la entrada directa cuando la Misión asigna una única Semilla y el escenario fijado, si existe. Elegir o volver al catálogo no registra sesiones ni evidencias.

**Validación de la candidata (27/12/2026):** `tests/semillas-catalogo-browser.cjs` y `tests/misiones-semillas-escenarios-browser.cjs` superadas en Chromium local con identidad/SDK controlados. Catálogo, filtros, teclado/foco, regreso desde Jardín/experiencia, Misiones, evidencias e histórico; cinco anchos (320/390/768/1024/1440), revisión visual a 390/1440. La copia local no contiene una ilustración de guacamaya utilizada por otras vistas de Misiones (404 preexistente en el entorno); no se modifica ese recurso. PR #313 aprobada e integrada en `614f0a3186ee09c915a5c3e1334e0912f23ae259`; Pages #912 `success`, HTML y JS públicos HTTP 200 e idénticos al commit integrado (SHA de blob). Prueba familiar pendiente.

La Misión debe corresponder a:

```text
modulo: creciendo-por-dentro
evidenciaTipo: semilla_completada
```

Si el contexto no es válido, no se debe atribuir actividad a esa Misión.

---

## 🪜 7. Flujo de una Semilla

La estructura puede variar por contenido, pero el patrón actual es:

```text
Bienvenida
↓
Situación
↓
Pasos guiados
↓
Construcción de una respuesta
↓
Práctica oral / grabación opcional
↓
Guardar sesión
↓
Evidencia si existe Misión
↓
Cierre positivo
```

### 7.1 Bienvenida

Debe:

- explicar qué se practicará;
- reducir incertidumbre;
- evitar lenguaje de examen;
- ofrecer salida segura.

### 7.2 Situación

Debe ser breve, concreta, apropiada a la edad y emocionalmente segura.

Puede incluir texto, audio e ilustración.

### 7.3 Pasos guiados

Los pasos pueden combinar:

- selección simple;
- selección múltiple;
- respuesta propia;
- dictado;
- ayuda visual;
- escucha.

No debe existir una única emoción “correcta”.

### 7.4 Construcción

El Motor puede combinar respuestas para ayudar a organizar una frase o mensaje.

La respuesta construida debe seguir perteneciendo al alumno: debe poder revisar, volver y cambiar lo necesario.

### 7.5 Práctica oral

La práctica puede incluir:

- escuchar la frase;
- grabar;
- transcribir;
- escuchar la propia grabación;
- repetir;
- continuar sin grabar cuando corresponda.

---

## 🎙️ 8. Voz, grabación y transcripción

### 8.1 Principio

La voz ayuda a practicar expresión y seguridad comunicativa. **No se utiliza para inferir emociones, personalidad, ansiedad o diagnósticos.**

### 8.2 Grabación

La implementación actual limita la grabación y controla tamaño antes de persistir.

Si el audio resulta demasiado grande para guardarse:

- las respuestas deben poder conservarse;
- el error debe explicarse de forma comprensible;
- no debe perderse el trabajo ya realizado por un fallo de audio.

### 8.3 Transcripción

Puede utilizar `SpeechRecognition`/equivalente disponible en el navegador.

La transcripción es una observación tecnológica y puede contener errores. No debe presentarse como copia perfecta de lo que dijo el alumno.

### 8.4 Datos educativos derivados

Solo deben conservarse datos observables y útiles, por ejemplo:

- intentos;
- duración de audio cuando existe;
- palabras objetivo/reconocidas si el tipo de práctica lo define;
- mensaje educativo prudente.

No deben generarse conclusiones clínicas.

---

## 💾 9. Sesión

Al guardar una Semilla, la sesión es la fuente propietaria del trabajo realizado.

Puede conservar, según la experiencia:

- `semillaId`;
- título/familia/tipo de situación;
- nivel de apoyo;
- respuestas;
- respuesta construida;
- intentos;
- duración;
- audio guardable;
- transcripción;
- observación familiar;
- análisis educativo no clínico;
- contexto de Misión cuando aplica;
- timestamps.

El payload físico exacto pertenece a la implementación y a las convenciones de datos; esta SPEC define el comportamiento, no congela todos los campos para siempre.

---

## 🔗 10. Evidencia y progreso de Misión

Después de guardar correctamente la sesión, una Misión compatible puede registrar:

```text
modulo: creciendo-por-dentro
tipo: semilla_completada
actividadId: semillaId
sesionId: sesión guardada
```

La evidencia puede añadir atributos funcionales como:

- familia;
- tipo de situación;
- nivel de apoyo;
- filtros relevantes.

Y resultados observables como:

- título;
- intentos;
- duración de audio;
- grabación confirmada.

No se deben copiar respuestas íntimas completas a la evidencia salvo una necesidad contractual explícita.

La lógica de conteo, deduplicación, finalización y revisión pertenece a STD/SPEC de Misiones.

---

## 📚 11. Historial

El módulo ofrece una vista de historial/jardín de sesiones guardadas.

Puede mostrar:

- Semilla;
- fecha;
- intentos;
- audio cuando fue guardado;
- respuestas construidas;
- transcripción;
- datos educativos de práctica;
- observación familiar cuando existe.

### Regla

El historial es una **vista de consulta del trabajo existente**. No debe fabricar sesiones, evidencia o resultados que nunca ocurrieron.

Cuando se abre una sesión concreta desde revisión, debe mantenerse el contexto autorizado de Persona Activa.

---

## 🤝 12. Papel de Lía

Lía:

- habla con calma;
- usa frases breves;
- reconoce esfuerzo;
- ofrece opciones cuando la respuesta libre es difícil;
- ayuda a ordenar ideas;
- invita a repetir;
- no se apropia de la voz del alumno.

Lía no:

- diagnostica;
- afirma saber cómo se siente el alumno;
- presiona para revelar información personal;
- ridiculiza;
- compara;
- prescribe tratamiento;
- promete que una estrategia resolverá una situación;
- sustituye a un adulto o profesional.

Las reglas transversales completas pertenecen a `STD-LIA.md`.

---

## 🧠 13. Contenido sensible y seguridad emocional

La versión ordinaria de Semillas debe trabajar situaciones cotidianas seguras.

No se utilizará como detector automático de:

- abuso;
- autolesión;
- violencia;
- peligro;
- crisis psicológica.

Una experiencia que pueda abordar situaciones de riesgo requiere diseño, revisión y rutas de ayuda específicas antes de incorporarse.

No se automatizan conclusiones sobre salud mental.

---

## 🔐 14. Privacidad

Principios:

1. guardar solo lo necesario para el propósito educativo;
2. respetar Persona Activa y relaciones autorizadas;
3. evitar exponer respuestas personales fuera del contexto necesario;
4. no presentar la existencia de acceso familiar como permiso universal fuera del modelo vigente;
5. revisar retención y almacenamiento de audio si el volumen/uso crece;
6. no utilizar personalización como justificación para recopilar datos ilimitados.

La implementación actual permite que usuarios autorizados por el modelo de Persona Activa consulten sesiones conforme a las reglas vigentes. Cualquier ampliación de acceso requiere decisión explícita de producto y seguridad.

La guía del módulo explica el propósito y funcionamiento de las Semillas; **no concede por sí misma acceso adicional a sesiones, respuestas o datos personales**.

---

## 🎨 15. UX y accesibilidad

La experiencia debe:

- tener una acción principal clara;
- usar instrucciones breves;
- mantener la información necesaria visible;
- no depender exclusivamente del color;
- admitir teclado/tacto según corresponda;
- ofrecer alternativa al audio;
- permitir repetir;
- evitar temporizadores de presión;
- evitar saturación visual;
- respetar `prefers-reduced-motion` cuando exista animación relevante;
- funcionar en escritorio, tablet y móvil.

La guía del módulo permanece como consulta voluntaria separada del flujo de práctica y utilizar la navegación global estándar de Academia.

La identidad visual se rige además por los documentos de identidad vigentes.

---

## ✅ 16. Finalización

Una Semilla se considera funcionalmente realizada cuando:

1. el alumno completa el recorrido requerido por esa Semilla;
2. la sesión se guarda correctamente;
3. se llega al cierre de la experiencia.

No requiere una “respuesta emocional correcta”.

Si existe Misión, la evidencia se registra **después** de la sesión guardada y la Misión aplica su propio contrato de progreso/finalización.

Repetir una Semilla:

- no es fracaso;
- no elimina automáticamente el trabajo anterior;
- puede generar una nueva sesión cuando corresponde;
- sirve para practicar de nuevo.

---

## 🌿 17. Crecimiento visual y Motivación

El símbolo de Semilla/brote representa participación y crecimiento, no nivel psicológico.

El módulo puede utilizar una celebración positiva al cerrar una práctica.

Las Recompensas/Reconocimientos transversales no deben definirse aquí ni concederse por una supuesta calidad emocional de la respuesta. Su contrato pertenece al sistema de Motivación.

### Jardín Personal

Un **Jardín Personal completo**, longitudinal y personalizable permanece como **visión futura** salvo que una capacidad concreta se implemente y documente posteriormente.

La vista histórica actual puede utilizar lenguaje de jardín sin que ello equivalga a haber implementado todo ese concepto futuro.

---

## 🧪 18. Validación funcional

Al revisar cambios de este módulo comprobar, según alcance:

- carga de `semillas.json`;
- filtros;
- acceso libre;
- acceso por Misión válida;
- exclusión de Semillas no permitidas por Misión;
- recorrido por pasos;
- volver/cambiar respuesta;
- dictado cuando existe soporte;
- grabación y límites;
- continuación segura si el audio no puede guardarse;
- persistencia de sesión;
- evidencia/progreso de Misión;
- historial;
- Persona Activa;
- navegación/retorno;
- acceso a la guía desde el módulo y URL directa para USER activos con contexto válido, incluidos alumnos;
- redirección de usuarios sin autenticación o contexto válido;
- coherencia entre catálogo, guía oficial y presentación web cuando se incorpora una nueva Semilla;
- responsive;
- errores comprensibles;
- ausencia de lenguaje evaluativo o clínico.

La validación con Gloria/familia aporta evidencia de experiencia, pero no sustituye QA técnico básico.

---

## 🌱 19. Primera familia de experiencia

La primera Semilla de referencia histórica y funcional es:

> **🌱 Aprendo a decir lo que siento**

Su estructura se inspira en cuatro movimientos comunicativos:

```text
Describir
Expresar
Solicitar / sugerir
Consecuencia
```

El acrónimo DESC no necesita mostrarse al alumno.

El propósito es practicar una forma de organizar un mensaje, **no enseñar una receta única para sentir o resolver conflictos**.

El catálogo puede incorporar otras Semillas siempre que cada una:

- tenga propósito claro;
- preserve los límites de esta SPEC;
- sea configurable desde contenido;
- no convierta una experiencia personal en examen.

---

## 🔭 20. Evolución futura

Pueden evaluarse en el futuro, mediante decisión separada:

- más familias de Semillas;
- niveles de apoyo más ricos;
- Jardín Personal completo;
- recomendaciones revisadas;
- participación familiar ampliada más allá de la guía actual;
- nuevas modalidades de interacción;
- análisis educativo más sofisticado pero no clínico;
- visualizaciones longitudinales prudentes.

No forman parte del producto solo por aparecer aquí.

El roadmap detallado pertenece a `docs/project/ROADMAP.md`.

---

## ✅ 21. Decisiones vigentes

1. El módulo se denomina **Creciendo por Dentro** y forma parte de Mi Universo.
2. Sus experiencias se denominan **Semillas**.
3. Las Semillas pueden realizarse libremente o dentro de una Misión.
4. Tarea/Misión se interpretan conforme al modelo transversal vigente, no como entidades jerárquicas obligatorias.
5. Lía acompaña sin evaluar ni asumir rol terapéutico.
6. No hay puntuaciones emocionales, rankings ni respuestas emocionales correctas.
7. La expresión oral puede ser prioritaria, pero la grabación no debe ser una obligación absoluta.
8. La voz se utiliza con finalidad educativa/no diagnóstica.
9. El catálogo reside en contenido configurable (`semillas.json`).
10. La sesión se guarda antes de registrar evidencia de Misión.
11. La evidencia referencia sesión/actividad y evita duplicar contenido personal innecesario.
12. Persona Activa determina la Persona sobre la que opera la experiencia.
13. El historial consulta trabajo real guardado y no fabrica evidencia.
14. El Jardín Personal completo sigue siendo evolución futura.
15. La familia/profesionales pueden acompañar únicamente dentro de permisos y responsabilidades autorizados.
16. El producto se valida con uso real sin convertir observaciones de una Persona en reglas universales automáticas.
17. La guía del módulo es una consulta voluntaria para USER activos con contexto válido, incluidos alumnos, separada del flujo de práctica; no amplía permisos de gestión ni datos y debe mantenerse sincronizada con la guía documental oficial y el catálogo activo.

---

## 🛠️ 22. Mantenimiento

Actualizar esta SPEC cuando cambie el comportamiento funcional verificable de Creciendo por Dentro.

No actualizarla por:

- una idea todavía exploratoria;
- un cambio puramente visual sin impacto funcional;
- un cambio técnico interno que no altere contrato;
- una recomendación profesional aún no convertida en decisión de producto.

---

## DECISIÓN

| Campo | Valor |
|---|---|
| **Estado** | ✅ Activo |
| **Versión activa** | 1.8 |
| **Capacidad base** | Implementada |
| **Fuente funcional** | Esta SPEC |
| **Diseño complementario** | `docs/product/DESIGN-MOTOR_SEMILLAS-v1.0.md` |
| **Proceso de nuevas Semillas** | `docs/standards/STD-CRECIENDO_POR_DENTRO_SEMILLAS.md` |
| **Guía de acompañamiento** | `docs/manuales/GUIA-SEMILLAS-CRECIENDO-POR-DENTRO.md` |
| **Implementación** | `mi-universo/creciendo-por-dentro/` + `compartido/api/academia.js` |

## Fase A multi-escenario · contrato implementado

La SPEC hija `SPEC-CRECIENDO_POR_DENTRO_MULTI_ESCENARIO.md` es propietaria del contenido aprobado y de su validación. El recorrido de las Semillas sin escenarios continúa sin selector. El escenario seleccionado contextualiza situación, pasos, opciones e imagen opcional dentro del mismo Motor y mantiene la identidad y plantilla común de la Semilla.

La sesión añade `escenarioId` y `escenarioTitulo` únicamente para una Semilla multi-escenario; `tipoSituacion` es efectivo. Continúa en `usuarios/{uid}/sesionesSemillas`, resuelto por Persona Activa y los permisos existentes. No se duplican pasos/opciones en documentos. Jardín y Trabajo realizado reconstruyen las respuestas con el mismo resolver. Sesiones antiguas de Yo sí puedo sin escenario usan el predeterminado solo al leer, sin migración. Misiones mantienen `semillaId` y pueden fijar opcionalmente `filtros.escenarioId` para una sola Semilla/cantidad 1, según su SPEC propietaria. La evidencia `semilla_completada` conserva escenario efectivo cuando exista; las Misiones sin filtro dejan elegir al alumno y las múltiples mantienen el contrato anterior. Estabilidad pendiente de uso real con Gloria.
