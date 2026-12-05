# Performance lab notes

The checkout started at `48787133af194da30e58c42b40aca23ef1fa34b8`.

## Authentication

Middleware calls Supabase `getUser()` on protected navigations and redirects
unauthenticated users to login. The client auth hook reads the Supabase session,
subscribes to changes and stores the access token in memory with Zustand.
It loads the profile and tenant through `GET /api/v1/auth/user` and
`GET /api/v1/tenants/current`. The chat UI sends the token as a bearer header.

## Chat backend contract

The frontend calls `GET` and `POST /api/v1/chat/conversations`, and `GET`
and `DELETE /api/v1/chat/conversations/:id`. It reads history from
`GET /api/v1/chat/conversations/:id/messages`, with `limit` and optional
`before` query parameters. The usage dashboard endpoint is
`GET /api/v1/usage/dashboard`.

The browser posts to `/api/chat`. The Next.js proxy sends the latest user
text as `{ "content": "…" }` to
`POST /api/v1/chat/conversations/:id/messages`. It expects LF-delimited
SSE blocks with a blank line after each event. It reads
`data: {"text":"…"}`, ignores `data: [DONE]`, and surfaces
`data: {"error":"…"}` as a stream failure. The browser receives a plain text
stream through `TextStreamChatTransport`.

This backend contract is assumed from the frontend. The sibling Stream-API
checkout was absent, so the backend controller was not verified.

## Lab authentication

Set `PERF_LAB=1` for both build and start. Next derives the browser flag at
build time. The runner binds the app and mock to loopback and generates a new
secret and a separate mock bearer token on each start. The proxy checks the
secret before allowing chat navigation. The client obtains its session from
the server after a second secret check. The runner attaches the secret to
local chat and session requests. The session endpoint does not cache its
response. The production server rejects lab startup without both credentials.
The runner generates a third bearer token for mock scenario resets and
completion status. It keeps this token in the runner process and excludes
mock control endpoints from browser requests.

Application files touched for lab auth are `next.config.ts`, `proxy.ts`
(named `middleware.ts` at the baseline tag),
`hooks/useAuth.ts`, `lib/perf-lab-auth.ts`, and
`app/api/perf-lab/session/route.ts`.
