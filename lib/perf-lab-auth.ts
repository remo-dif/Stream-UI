import type { AuthUser } from "@/types";

export const perfLabSession = {
  token: "perf-lab-local-session",
  user: {
    id: "perf-lab-user",
    email: "lab@example.invalid",
    role: "user",
    tenantId: "perf-lab-tenant",
    tenantName: "Performance Lab",
  } satisfies AuthUser,
};
