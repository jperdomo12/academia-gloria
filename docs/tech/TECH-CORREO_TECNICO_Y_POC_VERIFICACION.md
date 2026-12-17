# 📩 Cuenta técnica de correo y laboratorio de verificación
## Academia Gloria Valentina

| Campo | Valor |
|---|---|
| **Ruta oficial** | `docs/tech/TECH-CORREO_TECNICO_Y_POC_VERIFICACION.md` |
| **Versión** | 1.1 |
| **Estado** | Cierre documental e inventario histórico; evaluación sin facturación CANCELADA, **NO es un servicio operativo** |
| **Fecha de origen** | 17/12/2026 |
| **Última actualización** | 17/12/2026 |
| **Propietario** | Infraestructura y comunicaciones · conocimiento técnico reutilizable |
| **Responsables** | Product Owner + AI Collaborator |
| **Ámbito** | Cuenta Gmail, Apps Script, pruebas de OTP, código de laboratorio, evidencia, dependencias, bloqueadores y lecciones para ideas futuras |

> **Alcance de gobierno.** El proyecto **Sorteos está CANCELADO POR INVIABILIDAD TÉCNICA en las condiciones actuales**, según decisión del Product Owner de 17/12/2026. **No es trabajo pendiente ni se autoriza continuar.** Si en otro momento se resuelven los bloqueadores, el Product Owner *podría valorar* una nueva decisión explícita para recuperar la iniciativa. Resolver bloqueadores **no** reactiva el desarrollo automáticamente. Este documento registra activos y aprendizajes, no un plan de reanudación.

## 🔗 Fuentes relacionadas

