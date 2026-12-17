# 🎁 Sorteos y asignaciones de eventos
## Academia Gloria Valentina

| Campo | Valor |
|---|---|
| **Ruta oficial** | `docs/specifications/SPEC-SORTEOS.md` |
| **Versión** | 1.5 |
| **Estado** | CANCELADO por inviabilidad técnica en las condiciones actuales · no reactivar sin decisión expresa |
| **Fecha de origen** | 17/12/2026 |
| **Última actualización** | 17/12/2026 |
| **Propietario** | Experiencias transversales · Sorteos |
| **Responsables** | Product Owner + AI Collaborator |
| **Ámbito** | Preparación administrativa y participación autónoma en sorteos genéricos, con primera modalidad de asignación secreta entre participantes |

## 🔗 Documentos relacionados

| Documento | Relación |
|---|---|
| `docs/DOCUMENTATION_STANDARD.md` | Gobierna estructura, estados y aprobación de esta especificación. |
| `docs/project/PRODUCT_DEVELOPMENT_WORKFLOW.md` | Gobierna rama, PR, revisión, aprobación, publicación y cierre. |
| `docs/standards/STD-USUARIOS_ROLES_Y_ACCESOS.md` | Gobierna identidades, nivel `administracion`, acceso y seguridad. |
| `docs/models/MODELO_NAVEGACION.md` y `compartido/modelos/navegacion.js` | Definen navegación existente y requisitos de acceso. |
| `compartido/firebase/FireStore Rules.txt` | Reglas canónicas actuales: cualquier regla nueva requiere revisión y despliegue real independiente. |
| `docs/project/ACADEMIA_GLORIA_HANDOFF_PLANTILLA.md` | Continuidad histórica y cancelación operativa. |
| `docs/tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md` | Inventario técnico de la cuenta Gmail, Apps Script, pruebas de OTP, código y bloqueadores, utilizable para evaluar ideas futuras sin reactivar Sorteos. |

## 🕘 Historial de versiones

| Versión | Fecha | Responsables | Cambios |
|---|---:|---|---|
| 1.5 | 17/12/2026 | Product Owner + AI Collaborator | Ratifica cierre solicitado por PO tras comprobar Spark y rechazar facturación: presupuesto cero. También se cancela la evaluación de alternativa gratuita; conocimiento y prueba NO ejecutada se conservan en TECH-CORREO 1.1 §13, sin reactivar Sorteos. PR #301 solo documental; #298 permanece cerrada sin integrar. |
| 1.4 | 17/12/2026 | Product Owner + AI Collaborator | Precisa inviabilidad técnica **en las condiciones actuales**, sin imposibilidad permanente; cualquier reconsideración solo si se resuelven bloqueadores y el PO lo decide de nuevo. Enlaza inventario transversal de Gmail/Apps Script/OTP y evidencia técnica en `docs/tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md`. Sin trabajo ni despliegue. |
| 1.3 | 17/12/2026 | Product Owner + AI Collaborator | **Cancelación expresa del desarrollo por inviabilidad técnica**, según decisión del Product Owner. PR #298 cerrada **sin merge**; laboratorio estático ya integrado sigue deshabilitado, sin integración operativa ni servicio desplegado. No continuar ni presentar pendientes técnicos como próximos trabajos; cualquier recuperación exige nueva decisión del Product Owner. Principios de mejora del proceso registrados. |
| 1.2 | 17/12/2026 | Product Owner + AI Collaborator | Product Owner aprueba arquitectura y PR #296; merge `9a20c27b89fb32ee868070fce33c6eb4502993b5`, Pages #896/run 50137466900 success. Nueve archivos públicos HTTP 200 idénticos al árbol aprobado; formulario y handler siguen deshabilitados, sin despliegue de backend ni correo real. 43 Node repetidas antes del merge; pruebas previas de emulador/navegador conservadas con sus límites. Configuración privada y prueba Gmail integradas siguen pendientes, no estable. |
| 1.2-rc | 17/12/2026 | Product Owner + AI Collaborator | Fase A: evaluación Pages/Auth/Firestore/Rules/Admin y propuesta backend mínimo + Apps Script API OAuth privado. Candidata Fase B local con OTP CSPRNG, aislamiento y límites transaccionales, adaptador Firestore y formulario cerrado por defecto. 43 Node, Firestore emulado con Rules y concurrencia, navegador 320–1440. Sin envío Gmail integrado real, infraestructura/coste aprobado, despliegue, merge ni publicación. |
| 1.1 | 17/12/2026 | Product Owner + AI Collaborator | Prueba de concepto externa de Gmail + Google Apps Script: seis comprobaciones con evidencias visuales del Product Owner; envío y recepción, código de seis dígitos, validación correcta, uso único, bloqueo tras tres errores y rechazo de caducidad simulada. Sin conexión al producto ni seguridad multiusuario validada. |
| 1.0 | 17/12/2026 | Product Owner + AI Collaborator | Consolida decisiones funcionales aprobadas: dos experiencias, email solo para verificación, resultado privado en pantalla, estados sin pareja permanente, Firestore existente. Identifica riesgos y diseño técnico pendiente; ninguna aplicación implementada. |

## 🧭 Resumen de contenido

| Punto | Contenido |
|---|---|
| 1. Propósito | Objetivo genérico y experiencia inicial. |
| 2. Alcance y estado | Qué se ha aprobado y qué no se ha construido. |
| 3. Administración | Creación, configuración, seguimiento y reinicio del evento. |
| 4. Participación | Secuencia independiente de ingreso, verificación, asignación y revelación. |
| 5. Datos y privacidad | Información conservada, excluida y limitaciones del anonimato. |
| 6. Reglas de asignación | Unicidad, no autoasignación, asignación progresiva y concurrencia. |
| 7. Seguridad y correo | Identificación, cuenta remitente autorizada, acceso y necesidad de ejecución confiable. |
| 8. Estados y excepciones | Recuperación, fallos, reinicio y cierre. |
| 9. Arquitectura y no objetivos | Reutilización y límites para el desarrollo. |
| 10. Criterios de aceptación | Validación necesaria antes de publicar. |
| 11. Pendientes técnicos | Decisiones de diseño no convertidas en requisitos funcionales aprobados. |
| 12. PoC de códigos · 17/12/2026 | Resultado verificable y sus límites antes de transferir a DESA. |
| 13. Análisis técnico y candidata local | Historial de arquitectura, laboratorio, pruebas y bloqueos; ya no constituye trabajo a ejecutar. |
| 14. Cancelación · 17/12/2026 | Decisión final y reglas de continuidad. |
| Decisiones adoptadas | Contrato funcional consolidado por el Product Owner. |
| DECISIÓN | Estado del documento y alcance de la aprobación. |

