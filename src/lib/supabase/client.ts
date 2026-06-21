"use client";

import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for Client Components (e.g. the admin login form,
 * upload widgets). Returns null until env vars are configured.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}
