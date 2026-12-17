/* Recibe instancias del Admin SDK del MISMO proyecto. No inicia otra base de datos.
 * No hay dependencia de Admin SDK en el navegador ni claves de cuenta de servicio. */
import { ErrorVerificacion } from './otp.mjs';
const coleccion = 'sorteosVerificacionPrueba';
export function crearAlmacenFirestore(db) {
  return {
    transaccion: fn => db.runTransaction(async transaction => fn({
      leer: async id => {const snap = await transaction.get(db.collection(coleccion).doc(id)); return snap.exists ? snap.data() : null;},
      escribir: (id, datos) => transaction.set(db.collection(coleccion).doc(id), datos)
    }))
  };
}
export async function verificarAdministrador(auth, db, token) {
  // UID del actor real; no Persona Activa, email, nombre ni rol enviado por el cliente.
  const actor = await auth.verifyIdToken(token, true);
  const asignacion = await db.collection('usuarioRoles').doc(actor.uid).get();
  const datos = asignacion.exists && asignacion.data();
  if (datos?.activo !== true || typeof datos.roleId !== 'string' || !/^[^/]{1,120}$/.test(datos.roleId)) throw new ErrorVerificacion('NO_AUTORIZADO');
  const rol = await db.collection('roles').doc(datos.roleId).get();
  if (!rol.exists || rol.data().activo !== true || rol.data().nivelAcceso !== 'administracion') throw new ErrorVerificacion('NO_AUTORIZADO');
  return actor.uid;
}