| Fuente | Relación |
|---|---|
| [SPEC-SORTEOS](../specifications/SPEC-SORTEOS.md) | **Propietario funcional:** acuerdos, arquitectura del caso cancelado, pruebas §12–13, cancelación §14. No duplicar allí este inventario. |
| [HandOff oficial](../project/ACADEMIA_GLORIA_HANDOFF_PLANTILLA.md) | Estado operativo de Academia y continuidad sin Sorteos. |
| [PR #294](https://github.com/jperdomo12/academia-gloria/pull/294) | Consolidación del contrato funcional aprobado. |
| [PR #295](https://github.com/jperdomo12/academia-gloria/pull/295) | Registro de pruebas manuales de Gmail y códigos. |
| [PR #296](https://github.com/jperdomo12/academia-gloria/pull/296) y [PR #297](https://github.com/jperdomo12/academia-gloria/pull/297) | Laboratorio de código integrado y su cierre; interfaz pública **deshabilitada**. |
| [PR #298](https://github.com/jperdomo12/academia-gloria/pull/298) | Adaptador de despliegue preparado pero **no integrado**; propuesta cancelada. |
| [PR #299](https://github.com/jperdomo12/academia-gloria/pull/299) | Cancelación documentada en `main`. |
| `docs/DOCUMENTATION_STANDARD.md` | Gobierno documental y diferenciación de estados. |
| `docs/standards/STD-USUARIOS_ROLES_Y_ACCESOS.md` | Referencia normativa existente de identidades y permisos. |

## 🕘 Historial de versiones

| Versión | Fecha | Responsables | Cambios |
|---|---:|---|---|
| 1.1 | 17/12/2026 | Product Owner + AI Collaborator | Cierre final solicitado por PO: conservar todo el conocimiento y cancelar por ahora también la evaluación sin facturación. Presupuesto cero; Spark/sin costo y ninguna cuenta de facturación disponible en las capturas. §13 conserva alternativa y bloqueadores como histórico, prueba mínima no ejecutada y dependencias humanas; #301 cierra solo documentación. Sin integración operativa, configuración ni continuidad autorizada. |
| 1.0 | 17/12/2026 | Product Owner + AI Collaborator | Inventario exhaustivo proporcional de la cuenta técnica y la PoC, resultados observados, archivos integrados/no integrados, bloqueadores y aprendizajes reutilizables. Sorteos continúa cancelado. |

## 🧭 Resumen de contenido

| Sección | Contenido |
|---|---|
| 1. Estado resumido | Diferencia cuenta, ensayo manual, laboratorio integrado y servicio real. |
| 2. Cuenta Gmail técnica | Inventario, titularidad, seguridad y restricciones de datos. |
| 3. Proyecto Apps Script externo | Nombre, propiedad, funciones y autorización demostrada. |
| 4. Pruebas y evidencia | Seis comprobaciones y límites de cada una. |
| 5. Mecánica de la PoC | Código temporal, almacenamiento, hash, caducidad y riesgos. |
| 6. Línea de tiempo | Hitos, PR y destino del código. |
| 7. Código conservado | Inventario de rutas en GitHub y su estado. |
| 8. Arquitectura y bloqueadores | Qué fue diseñado y qué faltaba, sin confundirlo con imposibilidad universal. |
| 9. Conocimiento reutilizable | Capacidades separables para ideas futuras. |
| 10. Seguridad y custodia | Secretos, cuenta, permisos y prevención de abusos. |
| 11. Lecciones de proyecto | Reglas de proporcionalidad, transparencia y gates verificables. |
| 12. Condición de posible reevaluación | Iniciativa cancelada hasta una **nueva decisión** del Product Owner. |
| DECISIÓN | Estado del documento y de la iniciativa de origen. |

---

## 1. Estado resumido: HECHO frente a NO OPERATIVO

| Capacidad o activo | Evidencia y estado real |
|---|---|
| Cuenta Gmail técnica | **Creada y activa**, y utilizada como remitente de mensajes efectivamente recibidos. |
| Proyecto Apps Script | **Creado por el Product Owner** y ejecutado desde su editor, sin publicar Web App. |
| `MailApp.sendEmail()` | **Envío real probado** desde Gmail técnico a una dirección personal de ensayo. |
| Código temporal de seis dígitos | Generación, envío, comprobación correcta, uso único, tercer error y expiración forzada **probados manualmente**. |
| Verificación integrada de múltiples invitados en Academia | **NO demostrada**. Las seis pruebas manuales se realizaron con una única clave de test. |
| Código Node/Firestore y formulario estático | **Integrado mediante PR #296**, validado en emuladores/navegador; formulario publicado pero **deshabilitado**. |
| Envío real en la ruta Academia → backend → Gmail | **NO demostrado ni desplegado**. |
| Backend Functions, IAM, OAuth, App Check reales | **NO configurados/validados operativamente** para esta integración. |
| Adaptador Functions/App Check adicional | **PR #298 cerrada sin merge**; no pertenece a `main`. |
| Aplicación completa de Sorteos | **CANCELADA POR INVIABILIDAD TÉCNICA ACTUAL**; no está en producción ni en backlog activo. |

Una capacidad de envío manual **no valida** la solución extremo a extremo ni revoca la decisión de cancelación.

## 2. Cuenta Gmail técnica: inventario del activo

| Atributo | Registro |
|---|---|
| **Dirección técnica** | **academia.gloria.notificaciones@gmail.com** |
| **Proveedor** | Google / Gmail estándar. |
| **Identidad visible** | Academia Gloria Valentina; finalidad «Notificaciones». |
| **Fecha de creación y primera prueba** | 17/12/2026. |
| **Titular/administrador responsable** | Product Owner; no se confunde con usuario genérico de participantes. |
| **Propósito inicial** | Cuenta emisora independiente del correo personal para pruebas de códigos y eventuales avisos futuros. |
| **Mensajes reales enviados** | Correo de prueba y correo de prueba con código de seis dígitos; recepción confirmada visualmente por Product Owner. |
| **Capacidad disponible** | Gmail funciona como buzón y remitente. **No** existe una API de notificaciones conectada y operativa en Academia. |
| **Estado posterior a la cancelación** | Cuenta creada y funcional; **no usar para reactivar ni automatizar Sorteos** sin autorización nueva. |

Se configuró el correo personal de recuperación siguiendo la secuencia guiada, pero **su identidad exacta y el estado de la recuperación no se registran** aquí. La activación de la **verificación en dos pasos** fue recomendada; este documento **no certifica** su estado en la consola. **No publicar** teléfono, correo personal de recuperación, contraseñas, códigos 2FA ni factores de recuperación.

**Nota de privacidad:** la dirección técnica queda documentada porque el Product Owner pidió inventariar explícitamente la cuenta. El repositorio es público, por lo que esa dirección puede recibir spam; no es una credencial ni debe reutilizarse como token de autorización.

## 3. Proyecto Google Apps Script externo

| Elemento | Registro |
|---|---|
| **Nombre exacto** | **ACADEMIA - Servicio de Notificaciones** |
| **Ubicación** | En la cuenta Gmail técnica, accesible desde [script.google.com](https://script.google.com/home) con dicha cuenta. |
| **Propietario** | Cuenta técnica; no se transfirió el proyecto a otro usuario. |
| **Archivo utilizado** | `Código.gs` en el editor de Apps Script. |
| **Tipo de ejecución** | Funciones ejecutadas **manualmente desde el editor**. No Web App ni endpoint público. |
| **Autorización observada** | Google solicitó «Enviar correo electrónico en tu nombre», y el usuario autorizó. |
| **Función de envío** | `MailApp.sendEmail()`, en contexto de la cuenta ejecutora. |
| **API Executable/OAuth externo** | **No configurado ni probado** desde la aplicación Academia. |

### Funciones creadas y ejecutadas durante la PoC

| Nombre en Apps Script | Responsabilidad |
|---|---|
| `pruebaEnvioEmail()` | Envía un mensaje simple a la dirección de ensayo. |
| `pruebaCodigoVerificacion()` | Genera y envía un código de seis dígitos, sin persistencia de verificación. |
| `enviarCodigoTemporalPrueba()` | Envía código y guarda estado temporal de prueba con caducidad. |
| `validarCodigoTemporalPrueba()` | Compara el código de ensayo; controla intentos, expiración y un único uso. |
| `forzarCaducidadPrueba()` | Cambia la expiración al pasado para validar la rama de rechazo. |

**Distinción importante:** el proyecto real de Apps Script reside **fuera de GitHub** y contiene esas funciones de prueba. El archivo [`servicios/notificaciones/apps-script/Codigo.gs`](../../servicios/notificaciones/apps-script/Codigo.gs) que sí vive en `main` es un **candidato diferente**, para un posible canal privado, **no una copia verificada de las funciones del editor del propietario**. No afirmar que ambos están sincronizados.

El identificador del Apps Script, OAuth, identificadores de despliegue y tokens **no fueron registrados ni se deben registrar públicamente**. No se probó ninguna configuración de despliegue.

## 4. Evidencias de la prueba de concepto (17/12/2026)

| Prueba | Evidencia visual comunicada por Product Owner | Resultado |
|---|---|---|
| 1. Envío SMTP/API abstraído por MailApp | Ejecución completa y mensaje recibido con Gmail técnico como remitente. | **SUPERADA**; solo envío desde editor. |
| 2. Código de seis dígitos | Correo de prueba con código recibido desde Gmail técnico. | **SUPERADA**; generador demostrativo. |
| 3. Código correcto | Registro «Código verificado correctamente». | **SUPERADA**; valor de prueba colocado temporalmente en editor. |
| 4. Código usado | Segunda validación: «No hay ningún código pendiente». | **SUPERADA**; estado eliminado al validar. |
| 5. Tres errores | Registro «Código incorrecto. Máximo de intentos alcanzado». | **SUPERADA**; captura del resultado final. |
| 6. Caducidad | Se ejecutó `forzarCaducidadPrueba()` y después se obtuvo «Código caducado». | **SUPERADA POR SIMULACIÓN**; no se esperó el tiempo real. |

**No probado en estas seis capturas:** dos participantes simultáneos, API abierta desde GitHub Pages, operación desatendida, permisos de terceros, abuso, App Check, uso con Firebase real, caducidad por paso natural de cinco minutos, entregabilidad masiva ni autorización del nombre elegido. La autorización del código **demuestra posesión del email, no identidad personal**.

Las capturas originales pertenecen a la conversación de trabajo; **no se copian al repositorio público** porque podrían contener códigos, cuentas de ensayo, identificadores o detalles de consola.

## 5. Mecánica del prototipo manual y límites

- Código de seis dígitos generado en Apps Script utilizando `Math.random()`; **válido solo para demostración, no para autenticación real**.
- Una clave global de `PropertiesService.getScriptProperties()`: `ACADEMIA_OTP_PRUEBA`. Conservaba una sal, huella SHA-256, fecha de expiración y contador de intentos. Un nuevo envío reemplazaba el estado global, por lo que **no había aislamiento por evento, email o participante**.
- Caducidad prevista: cinco minutos; se evaluó la rama de fecha vencida forzando `expira` en el pasado. Máximo tres errores por código.
- Un acierto eliminaba el registro y bloqueaba su reutilización; la validación se ensayó pegando temporalmente el código recibido en una variable del editor (no es procedimiento aceptable en una web).
- Una sal y un SHA-256 no convierten un OTP de seis dígitos en secreto de alta entropía; la resistencia frente a acceso a los datos depende del esquema de seguridad global.
- No se gestionaron permisos de clientes, sesiones de invitados, emisión de tokens verificables para otros servicios, envíos concurrentes ni cuotas de abuso.

**Valor reutilizable:** la secuencia didáctica «enviar → comprobar → consumir → caducar/bloquear» quedó demostrada manualmente. **No constituye un módulo OTP reutilizable ni desplegado**.

## 6. Línea de tiempo y decisiones de repositorio

| Momento / referencia | Alcance y estado |
|---|---|
| **17/12/2026 · Ideación** | Aplicación genérica de sorteos; organizador con nombres, participantes autónomos, email solo para código, resultado solo en pantalla, estados sin parejas persistentes. |
| [PR #294](https://github.com/jperdomo12/academia-gloria/pull/294) | SPEC funcional 1.0 y continuidad; integrada. |
| **Cuenta Gmail técnica** | Registrada y utilizada para correo real. |
| **Proyecto Apps Script** | Creado; autorización de «enviar correo» y funciones manuales. |
| [PR #295](https://github.com/jperdomo12/academia-gloria/pull/295) | Seis pruebas de correo/OTP recogidas en SPEC; integrada. |
| [PR #296](https://github.com/jperdomo12/academia-gloria/pull/296) | Diseño backend + laboratorio Node y Firestore, formulario estático; **integrada**, formulario **deshabilitado**. |
| [PR #297](https://github.com/jperdomo12/academia-gloria/pull/297) | Cierre documental de laboratorio; integrada. |
| [PR #298](https://github.com/jperdomo12/academia-gloria/pull/298) | Adaptador candidato Functions/App Check, integración adicional **no aprobada ni fusionada**; PR **cerrada sin merge**. |
| [PR #299](https://github.com/jperdomo12/academia-gloria/pull/299) | Formaliza la **cancelación por inviabilidad técnica**. |
| **17/12/2026 · Interpretación posterior del Product Owner** | Cancelado **en las condiciones técnicas actuales**. Si alguna vez se resuelven los bloqueadores, **se podría plantear** recuperación solo con nueva decisión. No es continuación diferida. |

## 7. Inventario de código conservado en `main`

**Servicio de laboratorio (no desplegado):**

| Ruta | Función y grado de madurez |
|---|---|
| `servicios/notificaciones/otp.mjs` | Núcleo OTP de ensayo con generador criptográfico Node, HMAC, límite de envíos y estado; probado localmente. |
| `servicios/notificaciones/firestore.mjs` | Adaptador transaccional al Firestore **existente** y comprobación de rol administrador; pruebas en emulador. |
| `servicios/notificaciones/http.mjs` | Handler HTTP cerrado por defecto, sin instancia de servidor de producción. |
| `servicios/notificaciones/apps-script.mjs` | Adaptador candidato a `scripts.run` con OAuth; **no probado contra Apps Script real**. |
| `servicios/notificaciones/apps-script/Codigo.gs` | Función candidata para un API Executable privado, **no desplegada** en proyecto externo. |
| `herramientas/sorteos/prueba-email/` | Interfaz HTML/CSS/JS de ensayo; la conexión pública usa `endpoint:null`, no solicita email y no envía códigos. |
| `tests/sorteos-verificacion.test.mjs` y `tests/sorteos-http.test.mjs` | Pruebas automatizadas de servicio local/contratos. |
| `tests/sorteos-firestore-emulador.mjs` | Pruebas de transacciones y Rules en proyecto `demo-*`, sin datos de producción. |
| `tests/sorteos-verificacion-browser.cjs` | Recorridos de navegador controlados y responsive. |
| `tests/helpers/sorteos-otp-fixture.mjs` | Datos de prueba efímeros y direcciones `example.invalid`. |

**Resultados reportados en PR #296 y SPEC-SORTEOS §13:** 43 pruebas Node (15 nuevas + 28 de regresión), transacciones y denegaciones en Firestore Emulator, Chromium en 320/390/768/1024/1440 px, despliegue **estático** Pages correcto (run 50137466900). **Eso no equivale a producción ni a un backend funcional**.

**Código fuera de `main`:** [PR #298](https://github.com/jperdomo12/academia-gloria/pull/298) preserva su historial con candidato de Firebase Functions, App Check, configuración pública y tests adicionales. No es implementación aprobada ni debe integrarse sin decisión completamente nueva. No copiar desde ahí por inercia. La PR #298 reporta 52 pruebas Node (43 previas + 9 del adaptador) y validación local/emulada; estas evidencias no se repitieron en el cierre, no pertenecen a una integración de producción y no prueban la alternativa sin Blaze.

## 8. Arquitectura estudiada y bloqueadores técnicos

### 8.1 Diseño examinado, no operativo

Propuesta estudiada: formulario GitHub Pages → backend confiable mínimo (Firebase Functions/Node) → Firestore existente para estado OTP → OAuth restringido hacia Apps Script API Executable → Gmail técnico para correo. Firebase Auth permitía distinguir un administrador real; App Check ofrecía una protección adicional, **no identidad del invitado**.

**Se verificaron contratos y partes locales**, pero no se completó el despliegue, autorización privada, enlace OAuth ni prueba extremo a extremo con email real desde la web.

### 8.2 Bloqueadores y dependencias que explican la inviabilidad en el alcance disponible

| Bloqueador / dependencia | Situación verificada durante la ejecución |
|---|---|
| **Backend seguro frente a GitHub Pages estático** | El navegador público no puede almacenar contraseñas/tokens ni ofrecer por sí solo un endpoint confiable. No había backend operativo. |
| **Habilitación de Cloud Functions y plan Blaze** | Durante el desarrollo original no se comprobó la consola. Posteriormente el PO aportó capturas: **Spark**, «Sin costo» y ninguna cuenta de facturación disponible para ese acceso. Presupuesto cero confirmado: **no habilitar Blaze ni crear/vincular facturación**. §13 documenta evaluación distinta, no reactivación. |
| **OAuth/API Executable de Apps Script** | Había prueba manual de `MailApp`, **no** credenciales, despliegue API Executable ni renovación OAuth en backend real. |
| **IAM, secretos y permisos de ejecución** | No había identidad/secretos de servicio verificados en producción. No podían sustituirse por credenciales públicas. |
| **App Check / abuso / cuotas** | Protecciones simuladas en QA, no validadas contra tráfico real. Acceso genérico sin controles permitiría abuso del correo. |
| **Reglas Firestore vs Admin SDK** | Reglas probadas en emulador, pero Admin SDK opera con permisos de IAM y no queda protegido por Rules del cliente; requería pruebas de permisos reales. |
| **Identidad de participante** | Validar email no demuestra que corresponde al nombre elegido de una lista; alternativa de «primer email» no aprobada como garantía de identidad. |
| **Sorteo concurrente y privado** | Algoritmo y cambio atómico sin parejas persistentes no habían sido implementados ni verificados en producción. |
| **Operatividad y mantenimiento** | Falta comprobar correos reales integrados, caducidad natural, renovación de autorizaciones, coste y retención efectiva de datos. |

**Conclusión técnica y de decisión:** con estos bloqueadores sin resolver en el contexto del proyecto, el Product Owner decidió **cancelar por inviabilidad técnica**. Esto es un juicio válido del alcance y de sus restricciones actuales, **no una demostración matemática de imposibilidad perpetua ni una invitación a mantener tareas abiertas**.

## 9. Conocimiento aprovechable para otras ideas (sin activar trabajos)

- **Cuenta técnica separada:** patrón de separar correo personal y comunicaciones del producto. La cuenta ya existe; su reutilización requeriría evaluar permisos, seguridad y propósito concreto.
- **Apps Script/MailApp para tareas controladas:** útil para ensayos manuales, avisos internos o propuestas de bajo volumen **cuando la identidad ejecutora y el modo de autorización estén claros**; no demuestra un endpoint público seguro.
- **Separar «email enviado» y «identidad verificada»:** son capacidades distintas; prueba de entrega tampoco acredita propiedad de un nombre de participante.
- **Operaciones atómicas en Firestore:** evidencia de laboratorios y transacciones potencialmente reusable como patrón de calidad, sujeto a revisión del nuevo caso.
- **Pruebas de aislamiento y estados:** caducidad, uso único, reintentos, concurrencia, rate limiting, fallos de proveedor y respuestas tardías sirven como lista de riesgos para otras experiencias.
- **Diseño seguro por defecto:** componente sin endpoint y con formulario deshabilitado hasta verificar infraestructura evita exponer correo técnico y datos.
- **Fuentes y código:** el resultado de la PoC está documentado en esta referencia y en SPEC-SORTEOS. Ninguna aplicación distinta hereda automáticamente las decisiones, roles o infraestructura pensados para Sorteos.

## 10. Seguridad, custodia y límites del inventario

**No registrar ni publicar** contraseñas de la cuenta Gmail, dirección personal de recuperación, teléfonos, códigos 2FA o OTP reales, IDs de despliegue privados, secretos OAuth, refresh tokens, claves HMAC, credenciales Firebase, datos de invitados ni capturas que los contengan. El repositorio contiene **solo** el nombre de la cuenta técnica y referencias no secretas.

La cuenta Gmail fue creada con la titularidad del Product Owner. Se recomendó activar 2FA y recuperación, pero **su estado actual no se ha auditado desde la consola**. Tampoco se verificó la revocación o persistencia de autorizaciones del Apps Script, ni su situación de seguridad. No atribuirle estado de «cuenta de servicio certificada».

**El activo Gmail NO se ha eliminado por cancelar Sorteos**; es una cuenta existente que el Product Owner puede administrar. El script externo continúa bajo su control y no se modificó automáticamente desde GitHub. No ejecutar desde aquí nuevos scripts, despliegues o pruebas sin instrucción explícita.

**Privacidad de correo:** los mensajes enviados por Gmail pueden quedar en la carpeta de enviados del remitente; esta fue la razón funcional para decidir que, si se hiciera un sorteo secreto, el nombre asignado se mostraría solo en pantalla. El correo se usaría solo para códigos, y se necesitaría una solución real de protección frente a abuso.

## 11. Lecciones metodológicas obligatorias para futuros desarrollos

1. **Elegir y validar antes la solución mínima real:** primer diagrama completo, infraestructura necesaria, dependencia humana, pruebas de extremo a extremo y costes visibles antes de construir laboratorios extensos.
2. **Inventariar desde el inicio bloqueadores materiales:** plan de facturación, control de la cuenta, proveedor externo, IAM, OAuth, acceso a consola, limitaciones del cliente público. Un prototipo exitoso no elimina automáticamente esos bloqueos.
3. **Presentar alternativas proporcionales:** mínimo viable, simplificación de UX, solución asistida/manual o congelación/cancelación cuando las condiciones no acompañan. No crear otra capa por defecto.
4. **Informar estados separados:** PROPUESTO, IMPLEMENTADO LOCAL, TESTEADO EN EMULADOR, INTEGRADO EN GIT, PUBLICADO ESTÁTICO, DESPLEGADO y OPERATIVO REAL. Son hitos distintos.
5. **No trasladar tareas técnicas al Product Owner si pueden resolverse mediante herramientas:** pedir intervención humana solo para consentimiento, identidad o accesos que realmente lo requieran.
6. **Cortar el alcance si no se logra el objetivo del usuario:** no prolongar la ejecución porque «hay código»; exponer el bloqueo, el esfuerzo pendiente y el impacto con precisión.
7. **Conservar decisiones y evidencias en GitHub:** un único documento propietario por capacidad y enlaces al histórico, sin fuentes paralelas.

## 12. Condiciones de una posible reevaluación futura

**La iniciativa permanece CANCELADA.** Solo si en el futuro los bloqueadores técnicos relevantes dejan de impedir una solución proporcional, el Product Owner **podrá decidir si vale la pena analizar de nuevo Sorteos**. Ese supuesto futuro **no es compromiso, backlog, tarea de investigación, automatización ni autorización de desarrollo**.

Si se plantease una nueva idea que utilice correo, se deberá empezar por su propio alcance y riesgos; esta referencia sirve para evitar repetir las pruebas manuales y reconocer sus límites, **no** para desplegar o reaprovechar automáticamente el laboratorio cancelado.

## 13. Evaluación sin facturación · CERRADA/CANCELADA · 17/12/2026

### 13.1 Alcance de la evaluación histórica y hechos comprobados

El Product Owner autorizó evaluar una alternativa de correo con presupuesto **cero**, después de rechazar expresamente habilitar Blaze. Posteriormente solicitó **documentar y cancelar por ahora**, incluyendo esta evaluación. No hay análisis, implementación ni prueba operativa pendientes de ejecución. La autorización histórica no permite reabrir #298, desplegar Web Apps públicas o ampliar permisos.

- Capturas aportadas por el PO en su sesión habitual: acceso a `academia-gloria`, plan **Spark**, coste «Sin costo» y asistente «No tienes una cuenta de Facturación de Cloud». No prueban el rol IAM exacto ni que no existan cuentas de facturación fuera de las visibles para ese acceso.
- No se creó/vinculó facturación ni se confirmó un cambio de plan. La sesión habitual del PO no está disponible en el navegador de Desarrollo; no atribuir a Desarrollo acceso autenticado al proyecto.
- **Email no exige Blaze por sí mismo:** las seis pruebas MailApp ya conservadas lo demuestran en su contexto. **Cloud Functions de Firebase sí exige Blaze**; esta ruta queda excluida del alcance con presupuesto cero, aunque incluya cuotas gratuitas.
- No asumir que un mock, emulador o prueba previa certifica una arquitectura distinta. No se han ejecutado nuevas pruebas funcionales ni envíos reales durante esta evaluación.

### 13.2 Alternativa estudiada y archivada, NO solución certificada

**Academia enlaza a un formulario servido por el Apps Script existente → `google.script.run` → funciones privadas de validación/envío → Firestore existente para estado duradero.** MailApp envía desde la cuenta técnica. No hay Cloud Functions, Secret Manager de pago, otra base de datos ni proveedor de pago.

La documentación oficial confirma que HtmlService puede alojar una Web App y que sus páginas pueden invocar funciones servidor mediante `google.script.run`. Ese mecanismo solo está disponible en páginas HtmlService: **no es un reemplazo directo de `fetch` desde GitHub Pages**. No usar `no-cors`, JSONP, CORS supuesto o un secreto en JavaScript como atajo. El enlace/formulario hospedado por Google sería un cambio concreto de experiencia frente al formulario íntegro en Pages; no declararlo aprobado por la arquitectura anterior.

| Aspecto | Conclusión de esta revisión | Pendiente antes de operación |
|---|---|---|
| Interfaz y envío | Capacidad soportada por Apps Script; MailApp ya tiene evidencia de editor. | Probar una llamada real desde formulario, no desde el editor. Reutilizar presentación de Academia; no otra transcripción de producto. |
| Cuenta ejecutora | Una Web App puede ejecutar como propietario; esto permite usar su MailApp sin crear cuentas personales de Academia para invitados. | No confundir propietario con identidad del visitante. Revisar acceso anónimo/restringido y scopes reales. No publicar acceso abierto por defecto. |
| Persistencia | Firestore REST acepta tokens Firebase o Google OAuth; es una vía candidata para conservar la BD actual. | Identidad autorizada, mínimo privilegio y transacciones reales. OAuth/IAM puede omitir Rules. No dar Owner/Editor ni claves al navegador para conseguir que funcione. No usar Sheets, ScriptProperties ni Cache como segunda BD de OTP. |
| Criptografía | Apps Script ofrece primitivas HMAC; no ejecuta directamente las importaciones `node:crypto` del núcleo conservado. | Resolver y revisar generación criptográfica de OTP/tickets y comparación, sin `Math.random()`, sin asumir seguridad por usar hash/UUID y sin inventar un algoritmo. No copiar el prototipo manual como servicio. |
| Autorización y abuso | Un formulario alojado por Google no autoriza por sí solo el envío. | Acceso privado, lista de 1–5 destinos, contenido fijo, caducidad, uso único, intentos, rate limits y bloqueo global en servidor; identidad administrativa canónica y controles de cliente no confiables. No omitir App Check de la propuesta anterior sin revisar una defensa equivalente y sus límites. |
| Concurrencia | Apps Script dispone de LockService; Firestore dispone de transacciones. | Comprobar dos participantes y reintentos reales. Un lock del script no sustituye la atomicidad de Firestore ante otros escritores. Envío fuera de transacción y sin retry automático incierto. |
| Coste y disponibilidad | Se conserva Spark sin cuenta de facturación; Apps Script/MailApp tienen cuotas. Cuenta personal: actualmente 100 destinatarios/día, compartidos y sujetos a cambio. | Límite deliberado inferior para ensayo. Agotar cuota debe detener el servicio, sin activar servicios de pago. No prometer disponibilidad ilimitada ni que un uso sin cargo hoy garantice continuidad futura del proveedor. |

**Conclusión:** existe una alternativa técnicamente plausible sin Blaze. No está demostrada aún la integración completa y segura con Firestore, invitados y códigos. No se ha eliminado el conjunto de bloqueadores ni se justifica reactivar Sorteos con esta revisión.

### 13.3 Prueba mínima NO ejecutada · propuesta archivada

La siguiente secuencia se conserva únicamente para una posible reevaluación futura; **no es siguiente paso, backlog ni autorización actual**:

1. En el **mismo Apps Script existente**, preparar únicamente una pantalla HtmlService con un botón que invoque una función de envío **restringida al propietario** y a un único destino de ensayo fijo. Sin email, asunto o cuerpo arbitrarios; sin OTP, registros educativos ni estado duradero adicional en esta primera comprobación de canal. Es una prueba de transporte, **no** verificación de identidad.
2. Verificar en navegador real **formulario → función servidor → correo recibido**, junto con rechazo de operación deshabilitada/destino alterado y ausencia de OAuth en cliente. Esta prueba aún necesita acceso a la cuenta técnica y la autorización del propietario; presupuesto cero no elimina esa dependencia humana.
3. Solo si funciona, revisar el acceso mínimo real a Firestore, identidad/criptografía y protecciones, y decidir si compensa una prueba OTP de dos participantes. No ampliar directamente al motor de Sorteos, ni presentar la prueba de envío como solución de esos puntos.
4. Parar si exige facturación, permisos amplios injustificados, otra BD, secretos públicos o un compromiso funcional no aprobado. Informar el impedimento concreto antes de escribir más implementación.

No se añadió el código de esta propuesta ni se modificó el proyecto externo. No hay tarea automática en segundo plano. La [PR #301](https://github.com/jperdomo12/academia-gloria/pull/301) se limita a este cierre documental y al HandOff/SPEC relacionados; no incorpora código de #298 ni requiere cambios de plan, IAM, Rules o datos. La nueva experiencia y cualquier reactivación funcional necesitarían una decisión expresa distinta.

**Fuentes primarias consultadas 17/12/2026:** [precios Firebase / Spark–Functions](https://firebase.google.com/pricing), [Web Apps y contexto ejecutor](https://developers.google.com/apps-script/guides/web), [HtmlService y google.script.run](https://developers.google.com/apps-script/guides/html/communication), [cuotas Apps Script](https://developers.google.com/apps-script/guides/services/quotas), [API REST Firestore y autenticación](https://firebase.google.com/docs/firestore/use-rest-api), [IAM Firestore](https://firebase.google.com/docs/firestore/security/iam), [V8 y diferencias de runtime](https://developers.google.com/apps-script/guides/v8-runtime), [Utilities criptográficas](https://developers.google.com/apps-script/reference/utilities/utilities). Lectura documental y contraste de repositorio, **sin prueba real de la alternativa**.

### 13.4 Estado final y condiciones de recuperación

**CANCELADO POR AHORA, por decisión expresa del Product Owner de 17/12/2026.** La última instrucción es conservar el conocimiento y cerrar, no seguir investigando ni preparar la prueba de §13.3. Sorteos mantiene su cancelación por inviabilidad técnica en las condiciones actuales.

- **Restricción económica:** presupuesto cero, sin Blaze, cuenta de facturación, servicios de pago ni compromiso de consumo futuro. La ruta Functions preparada en #298 no cumple esta restricción. Esto es un impedimento de esa arquitectura, no una prueba de imposibilidad universal de enviar email.
- **Accesos:** el PO pudo entrar en Firebase desde su navegador habitual. Desarrollo no obtuvo una sesión autenticada reutilizable ni comprobó IAM. Los intentos de acceso no alcanzaron una verificación de móvil completada; no existe evidencia suficiente para atribuirlo a un bloqueo de automatización o a una causa técnica concreta de Google. No registrar contraseñas, códigos, cookies ni factores de recuperación.
- **Qué no se ha hecho:** configurar backend, OAuth/API Executable, App Check, permisos reales de Firestore, TTL o limpieza; publicar Web App; recibir correo desde el nuevo formulario; verificar dos participantes reales, caducidad natural ni asignación. Tampoco se ha probado la alternativa gratuita. No certificarla por analogía con las pruebas anteriores.
- **Qué se conserva:** cuenta técnica y script externo bajo control del PO, funciones manuales y sus seis evidencias, laboratorio deshabilitado de #296/#297, historial técnico de #298 cerrada sin merge, revisión documental de #301 y fuentes oficiales. No se eliminan cuentas, scripts ni ramas.
- **Qué no queda activo:** desarrollo, evaluación adicional, prueba de envío, despliegue, solicitud de credenciales, automatización, backlog de continuación o compromiso de fecha.
- **Reconsideración futura:** solo si se resuelven bloqueadores relevantes y el PO toma una nueva decisión explícita de alcance. Empezar por viabilidad de extremo a extremo, permisos y coste, no por reanudar automáticamente la implementación. Si se mantiene presupuesto cero, no proponer una cuota gratuita que exija facturación como equivalente.
- **Lección de ejecución:** comunicar tempranamente el mínimo técnico completo, accesos externos, coste, dependencias humanas y evidencia faltante. La complejidad percibida o el volumen de pruebas locales no sustituyen una integración operativa ni justifican prolongar el desarrollo.

## ✅ DECISIÓN

| Campo | Valor |
|---|---|
| **Estado del documento** | Referencia técnica histórica aprobada para conservación |
| **Versión** | 1.1 |
| **Fecha** | 17/12/2026 |
| **Responsables** | Product Owner + AI Collaborator |
| **Iniciativa originaria** | Sorteos **CANCELADA POR INVIABILIDAD TÉCNICA ACTUAL** |
| **Reactivación** | Nunca automática; incluye evaluación y prueba gratuita; requiere **nueva decisión expresa del Product Owner** |
| **Destino** | `docs/tech/` como inventario transversal; SPEC-SORTEOS permanece propietaria del producto cancelado |

**Impacto:** conocimiento técnico preservado y localizable para evaluar ideas futuras sin confundir la prueba manual Gmail, el laboratorio de GitHub y un servicio de notificaciones operativo.
