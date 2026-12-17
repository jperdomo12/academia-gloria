/* CANDIDATA: añadir al proyecto técnico existente tras revisión/aprobación.
 * API Executable privado, invocable únicamente por la cuenta técnica autorizada.
 * Sin doGet/doPost, Math.random, estados OTP ni credenciales Firebase. */
function enviarCodigoPruebaAcademia(datos) {
  var config = PropertiesService.getScriptProperties();
  if (config.getProperty('PRUEBA_EMAIL_HABILITADA') !== 'SI') throw new Error('PRUEBA_DESHABILITADA');
  var email = typeof datos?.email === 'string' ? datos.email.toLowerCase() : '';
  var permitidos = JSON.parse(config.getProperty('PRUEBA_EMAIL_DESTINOS') || '[]');
  if (!Array.isArray(permitidos) || permitidos.length < 1 || permitidos.length > 5 ||
      !permitidos.includes(email) || /[\r\n,;]/.test(email) ||
      !/^\d{6}$/.test(datos.codigo) || !/^[a-f0-9]{48}$/.test(datos.solicitudId)) throw new Error('SOLICITUD_NO_AUTORIZADA');
  // Remitente real: cuenta técnica ejecutora. Sin from/to/body/subject arbitrarios.
  if (MailApp.getRemainingDailyQuota() < 1) throw new Error('CUOTA_AGOTADA');
  MailApp.sendEmail({
    to:email, subject:'Academia · Código de verificación de prueba',
    body:'Tu código de prueba es: ' + datos.codigo + '\n\nCaduca como máximo en 5 minutos. No lo compartas. Si no solicitaste esta prueba, ignora el mensaje.'
  });
  return {enviado:true}; // No devolver código ni dirección al caller como diagnóstico.
}
