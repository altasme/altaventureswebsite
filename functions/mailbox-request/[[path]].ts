// Catch-all for /mailbox-request/* -- serves the SPA shell so
// MailboxRequestPage's client-side router can take over. See
// functions/_lib/spaShell.ts for why this exists instead of a
// public/_redirects rewrite.
import { serveSpaShell, type SpaShellEnv } from "../_lib/spaShell";

export const onRequest: PagesFunction<SpaShellEnv> = ({ request, env }) => serveSpaShell(request, env);
