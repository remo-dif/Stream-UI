import { createPerfLabSession, hasPerfLabAccess } from "@/lib/perf-lab-auth";

export function GET(request: Request) {
  if (!hasPerfLabAccess(request.headers)) return new Response(null, { status: 404 });
  return Response.json(createPerfLabSession(), { headers: { "Cache-Control": "no-store" } });
}
