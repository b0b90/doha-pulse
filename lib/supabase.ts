import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getAllStations, getStationBySlug } from "@/lib/stations";
import type { Station } from "@/types/station";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True only when the owner has configured Supabase (see SUPABASE_SETUP.md). */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(supabaseUrl as string, supabaseAnonKey as string);
  }
  return client;
}

/**
 * Stations source: Supabase `stations` table when configured, otherwise the
 * typed seed JSON in `data/stations.json`. The site works fully without
 * Supabase — the JSON is the fallback, not a demo.
 */
export async function fetchStations(): Promise<Station[]> {
  const supabase = getSupabase();
  if (!supabase) return getAllStations();
  const { data, error } = await supabase
    .from("stations")
    .select("*")
    .order("max_kw", { ascending: false });
  if (error || !data || data.length === 0) {
    console.warn(
      "Supabase stations read failed or empty, falling back to seed JSON:",
      error?.message,
    );
    return getAllStations();
  }
  return data as unknown as Station[];
}

export async function fetchStationBySlug(slug: string): Promise<Station | undefined> {
  const supabase = getSupabase();
  if (!supabase) return getStationBySlug(slug);
  const { data, error } = await supabase
    .from("stations")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error || !data) return getStationBySlug(slug);
  return data as unknown as Station;
}
