// Endpoint usado por el health check post-deploy del pipeline (deploy.yml)
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", time: new Date().toISOString() });
}
