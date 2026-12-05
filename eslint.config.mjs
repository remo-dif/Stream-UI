import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    // Keep existing effect behavior during the framework upgrade.
    files: [
      "app/admin/page.tsx", "components/AppSidebar.tsx",
      "components/chat/ChatErrorBanner.tsx", "hooks/useJobPoller.ts", "hooks/useQuota.ts",
    ],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "measurements/**", "perf-lab/**"]),
]);
