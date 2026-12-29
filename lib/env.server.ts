import "server-only";

function required(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    throw new Error(
      `[env.server] Missing required environment variable: ${name}. ` +
        `Set it in .env.local for development or in the Vercel project settings.`,
    );
  }
  return value;
}

function optional(name: string): string | null {
  const value = process.env[name];
  return value && value.trim() !== "" ? value : null;
}

// Getters, so a page that never touches a secret still builds where the
// secret is not registered (deployment.md).
export const serverEnv = {
  get supabaseUrl() {
    return required("NEXT_PUBLIC_SUPABASE_URL").replace(/\/+$/, "");
  },
  get supabaseSecretKey() {
    return required("SUPABASE_SECRET_KEY");
  },
  /** Inquiry notification mail (Resend). All three or the notifier stays off. */
  get inquiryNotifier(): { apiKey: string; from: string; to: string } | null {
    const apiKey = optional("RESEND_API_KEY");
    const from = optional("INQUIRY_NOTIFY_FROM");
    const to = optional("INQUIRY_NOTIFY_TO");
    return apiKey && from && to ? { apiKey, from, to } : null;
  },
} as const;
