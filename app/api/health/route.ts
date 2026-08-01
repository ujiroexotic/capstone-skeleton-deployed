export async function GET() {
  return Response.json({
    status: "ok",
    service: "capstone-skeleton",
    environment: "preview",
    timestamp: new Date().toISOString(),
  });
}
