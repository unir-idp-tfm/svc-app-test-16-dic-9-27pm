// Sonda de vida y de preparación de Kubernetes, y punto de medición de la
// evaluación: la primera respuesta 200 marca que el servicio está disponible.
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({
    status: 'ok',
    service: 'app-test-16-dic-9-27pm',
    version: process.env.APP_VERSION ?? 'dev',
    timestamp: new Date().toISOString(),
  });
}
