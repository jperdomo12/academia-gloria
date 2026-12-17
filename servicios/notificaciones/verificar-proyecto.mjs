// Predeploy: no permitir una segunda base/proyecto por error ni despliegue sin revisión.
if (process.env.GCLOUD_PROJECT !== 'academia-gloria') {
  console.error('El destino debe ser el proyecto existente academia-gloria.');
  process.exitCode = 1;
}