---

## ⛔ 14. Cancelación del desarrollo · 17/12/2026

**DECISIÓN EXPRESA DEL PRODUCT OWNER: SORTEOS CANCELADO.** Esta decisión sustituye cualquier instrucción previa de «siguiente paso», «pendiente de integración», «activar», «probar correo real» o «continuar DESA» relativa a Sorteos presente en las secciones históricas de este documento. No mantenerlo como trabajo on going ni reabrirlo sin una nueva decisión explícita.

**Motivo declarado y corregido por el Product Owner:** **inviabilidad técnica del desarrollo de Sorteos en las condiciones actuales**. Esta es la causa de la cancelación y sustituye expresamente cualquier interpretación anterior que atribuyera la cancelación únicamente a problemas de ejecución o comunicación. **No se afirma inviabilidad absoluta para siempre**: si algún día se resuelven los bloqueadores, el Product Owner podrá decidir si desea reconsiderar el proyecto. Ese supuesto futuro **no autoriza investigación, despliegue, planificación ni reapertura automática**.

**Ratificación de cierre tras evaluación sin facturación · 17/12/2026:** el Product Owner solicita conservar todo el conocimiento y **cancelar por ahora**, incluyendo la revisión alternativa. Presupuesto **cero**; no habilitar Blaze, crear/vincular facturación ni comprometer servicios de pago. El requisito Blaze corresponde a la ruta Cloud Functions propuesta, no al envío de email en general. La alternativa Apps Script quedó en análisis documental, sin código ni prueba real. Sus diferencias de experiencia, seguridad, permisos, cuotas y prueba mínima NO ejecutada se conservan en [TECH-CORREO v1.1 §13](../tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md). **No queda investigación ni ensayo operativo pendiente/autorizado.** La [PR #301](https://github.com/jperdomo12/academia-gloria/pull/301) contiene exclusivamente el cierre documental; no integra los cambios técnicos de #298.

**Estado real contrastado en GitHub:**
- El laboratorio estático aprobado anteriormente por PR #296 pertenece a `main` y quedó **publicado deshabilitado**; no es una integración funcional de correo ni un sorteo operativo.
- [PR #298](https://github.com/jperdomo12/academia-gloria/pull/298) fue **cerrada sin merge** por cancelación; sus cambios técnicos permanecen fuera de `main`.
- El prototipo externo de Gmail + Apps Script permitió comprobar envío/validación manuales, **no** que exista conexión operativa entre Academia y la cuenta técnica.
- Conforme al cierre comunicado por el Product Owner, **el servicio permanece desactivado**. No realizar nuevos despliegues, habilitaciones, pruebas operativas, configuración ni implementación de Sorteos.

**Aprendizajes obligatorios para desarrollos futuros:**
1. Partir de una **solución técnica mínima, proporcional y verificable**.
2. Identificar y comunicar desde el inicio dependencias, permisos, proveedores, costes y bloqueos materiales.
3. Separar explícitamente **diseñado**, **desarrollado**, **probado localmente**, **integrado**, **desplegado** y **operativo**; no llamar «funciona» al conjunto cuando solo se probó una parte.
4. Si el trabajo no avanza, explicar de forma concreta **qué lo impide, qué esfuerzo falta y qué alternativas existen**, antes de prolongar la ejecución.

Las decisiones funcionales y evidencias anteriores se conservan **solo como histórico**, sin convertirse en backlog, requisito activo ni autorización de continuidad. El inventario transversal de recursos y bloqueos figura en [`docs/tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md`](../tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md), incluida la cuenta técnica Gmail y los resultados de Apps Script.

---

## 🎯 1. Propósito

Ofrecer una capacidad **genérica de Sorteos de Academia**, no una aplicación exclusiva para «Amigo Invisible». Cada evento tiene organizador, participantes, fecha, descripción y comunicaciones. La **primera modalidad** a diseñar es un intercambio secreto uno-a-uno: cada persona recibe exactamente un nombre distinto del suyo.

Principio de experiencia: **el organizador prepara el evento y los participantes realizan su asignación cuando puedan, sin esperar a que el resto se conecte**. Se favorece una interfaz sencilla para móviles y adultos/niños, sin convertir la experiencia en aprendizaje, Misión ni evidencia educativa.

La especificación es propietaria del comportamiento de Sorteos; no redefine la gestión general de usuarios, Roles, Persona Activa, email, navegación ni Firestore.

## 📐 2. Alcance y estado

**APROBADO FUNCIONALMENTE por el Product Owner:**
- Dos experiencias separadas: `Administración → Gestionar Sorteos` y acceso de participantes `Mi Sorteo`.
- Evento genérico: nombre, tipo, fecha, participantes, mensaje opcional, descripción opcional, email remitente configurable y opción de reinicio.
- El administrador aporta **solo nombres**; **no necesita conocer ni introducir** emails de participantes.
- Cada persona selecciona su nombre, escribe su email, verifica un código recibido y solicita su asignación en el momento que decida.
- El resultado se **revela exclusivamente en pantalla**; el email **solo transporta códigos de verificación**. La cuenta remitente no recibe copias de parejas por mensajes enviados.
- Academia no conserva **permanentemente** la relación `quién regala → a quién`. Se necesitan al menos dos estados por participante: `yaSorteo` y `yaFueElegido`.
- Reutilizar la base de datos Cloud Firestore, Firebase Auth y la infraestructura de Administración existentes; **sin otra base de datos, otro módulo administrativo general, ni altas de usuarios personales de Academia por participante**.

**NO IMPLEMENTADO EN PRODUCTO:** no existe aplicación de sorteos ni servicio seguro de asignación integrado. §13 incorpora exclusivamente un laboratorio de verificación de correo aprobado e integrado. El formulario está publicado deshabilitado; no se ha activado infraestructura ni envío real integrado. No equivale a certificación de producción.

## 🛡️ 3. Administración · Gestionar Sorteos

### 3.1 Crear evento

Solo un usuario con permisos `administracion` puede crear o gestionar el evento dentro del módulo existente.

| Campo | Regla | Observación |
|---|---|---|
| Nombre del evento/sorteo | Obligatorio | Ej.: «Navidad en familia». |
| Tipo/modalidad | Obligatorio | La estructura es genérica; primera modalidad: «Amigo Invisible» o intercambio secreto. Otros tipos son futuros, no implementados. |
| Fecha del evento | Obligatoria | Fecha de celebración, distinta de vencimiento de participación si este se definiera. |
| Descripción | Opcional | Contexto/reglas visibles para el participante. |
| Mensaje del evento | Opcional | Texto de bienvenida o comunicación; distinto de la descripción. |
| Lista de participantes | Obligatoria | Nombres reconocibles; resolver homónimos mediante nombre visible distinguible. Sin emails de terceros. |
| Email remitente | Obligatorio | Elegido entre **cuentas/alias previamente autorizados** para enviar códigos; escribir un email arbitrario no habilita suplantación. |

### 3.2 Gestionar evento

La propuesta funcional contempla crear, editar antes de activar, activar/compartir enlace, consultar **estados globales e individuales sin parejas**, cerrar y **reiniciar con confirmación especial**. La interfaz administrativa no muestra asignaciones de otras personas.

**Restricción de cambios:** cuando existen asignaciones, modificar participantes, cambiar tipo o reiniciar puede invalidar secretos ya revelados. La política exacta de edición/reinicio debe proteger esta situación y presentarse de forma inequívoca al administrador.

### 3.3 Enlace directo

Cada evento activo dispone de un enlace compartible que abre **directamente su pantalla de participación** (o, si hace falta, un acceso controlado con retorno al evento). El organizador no administra cuentas individuales de invitados.

## 🎁 4. Participación · Mi Sorteo

El acceso puede suceder en cualquier momento mientras el evento esté activo; no se exige que todos entren juntos ni que se registren antes.

1. **Entrar al evento** mediante enlace: nombre, fecha, descripción/mensaje cuando existan e instrucciones breves.
2. **Seleccionar el nombre** de la lista del organizador.
3. **Indicar email personal**; Academia solicita el envío de un código temporal a esa dirección.
4. **Introducir y validar el código** para confirmar el control del correo. La verificación no prueba por sí sola que la persona sea quien dice ser.
5. **Solicitar «Asignar mi resultado»**. Solo si todavía no participó, el sistema selecciona en ese momento un destinatario válido. No se sortea toda la lista previamente.
6. **Revelar el nombre solo en pantalla** (preferiblemente tras una indicación de privacidad). No se envía por correo, no se presenta en pantallas administrativas ni se conserva permanentemente el vínculo.
7. Si regresa después de haber participado, **no puede obtener otra asignación**; la pareja anterior no es recuperable desde Academia si no fue retenida.

**Redacción neutra:** «Mi Sorteo» y «Asignar mi resultado» son reutilizables; textos festivos de «Amigo Invisible» pertenecen a la modalidad, no al motor genérico.

## 🔐 5. Datos, privacidad y minimización

La persistencia prevista dentro del **Firestore actual** se limita a:
- Evento: identificador, nombre, modalidad, fecha, textos opcionales, estado, referencia de remitente autorizado y referencias de participantes.
- Participante: identificador/nombre y estados `yaSorteo` y `yaFueElegido`; email de contacto validado, restringido según reglas y retenido solo mientras sea necesario para gestionar el evento.
- Estados temporales de verificación: caducidad, intentos y control de un solo uso, sin exponer códigos por lecturas públicas.
- Los metadatos operativos estrictamente necesarios para proteger el proceso.

**No persistir la pareja origen→destino como registro duradero**, ni incluirla en email, estadísticas administrativas, analítica, logs de aplicación, errores, historial, URL ni almacenamiento del navegador. La relación existe de forma transitoria durante su cálculo y entrega.

**Límites honestos:** no guardar la pareja reduce la exposición, pero no garantiza secreto absoluto. El usuario puede copiar/fotografiar la pantalla; pueden existir inferencias (especialmente con pocos participantes) y riesgos de memoria, historial o sistemas externos. La implementación debe minimizar la exposición y no prometer anonimato criptográfico.

Sin pareja persistida, **si se cierra la pantalla o se pierde el resultado no existe recuperación individual**. La UI debe advertir que se anote de forma privada antes de continuar. El envío del código por Gmail no contiene el nombre asignado.

## 🎲 6. Reglas de asignación de la modalidad inicial

Para `N >= 2` participantes elegibles:
- Cada origen realiza **como máximo una** asignación.
- Ningún origen se asigna a sí mismo.
- Cada destinatario puede ser elegido **exactamente una vez** al completar el evento.
- La selección del destinatario ocurre **cuando el participante verifica y solicita su asignación**, no antes para todos.
- Un candidato aleatorio solo es admisible cuando **existe una asignación completa posible para todos los participantes que faltan**. No basta con elegir cualquier destinatario libre: el algoritmo debe verificar factibilidad del resto para evitar quedar bloqueado.
- Dos solicitudes concurrentes no pueden elegir el mismo destinatario ni permitir doble participación. El cambio de estados del origen y del destinatario debe ser **atómico**, coordinado por un mecanismo de ejecución confiable.
- Si no se puede finalizar la operación de manera segura, **no revelar resultado** ni consumir silenciosamente el turno.

**Invariante de estados:** los dos indicadores describen qué orígenes consumieron turno y qué destinos fueron elegidos; son suficientes para modelar disponibilidad si la operación de selección y actualización es confiable y la factibilidad del resto se verifica. La forma exacta del algoritmo, el aislamiento de la transacción y su seguridad frente a clientes no confiables son decisiones técnicas pendientes.

La modalidad genérica de «sorteos» podrá en el futuro tener otros criterios (premios, equipos, turnos); **no se aprueban ahora** reglas ni interfaces para esas modalidades.

## 📩 7. Seguridad, identidad y envío de códigos

- La configuración del evento identifica un remitente **efectivamente autorizado**. La cuenta técnica Gmail o un alias autorizado puede ser reutilizable; el mecanismo de autorización no se controla escribiendo una dirección en el formulario.
- Los correos contienen **solo códigos temporales de verificación**; ningún mensaje saliente incluye la asignación.
- Los códigos deben ser de caducidad limitada, uso único y sujetos a límites de solicitudes e intentos. El sistema no revela códigos ni emails de otros participantes.
- **Verificar posesión de un email no valida la identidad correspondiente al nombre escogido**. En grupo de confianza puede aceptarse «primera vinculación verificada del nombre» solo si el Product Owner valida expresamente este riesgo; alternativas de invitación privada por participante quedan para decisión técnica/funcional posterior.
- El acceso mediante un usuario genérico de consulta sugerido es una **posibilidad por evaluar**, no una autorización para leer datos privados, modificar el evento ni operar fuera del contexto del sorteo. Se prefiere acceso directo por enlace con permisos mínimos.
- No se permite ejecutar la selección sensible ni el envío de Gmail desde un JavaScript público con credenciales, reglas fácilmente eludibles ni una cuenta genérica que pueda escribir estados arbitrarios.
- La infraestructura actual utiliza GitHub Pages + Firebase Auth/Firestore y **no dispone de backend propio ni Cloud Functions**. El servicio seguro mínimo no está operativo: §13 recoge la arquitectura aprobada para verificación, todavía sin configurar/activar, con asignación pendiente; **no se autoriza otra base de datos ni una nueva administración**.
- Alinear autenticación, permisos de aplicación y **Firestore Rules**. Verificar despliegue real de Rules antes de habilitar participantes.

## 🔄 8. Estados, excepciones y reinicio

**Evento:** borrador → activo → cerrado (reinicio explícito solo con advertencia de invalidación).

**Participante:** disponible → email validado → ya sorteó; de forma independiente, puede tener `yaFueElegido` aunque todavía no haya entrado. Un participante solo puede ser destinatario una vez.

**Errores y casos de prueba:** nombre duplicado, correo inválido o sin acceso, reenvío de código, código vencido/usado, varios navegadores, dos personas simultáneas, fallo en operación atómica, evento cerrado y pérdida del resultado.

**Reinicio:** no puede borrar ni recuperar los nombres ya vistos por participantes. Debe informar que la edición anterior queda invalidada y que los participantes tienen que ignorar sus resultados previos. La estrategia de generación/versionado del evento y protección ante solicitudes antiguas es pendiente técnico.

## 🏗️ 9. Arquitectura y no objetivos

**Reutilizar:** Firestore actual, Firebase Authentication cuando corresponda, patrón administrativo de `administracion/usuarios/`, modelo central de navegación, estilo visual y convenciones `docs/`. Crear únicamente los documentos/colecciones estrictamente necesarios **dentro de Firestore existente** y un mecanismo de operación segura.

**No crear:** otra base de datos, otro módulo general de gestión de usuarios, perfiles educativos por invitado, Misiones, evidencias académicas, bandeja interna de correos ni panel de revelación para el administrador.

El contrato funcional no aprobó todavía un despliegue o proveedor operativo. §13 recoge el canal Apps Script API + backend mínimo aprobado por el Product Owner, con configuración de infraestructura y validación real pendientes; no lo declara implementado en producción. La elección mantiene el criterio de coste/complejidad mínimo y seguridad verificable.

## ✅ 10. Criterios de aceptación para DESA

- Administración: crear y consultar evento con campos acordados; autorización `administracion` aplicada en UI, API y Rules; no visible a nivel `consulta`.
- Participación: enlace al evento, móvil, selección, email, código verificado y pantalla de resultado sin envío por correo; instrucciones y errores claros.
- Asignación: `N=2`, `N=3`, números mayores, orden de ingreso arbitrario, intentos repetidos y concurrencia real; invariantes siempre satisfechas, sin autoasignación ni duplicados, sin bloqueo del último participante.
- Privacidad: un usuario no puede leer asignaciones ajenas ni la lista de emails; ningún administrador obtiene parejas desde la aplicación; no hay parejas duraderas en Firestore, email, logs ni URLs.
- Seguridad: no se puede suplantar otro participante mediante consultas al cliente o reusar un OTP; límites de abuso, rutas y Rules probados en entorno representativo, incluidas solicitudes maliciosas.
- Recuperación: ante error de envío del **código**, permitir nuevo intento limitado; ante pérdida del **resultado ya revelado**, no reasignar ni prometer recuperación.
- Reinicio/cierre: advertencia antes de invalidar la edición, control de accesos y rechazo de solicitudes caducadas.
- Regresión: sin afectar login, Gestión de Usuarios, Persona Activa, Misiones, evidencias ni demás datos de Academia; pruebas del flujo real y revisión móvil.
- Tras aprobación del desarrollo: verificación de `main`, Pages, reglas desplegadas y prueba con participantes reales antes de declarar estabilidad.

## ⏳ 11. Pendientes de diseño técnico (no decisiones aprobadas)

1. Mecanismo seguro mínimo de envío de códigos desde cuenta Gmail/alias autorizado por evento, sin exponer credenciales ni permitir spam.
2. Control de identidad cuando el nombre se escoge de una lista y el organizador no conoce emails. El riesgo de `primer email verificado` debe tener aceptación explícita o mitigación.
3. Modo de acceso: enlace directo sin cuenta personal vs usuario genérico restringido; nunca conceder permisos ajenos a la aplicación.
4. Algoritmo y ejecución atómica confiable, con comprobación de factibilidad de destinatarios restantes, independiente del cliente.
5. Política exacta de retención de emails, prevención de registro doble, tiempos y límites de OTP, envío fallido, expiración y recuperación.
6. Comportamiento del reinicio cuando ya existen resultados conocidos y estrategia de versiones.
7. Factibilidad de infraestructura/coste y pruebas de seguridad. **La decisión funcional aprobada no equivale a aprobación de una arquitectura insegura.**

## 🧪 12. Prueba de concepto del correo y código temporal · 17/12/2026

**HECHO VERIFICADO EN PRUEBA MANUAL, NO IMPLEMENTACIÓN DEL PRODUCTO.** Con una cuenta Gmail técnica de Academia, el Product Owner creó y autorizó un proyecto propio de Google Apps Script llamado «ACADEMIA - Servicio de Notificaciones». Las funciones de prueba residen en ese proyecto externo, **no en GitHub ni en la web de Academia**. Se utilizó `MailApp.sendEmail()`; la autorización solicitó «Enviar correo electrónico en tu nombre». Se ejecutó desde el editor de Apps Script, **sin publicar una Web App ni exponer un endpoint**.

| Comprobación | Evidencia comunicada / observada | Resultado |
|---|---|---|
| 1. Email automático desde cuenta técnica | Apps Script terminó y el destinatario recibió el mensaje en Gmail desde la cuenta técnica. | Superada |
| 2. Generación y envío de un código de seis dígitos | Mensaje de código recibido por Gmail con la cuenta técnica como remitente. | Superada |
| 3. Validación correcta | Registro de Apps Script: «Código verificado correctamente». | Superada |
| 4. Uso único | Al volver a ejecutar: «No hay ningún código pendiente». | Superada |
| 5. Límite de errores | Registro final del tercer intento: «Código incorrecto. Máximo de intentos alcanzado». | Superada en prueba manual |
| 6. Caducidad | Se forzó `expira = Date.now() - 1000` y la función devolvió «Código caducado». | Superada **mediante simulación** |

**Alcance del prototipo:** un solo estado temporal con clave `ACADEMIA_OTP_PRUEBA` en `PropertiesService.getScriptProperties()`, código de seis cifras producido con `Math.random()`, huella SHA-256 con sal, `expira = Date.now() + 5 minutos`, contador de tres intentos y eliminación tras acierto/caducidad/bloqueo. En la prueba, la validación se ejecutó manualmente desde el editor con un valor de código colocado momentáneamente en el código fuente. No se debe trasladar ese procedimiento a participantes.

**Límites críticos antes de integrar:**

1. `Math.random()` no es adecuado como generador de códigos de autenticación; emplear generación impredecible apta para seguridad. No asumir que almacenar un SHA-256 salado de un código de 6 dígitos equivale automáticamente a una protección robusta ante acceso al almacenamiento.
2. Una clave global de `ScriptProperties` no permite varios participantes/eventos; diseñar aislamiento por evento, participante y solicitud, con caducidad y eliminación.
3. No se han probado simultaneidad, operaciones atómicas, rate limiting, resistencia al abuso, entrega fallida, verificación externa, suplantación por nombre, sesión de invitado, integración Firestore, ni reglas reales desplegadas.
4. **No exponer el Apps Script como endpoint público capaz de enviar correos arbitrarios**, ni poner secretos, contraseñas o códigos reales en archivos públicos, logs o URLs.
5. La caducidad fue probada por **forzado de fecha**, no por transcurso natural de cinco minutos. Las seis pruebas manuales no constituyen una auditoría de seguridad ni certifican el servicio para producción.
6. No incluir en el repositorio capturas con códigos, identificadores privados de cuenta, tokens de autorización ni código de prueba que incluya secretos.

**Conclusión:** **factibilidad del envío y de la lógica básica de validación confirmada** en entorno de prueba. Se elimina el bloqueo técnico inicial por desconocimiento de capacidad de envío. **Siguiente paso para DESA:** diseño seguro de un flujo real de OTP y evaluación de la integración con la web y Firestore existentes, minimizando nuevos componentes y sin implementar todavía el sorteo completo hasta satisfacer su contrato de identidad y privacidad.

---

## 🏗️ 13. Fase A · arquitectura aprobada y Fase B · laboratorio integrado · 17/12/2026

**Estado inequívoco:** el Product Owner aprobó la arquitectura presentada y el resultado de [PR #296](https://github.com/jperdomo12/academia-gloria/pull/296), integrada en `main` `9a20c27b89fb32ee868070fce33c6eb4502993b5` desde head `7ab2c0601417f550f3defb2474ab4ea1b1e699d8` (árbol `93200b4bbe0b312420c67af9402eb2052fc6c61f`), base `851b7d3f46e3ff7b9dc69fff2d2c886bf3ae0162`. [Pages #896](https://github.com/jperdomo12/academia-gloria/actions/runs/50137466900) terminó en `success`. Los nueve archivos de formulario/servicio fuente respondieron HTTP 200 e idénticos al árbol aprobado, incluido `conexion.js` con endpoint nulo. **Publicar estos archivos estáticos no despliega un backend ni activa envío.**

Se mantienen las decisiones funcionales y los límites informados. No se modificó el proyecto externo del Product Owner, facturación, IAM, OAuth, App Check ni Rules desplegadas. La Fase B solo está verificada **localmente con correo interceptado**; **no está completada la integración real Academia → Gmail técnico**. No usar con participantes reales antes de los gates de §13.7. No volver a solicitar la aprobación funcional/arquitectónica ya recibida; la configuración privada y la comprobación real siguen siendo trabajo pendiente.

### 13.1 Evidencia de arquitectura actual

| Fuente real | Hecho y consecuencia |
|---|---|
| `compartido/firebase/firebase-config.js` | Proyecto canónico `academia-gloria`, Auth y Firestore compartidos. Configuración de cliente pública, no credencial de correo ni autorización administrativa. |
| `compartido/js/auth-guard.js`, `contexto-usuario.js` y `administracion/usuarios/` | Interfaz administrativa existente con niveles/identidad/Persona Activa; reutilizarla para la aplicación completa. Una comprobación de UI no protege un endpoint externo. |
| `compartido/firebase/FireStore Rules.txt` | Administración se resuelve por UID Firebase → `usuarioRoles` activo → `roles` activo y `nivelAcceso == administracion`. No hay autorización pública para estados de OTP. El fallback legacy vive bajo `usuarios`, no sobre todas las colecciones raíz. |
| Repositorio y §7 | Pages estático, sin manifiesto/backend Cloud Functions. Las Rules se describen como Spark/sin Functions. **No se ha consultado la consola de facturación ni certificado el plan efectivo actual.** |
| PoC externa de §12 | Capacidad de MailApp demostrada por el Product Owner; código del editor no disponible en Git. No asumir despliegue, OAuth externo, remitente/alias arbitrario ni configuración multiusuario. |

### 13.2 Arquitectura mínima aprobada · configuración y activación pendientes

```mermaid
flowchart TD
  A["Academia · formulario de prueba"] -->|"HTTPS + App Check + acceso temporal"| B["Backend mínimo · Node / Cloud Functions"]
  B --> C["Firestore existente · estado privado"]
  B -->|"OAuth de cuenta técnica"| D["Apps Script API · executable privado"]
  D --> E["MailApp · código al correo autorizado"]
  F["Firebase Auth · USER_ROLE / ROLE"] -->|"Autoriza crear accesos de prueba"| B
```

- **Pages:** presenta email/código, sin secretos de servidor, cálculo sensible ni acceso directo a documentos privados.
- **Backend:** candidato HTTP y núcleo Node; recomendación de ejecución futura en Cloud Functions del mismo proyecto, runtime soportado y SDKs oficiales. El código de esta PR **no exporta ni despliega una Cloud Function**, no incluye infraestructura activa ni inicia un listener público.
- **Correo:** reutiliza «ACADEMIA - Servicio de Notificaciones». Llamada servidor→`scripts.run`, OAuth de la cuenta técnica y función fija `enviarCodigoPruebaAcademia`; sin `doGet/doPost` público. La referencia oficial vigente usa **deployment ID de API Executable** en `POST /v1/scripts/{deploymentId}:run`, no confundirlo con ID de proyecto/script o URL Web App. OAuth2Client de `google-auth-library`, no tokens/JWT artesanales. No usar service account como sustituto del OAuth de Apps Script: la API no la admite.
- **Firestore:** única persistencia de servicio; colección propuesta `sorteosVerificacionPrueba`, separada de datos educativos. Clientes incluidos administradores no la leen/escriben; API valida permisos. Admin SDK/IAM **omite Rules**, por lo que su cuenta de ejecución y validación de servidor son críticas, no quedan protegidas por añadir `allow false`. `ScriptProperties` se limita a configuración privada de la prueba, nunca a otra base de estados OTP.
- **No elegir para esta candidata:** `fetch` directo Pages→Web App que envía a cualquier dirección; secreto en JavaScript; JSONP o `no-cors` para eludir controles; usuario genérico con escritura amplia; códigos generados en cliente; derivación criptográfica casera sobre `Math.random()`/UUID no certificados. Apps Script como backend completo **no se declara imposible**, pero requeriría resolver y verificar generación segura, autorización Firestore, puente de navegador y abuso; no se considera resuelto con las seis pruebas de editor.

### 13.3 Prueba controlada · contrato y protecciones implementadas

**Este acceso de laboratorio no define la política definitiva de invitados de Sorteos.** El administrador existente autoriza un acceso temporal aleatorio; el participante prueba posesión de un correo previamente incluido en una lista privada de **1–5 direcciones de ensayo**. No se vinculan nombres reales ni eventos, no se hace sorteo y no se crean USER/PERSON/Firebase Auth personales para invitados. No se asume aceptado el riesgo de apropiarse del nombre mediante el primer email verificado: sigue abierto para la aplicación completa.

| Operación/control | Candidata |
|---|---|
| Crear acceso de prueba | ID token del actor real verificado con Admin SDK/revocación; USER_ROLE/ROLE canónicos. No usar Persona Activa como privilegio. 10 accesos por ventana de 24 h; no hay otro panel administrativo general. |
| Acceso de participante | Token de 256 bits, hash en Firestore, 30 min de validez. Se introduce en campo privado para esta prueba, no en URL, logs o almacenamiento del navegador. La entrega de ese acceso queda a los ensayos controlados; no es contrato nuevo de invitación del evento. |
| OTP | Seis cifras con `crypto.randomInt`, incluidos ceros iniciales. HMAC-SHA-256 con clave privada de al menos 32 bytes, contexto de acceso/generación/solicitud/email, comparación `timingSafeEqual`. No código claro persistido ni devuelto por la API. |
| Caducidad/intentos | 5 min, 3 errores por código, uso único. Reenvío invalida el anterior. Caducidad se aplica por reloj de servidor, no depende de limpiar documentos. |
| Límites de envío | 60 s entre envíos, 3 envíos por acceso, 5 por email/24 h, 20 globales/24 h; ventanas desde la primera solicitud. Creación, contadores y decisiones de uso único en transacciones Firestore. No confiar en controles de UI. |
| Transacción y correo | Reservar antes; enviar **fuera** de la transacción para que un retry de Firestore no duplique correos. Finalización condicionada a la misma solicitud. Ante timeout/error de entrega se invalida el código; se consume la reserva y no se reenvía automáticamente. Un correo aceptado por proveedor puede llegar aunque se perdiera el acuse; no se promete entrega exactamente una vez. |
| Transporte | Destinatario restringido en backend y Apps Script; asunto/cuerpo/función fijos, sin destinatarios múltiples ni remitente arbitrario. Solo código de verificación, nunca asignaciones. |
| Red | Handler deshabilitado por defecto; exige adaptadores de autorización/App Check, origen exacto, POST JSON de hasta 4 KiB y campos cerrados. CORS no se presenta como autenticación. Respuestas sin caché y errores sanitizados. No hay endpoint/configuración productiva en esta candidata. |
| Retención | Solo estado mínimo privado y email necesario para la prueba. `borrarDespues` como fecha candidata para TTL (24 h en accesos; ventana+24 h en contadores). **TTL no está configurado**: eliminación real, demora y permiso/coste requieren revisión; no prometer borrado inmediato ni usar TTL como control de acceso. |
| Resultado | `verificado: true`, alcance `prueba-email-v1`; no concede sesión de Academia ni autorización sobre un nombre/evento. No crea parejas ni modifica asignaciones. |

La UI reutiliza CSS base y cabecera de Academia en modo público/Vista previa, sin mostrar datos de usuarios. `conexion.js` contiene endpoint nulo y no permite activarlo desde query/hash. API key de Firebase no se trata como secreto; OAuth/refresh token/HMAC no aparecen en repositorio, cliente, capturas ni logs de aplicación.

### 13.4 Costes y requisitos materiales de activación

1. Cloud Functions requiere **Blaze**. Si el proyecto continúa en Spark, hay que aprobar y efectuar un cambio de facturación; **no se ha hecho**. Puede haber cuota gratuita para bajo uso, pero también costes de cómputo, red, Firestore, Secret Manager y artefactos. No se promete coste cero. Proponer `minInstances=0`, `maxInstances=1`, límites de concurrencia/cuotas/monitorización antes de habilitar; límites de instancias y alertas no equivalen a techo total de gasto.
2. Apps Script API necesita **proyecto Google Cloud estándar común** para el script y el cliente OAuth, API habilitada, API Executable privado y consentimiento de la cuenta técnica. Vincular el script al proyecto existente puede requerir reautorización: no modificarlo silenciosamente. Revisar todos los scopes del proyecto, no solo los de la nueva función; evitar Gmail/Drive de lectura si no son necesarios. API Executable solo accesible por la cuenta técnica, no «cualquiera».
3. Guardar client secret, refresh token y HMAC en gestor privado de secretos del backend; usar identidad de ejecución administrada para Firestore, no descargar ni publicar claves. OAuth externo en estado Testing puede caducar a los **7 días** para estos scopes: prever revocación/reautorización; no confundir una prueba de editor con renovación desatendida validada.
4. Cuota oficial de MailApp para cuentas personales: **100 destinatarios/día**, compartida por usuario y sujeta a cambio/restricciones de la cuenta; no son 100 por evento. El límite de laboratorio de 20 es deliberadamente menor y `getRemainingDailyQuota()` se comprueba antes de enviar. No sirve como plataforma masiva ni garantía de entrega.
5. App Check es una barrera adicional, no identidad ni protección absoluta frente a bots/DoS. Configuración real, abuso por IP, solicitudes inválidas, cuotas de infraestructura e impacto económico quedan como gate; no ampliar esta candidata a un registro de invitados abierto.

**Impedimento material para correo integrado real hoy:** la aprobación de la arquitectura ya existe, pero no hay backend desplegado ni OAuth/API Executable configurados y accesibles a Desarrollo. La ejecución local está verificada; falta preparar el adaptador de despliegue y configurar los accesos privados antes de activar el ensayo online. No se solicitan contraseñas ni tokens pegados en el chat.

### 13.5 Código candidato y pruebas reproducibles

- Servicio: `servicios/notificaciones/otp.mjs`, `firestore.mjs`, `http.mjs`, `apps-script.mjs` y `apps-script/Codigo.gs`.
- Formulario no enlazado desde menús ni Administración: `herramientas/sorteos/prueba-email/` (`index.html`, `prueba.css`, `prueba.js`, `conexion.js`). Por defecto informa que no está habilitado y no hace solicitudes al servicio.
- QA: `tests/sorteos-verificacion.test.mjs`, `sorteos-http.test.mjs`, `sorteos-firestore-emulador.mjs`, `sorteos-verificacion-browser.cjs` y fixture efímera `tests/helpers/sorteos-otp-fixture.mjs`. La fixture no es persistencia ni proveedor de correo alternativos; solo datos sintéticos `example.invalid`.

**Evidencias ejecutadas, sin producción:**

- **43/43 Node:** 15 casos nuevos de núcleo/HTTP/contratos y 28 regresiones de Misiones/sesiones de Matemáticas y Sociales. Aislamiento, uso único, tercer error, tiempo simulado, reenvíos, límites, fallo y respuesta tardía de correo, roles, transporte OAuth y Apps Script bajo VM. Se ejecuta `MailApp` controlado; no envío real.
- **Firestore Emulator 1.19.8 / Java 21:** adaptador con SDK real, proyecto exclusivamente `demo-academia-sorteos`, loopback y Rules canónicas cargadas sin cambios. 12 solicitudes concurrentes entre dos accesos generan dos envíos; 10 verificaciones concurrentes permiten un solo uso; tercer error atómico. Seis lecturas/escrituras privadas denegadas: anónimo, invitado y administrador. El token `owner` del emulador es exclusivamente QA; no es un token de producción. No prueba IAM/Rules desplegadas ni firma real de Firebase Auth.
- **Chromium 131:** formulario y API/núcleo reales sobre servidor local; dos participantes, código erróneo/correcto, rechazo de reutilización, reenvío limitado, respuesta de confirmación, configuración inicial cerrada. Responsive 320/390/768/1024/1440, sin overflow; capturas de confirmación móvil/escritorio inspeccionadas. Sin almacenamiento de credenciales en navegador. Recursos tipográficos controlados en QA; respuestas HTTP 400/429 intencionadas por las pruebas negativas no son fallos JS.
- Sintaxis y diff revisados. Sin cambios en Rules, Auth/Administración existente, datos educativos, Misiones, sesiones, navegación general ni asignación. No se ejecutan despliegues ni se envían correos a direcciones reales.

```bash
node --experimental-vm-modules --test tests/sorteos-verificacion.test.mjs tests/sorteos-http.test.mjs tests/misiones-repaso-ui.test.mjs tests/mates-preparacion-sesiones.test.mjs tests/sociales-formativo.test.mjs
QA_NODE_MODULES=/ruta/node_modules FIRESTORE_EMULATOR_JAR=/ruta/emulador.jar node tests/sorteos-firestore-emulador.mjs
NODE_PATH=/ruta/node_modules CHROMIUM_EXECUTABLE=/ruta/chromium node tests/sorteos-verificacion-browser.cjs
```

Dependencias de QA fuera del producto: Playwright, `@google-cloud/firestore`, `@firebase/rules-unit-testing`, Firebase Web SDK y Google Auth Library. La integración final deberá fijar/versionar Admin SDK, Functions y OAuth2Client al construir el adaptador de despliegue aprobado; no se introducen paquetes productivos sin runtime todavía elegido.

### 13.6 Riesgos que no quedan certificados

- No se ha recibido un código desde Gmail en el **nuevo recorrido integrado**; las seis pruebas manuales originales siguen siendo las únicas evidencias reales de correo. El cliente OAuth y `scripts.run` reales no se han probado; tampoco renovación/consentimiento, remitente final, carpeta spam, retrasos ni correo natural tras 5 min.
- No se ha accedido al editor ni al manifiesto de scopes del Apps Script externo. `Codigo.gs` es una función candidata para ese mismo proyecto; no afirma reflejar su estado real.
- No hay Functions/Secret Manager/IAM/App Check de producción configurados, Rules desplegadas verificadas, TTL activo, borrado real probado ni prueba adversarial de Internet. Emulador y callbacks controlados no son certificación de producción.
- No existe enlace entre correo y nombre real ni mecanismo definitivo de invitados; ni contador/estado de sorteo, asignación, recuperación o reinicio. No reutilizar la confirmación de laboratorio como autorización del evento.
- El proveedor necesita el OTP para enviarlo y guarda correo enviado. No se garantiza ausencia de parámetros en registros internos del proveedor: revisar auditoría y no activar logs de cuerpos/tokens. La aplicación no registra PII/códigos ni errores originales del proveedor.

### 13.7 Secuencia segura de cierre

1. **Completado:** Product Owner aprueba la arquitectura presentada y PR #296; merge y verificación de Pages/archivos completados. No se interpreta esta aprobación como configuración ya realizada ni como certificación de producción. No pedir de nuevo la misma decisión funcional/arquitectónica.
2. Tras decidir infraestructura, construir/fijar el adaptador de despliegue y SDKs (incluida la lectura de `rawBody`/`body` ya procesado por Functions, sin asumir el stream Node local intacto), cuenta de ejecución de mínimo privilegio, secretos y App Check reales; volver a revisar límites/IAM/TTL y abuso. Mantener el servicio cerrado durante la configuración. No interpretar aprobar esta PR como certificación automática de producción.
3. Preparar OAuth y API Executable restringido con la cuenta técnica, sin revelar secretos. Habilitar exclusivamente direcciones de prueba autorizadas y repetir envío real, dos participantes simultáneos, acierto/bloqueo/reutilización/caducidad natural/fallo, sin afectar datos educativos.
4. Verificar despliegue y cierre del acceso de prueba, limpieza de datos y ausencia de filtraciones; registrar resultados reales aquí. Solo después evaluar la incorporación al flujo completo de Sorteos y resolver su contrato de identidad pendiente.

**Referencias primarias consultadas 17/12/2026:** [Apps Script API y requisitos](https://developers.google.com/apps-script/api/how-tos/execute), [scripts.run / deploymentId](https://developers.google.com/apps-script/api/reference/rest/v1/scripts/run), [cuotas de Apps Script](https://developers.google.com/apps-script/guides/services/quotas), [OAuth y caducidad](https://developers.google.com/identity/protocols/oauth2#expiration), [Cloud Functions / Blaze](https://firebase.google.com/docs/functions), [control de instancias](https://firebase.google.com/docs/functions/manage-functions), [alertas/costes Firebase](https://firebase.google.com/support/faq), [Firestore REST, IAM y Rules](https://firebase.google.com/docs/firestore/use-rest-api), [transacciones](https://firebase.google.com/docs/firestore/manage-data/transactions), [ID token](https://firebase.google.com/docs/auth/admin/verify-id-tokens), [App Check](https://firebase.google.com/docs/app-check/custom-resource-backend), [Node crypto](https://nodejs.org/api/crypto.html).

---

## 📌 Decisiones adoptadas

| ID | Decisión aprobada | Alcance |
|---|---|---|
| SOR-01 | Sorteos es **genérico**, con «Amigo Invisible» como primera modalidad. | Funcional |
| SOR-02 | Dos experiencias: Administración y Participación, sin otro sistema administrativo. | Funcional |
| SOR-03 | Organizador configura nombre, tipo, fecha, participantes, textos opcionales y email remitente autorizado. | Funcional |
| SOR-04 | Cada participante entra **cuando quiera**, selecciona nombre e introduce su propio email, desconocido para el organizador. | Funcional |
| SOR-05 | Email **solo para código**; resultado **solo en pantalla**. | Privacidad |
| SOR-06 | Asignación **progresiva**, sin autoasignación ni duplicado y sin pareja guardada de forma permanente. | Funcional/datos |
| SOR-07 | Dos estados de participación por persona; misma base Cloud Firestore y accesos existentes, con mínimo mecanismo técnico seguro. | Datos/arquitectura objetivo |
| SOR-08 | El reinicio es administrativo y requiere advertencia sobre resultados ya revelados. | Funcional |

## ✅ DECISIÓN

| Campo | Valor |
|---|---|
| **Estado** | CANCELADO por decisión expresa del Product Owner el 17/12/2026 |
| **Versión activa o propuesta** | 1.5 · cierre histórico |
| **Fecha de aprobación funcional** | 17/12/2026 |
| **Aprobado funcionalmente por** | Product Owner |
| **Aprobación técnica / implementación** | PR #296 integrada como laboratorio deshabilitado; PR #298 cerrada sin integrar; ninguna integración operativa |
| **Sustituye** | — |
| **Sustituido por** | — |

**Impacto:** esta especificación queda como trazabilidad histórica; el inventario técnico reutilizable pertenece a `docs/tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md`. **Sorteos sigue CANCELADO por inviabilidad técnica actual y no es trabajo pendiente ni autorizado.** La resolución futura de bloqueadores permitiría **considerar**, no ejecutar, una nueva decisión del Product Owner. El laboratorio permanece deshabilitado; la PR #298 no se integró.
