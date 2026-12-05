import { timingSafeEqual } from "node:crypto";
import type { AuthUser } from "@/types";

export const isPerfLabEnabled = () =>
  process.env.PERF_LAB === "1" && process.env.NEXT_PUBLIC_PERF_LAB === "1";

export function hasPerfLabAccess(headers: Headers) {
  const expected = process.env.PERF_LAB_SECRET;
  const supplied = headers.get("x-perf-lab-secret");
  return isPerfLabEnabled() && !!expected && !!supplied &&
    /^[a-f0-9]{64}$/.test(expected) && /^[a-f0-9]{64}$/.test(supplied) &&
    timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(supplied, "hex"));
}

export function createPerfLabSession() {
  const token = process.env.PERF_LAB_TOKEN;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) throw new Error("Missing lab mock token");
  const user = {
    id: "perf-lab-user",
    email: "lab@example.invalid",
    role: "user",
    tenantId: "perf-lab-tenant",
    tenantName: "Performance Lab",
  } satisfies AuthUser;
  return { token, user };
}
