"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  AlertTriangle,
  Database,
  LogOut,
  Newspaper,
  PlugZap,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { getAllStations } from "@/lib/stations";
import type { Station } from "@/types/station";

type Tab = "stations" | "posts";

interface PostRow {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  tags: string;
}

const EMPTY_STATION: Station = {
  id: "",
  slug: "",
  name: { en: "", ar: "" },
  district: "",
  operator: "Kahramaa / Tarsheed",
  address: "",
  lat: 25.2854,
  lng: 51.531,
  coordsApproximate: true,
  connectors: [{ type: "CCS2", count: null, kw: 50 }],
  maxKw: 50,
  reportedKw: null,
  pricing: "check-tarsheed-app",
  status: "unverified",
  amenities: [],
  hours: null,
  notes: "",
  areaTag: "landmark",
};

const EMPTY_POST: PostRow = {
  slug: "",
  title: "",
  excerpt: "",
  body: "",
  date: new Date().toISOString().slice(0, 10),
  tags: "",
};

export function AdminClient() {
  const supabase = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("stations");
  const [stations, setStations] = useState<Station[]>(getAllStations());
  const [editing, setEditing] = useState<Station | null>(null);
  const [connectorsJson, setConnectorsJson] = useState("");
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [editingPost, setEditingPost] = useState<PostRow | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, s) =>
      setSession(s),
    );
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session) return;
    supabase
      .from("stations")
      .select("*")
      .order("max_kw", { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) setStations(data as unknown as Station[]);
      });
    supabase
      .from("posts")
      .select("*")
      .order("date", { ascending: false })
      .then(({ data }) => {
        if (data) setPosts(data as unknown as PostRow[]);
      });
  }, [supabase, session]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  const startEditStation = (s: Station) => {
    setEditing({ ...s, name: { ...s.name }, connectors: [...s.connectors] });
    setConnectorsJson(JSON.stringify(s.connectors, null, 2));
    setNotice(null);
  };

  const saveStation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !editing) return;
    setSaving(true);
    setNotice(null);
    try {
      const connectors = JSON.parse(connectorsJson) as Station["connectors"];
      const row = {
        ...editing,
        connectors,
        max_kw: editing.maxKw,
        reported_kw: editing.reportedKw,
        coords_approximate: editing.coordsApproximate,
        area_tag: editing.areaTag,
      };
      // Strip camelCase duplicates the table does not have
      delete (row as Record<string, unknown>).maxKw;
      delete (row as Record<string, unknown>).reportedKw;
      delete (row as Record<string, unknown>).coordsApproximate;
      delete (row as Record<string, unknown>).areaTag;
      const { error } = await supabase.from("stations").upsert(row, { onConflict: "slug" });
      if (error) throw new Error(error.message);
      setStations((prev) => {
        const next = prev.filter((s) => s.slug !== editing.slug);
        return [...next, editing];
      });
      setNotice(`Saved “${editing.name.en}”.`);
      setEditing(null);
    } catch (err) {
      setNotice(
        `Save failed: ${err instanceof Error ? err.message : "invalid connectors JSON or database error."}`,
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteStation = async (slug: string) => {
    if (!supabase) return;
    if (!window.confirm(`Delete station “${slug}”? This cannot be undone.`)) return;
    const { error } = await supabase.from("stations").delete().eq("slug", slug);
    if (error) {
      setNotice(`Delete failed: ${error.message}`);
      return;
    }
    setStations((prev) => prev.filter((s) => s.slug !== slug));
    setNotice(`Deleted “${slug}”.`);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !editingPost) return;
    setSaving(true);
    setNotice(null);
    const row = {
      ...editingPost,
      tags: editingPost.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    const { error } = await supabase.from("posts").upsert(row, { onConflict: "slug" });
    if (error) {
      setNotice(`Save failed: ${error.message}`);
    } else {
      setPosts((prev) => {
        const next = prev.filter((p) => p.slug !== editingPost.slug);
        return [...next, editingPost];
      });
      setNotice(`Saved post “${editingPost.title}”.`);
      setEditingPost(null);
    }
    setSaving(false);
  };

  if (!supabase) {
    return (
      <div className="rounded-xl border border-gold/40 bg-gold/10 p-5 text-sm leading-relaxed text-ink">
        Supabase is not configured, so the admin panel is in preview mode:
        forms below show the seed data but cannot save. Follow{" "}
        <code className="rounded bg-paper px-1 py-0.5">SUPABASE_SETUP.md</code>{" "}
        to create the project and add the two environment variables.
      </div>
    );
  }

  if (!session) {
    return (
      <form onSubmit={signIn} className="max-w-sm space-y-4 rounded-xl border border-sand-deep bg-paper p-5">
        <h2 className="font-display text-xl font-semibold text-ink">Admin sign-in</h2>
        <p className="text-sm text-ink-soft">
          Sign in with the Supabase Auth account created for Doha Pulse. No
          public write access exists without it.
        </p>
        <div>
          <label htmlFor="admin-email" className="text-sm font-medium text-ink">Email</label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="text-sm font-medium text-ink">Password</label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
          />
        </div>
        {authError && <p className="text-sm text-ember" role="alert">{authError}</p>}
        <button type="submit" className="w-full rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-paper hover:bg-maroon-deep">
          Sign in
        </button>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "stations"}
            onClick={() => setTab("stations")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium ${tab === "stations" ? "border-maroon bg-maroon text-paper" : "border-sand-deep bg-paper text-ink"}`}
          >
            <PlugZap className="h-4 w-4" strokeWidth={1.75} /> Stations ({stations.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "posts"}
            onClick={() => setTab("posts")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium ${tab === "posts" ? "border-maroon bg-maroon text-paper" : "border-sand-deep bg-paper text-ink"}`}
          >
            <Newspaper className="h-4 w-4" strokeWidth={1.75} /> Blog posts ({posts.length})
          </button>
        </div>
        <span className="text-sm text-ink-soft">Signed in as {session.user.email}</span>
        <button
          type="button"
          onClick={signOut}
          className="ms-auto inline-flex items-center gap-1.5 rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm font-medium text-ink hover:bg-sand"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.75} /> Sign out
        </button>
      </div>

      {notice && (
        <p className="mt-4 rounded-lg border border-pine/30 bg-pine/10 px-4 py-3 text-sm text-pine" role="status">
          {notice}
        </p>
      )}

      {tab === "stations" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <button
              type="button"
              onClick={() => startEditStation({ ...EMPTY_STATION, id: crypto.randomUUID() })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-paper hover:bg-maroon-deep"
            >
              <Plus className="h-4 w-4" strokeWidth={2} /> New station
            </button>
            <ul className="mt-4 divide-y divide-sand-deep border-y border-sand-deep">
              {stations.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{s.name.en}</p>
                    <p className="text-xs text-ink-soft">
                      {s.district} · {s.maxKw ?? "—"} kW · {s.status}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEditStation(s)}
                      className="rounded-lg border border-sand-deep bg-paper px-3 py-1.5 text-sm font-medium text-ink hover:bg-sand"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteStation(s.slug)}
                      className="inline-flex items-center gap-1 rounded-lg border border-ember/40 bg-ember/10 px-3 py-1.5 text-sm font-medium text-ember hover:bg-ember/20"
                      aria-label={`Delete ${s.name.en}`}
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {editing && (
            <form onSubmit={saveStation} className="h-fit space-y-4 rounded-xl border border-sand-deep bg-paper p-5">
              <h2 className="font-display text-lg font-semibold text-ink">
                {editing.id ? "Edit station" : "New station"}
              </h2>
              <Field label="Slug (URL, lowercase, hyphens)">
                <input
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  required
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <Field label="Name (English)">
                <input
                  value={editing.name.en}
                  onChange={(e) => setEditing({ ...editing, name: { ...editing.name, en: e.target.value } })}
                  required
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <Field label="Name (Arabic)">
                <input
                  value={editing.name.ar}
                  onChange={(e) => setEditing({ ...editing, name: { ...editing.name, ar: e.target.value } })}
                  dir="rtl"
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="District">
                  <input
                    value={editing.district}
                    onChange={(e) => setEditing({ ...editing, district: e.target.value })}
                    required
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
                <Field label="Operator">
                  <input
                    value={editing.operator}
                    onChange={(e) => setEditing({ ...editing, operator: e.target.value })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
              </div>
              <Field label="Address">
                <input
                  value={editing.address}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Latitude">
                  <input
                    type="number"
                    step="0.0001"
                    value={editing.lat}
                    onChange={(e) => setEditing({ ...editing, lat: Number(e.target.value) })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
                <Field label="Longitude">
                  <input
                    type="number"
                    step="0.0001"
                    value={editing.lng}
                    onChange={(e) => setEditing({ ...editing, lng: Number(e.target.value) })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Max kW (nameplate)">
                  <input
                    type="number"
                    value={editing.maxKw ?? ""}
                    onChange={(e) => setEditing({ ...editing, maxKw: e.target.value === "" ? null : Number(e.target.value) })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
                <Field label="Reported kW (drivers)">
                  <input
                    type="number"
                    value={editing.reportedKw ?? ""}
                    onChange={(e) => setEditing({ ...editing, reportedKw: e.target.value === "" ? null : Number(e.target.value) })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Pricing">
                  <select
                    value={editing.pricing}
                    onChange={(e) => setEditing({ ...editing, pricing: e.target.value as Station["pricing"] })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  >
                    <option value="free-reported">Free (reported)</option>
                    <option value="check-tarsheed-app">Check Tarsheed app</option>
                    <option value="variable">Variable</option>
                  </select>
                </Field>
                <Field label="Status">
                  <select
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value as Station["status"] })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  >
                    <option value="verified">Verified</option>
                    <option value="unverified">Unverified</option>
                    <option value="reported-broken">Reported broken</option>
                  </select>
                </Field>
              </div>
              <Field label="Connectors (JSON)">
                <textarea
                  value={connectorsJson}
                  onChange={(e) => setConnectorsJson(e.target.value)}
                  rows={4}
                  spellCheck={false}
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 font-mono text-xs focus:border-maroon focus:outline-none"
                />
                <p className="mt-1 text-xs text-ink-soft">
                  Example: [{`{"type": "CCS2", "count": 2, "kw": 50}`}] — count null when unverified.
                </p>
              </Field>
              <Field label="Notes">
                <textarea
                  value={editing.notes}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                  rows={3}
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <label className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={editing.coordsApproximate}
                  onChange={(e) => setEditing({ ...editing, coordsApproximate: e.target.checked })}
                  className="accent-maroon"
                />
                Pin is approximate
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-paper hover:bg-maroon-deep disabled:opacity-50"
                >
                  <Save className="h-4 w-4" strokeWidth={1.75} />
                  {saving ? "Saving…" : "Save station"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-sand-deep bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-sand"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {tab === "posts" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div>
            <p className="flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-ink">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.75} />
              Posts saved here go to the Supabase <code>posts</code> table. The
              public blog currently reads the Markdown files in{" "}
              <code>content/blog/</code> — see SUPABASE_SETUP.md for the one-function
              cutover to read from Supabase instead.
            </p>
            <button
              type="button"
              onClick={() => setEditingPost({ ...EMPTY_POST })}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-paper hover:bg-maroon-deep"
            >
              <Plus className="h-4 w-4" strokeWidth={2} /> New post
            </button>
            <ul className="mt-4 divide-y divide-sand-deep border-y border-sand-deep">
              {posts.length === 0 && (
                <li className="py-4 text-sm text-ink-soft">
                  No posts in Supabase yet. The three seeded articles live in the repo.
                </li>
              )}
              {posts.map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{p.title}</p>
                    <p className="text-xs text-ink-soft">{p.slug} · {p.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingPost({ ...p, tags: Array.isArray(p.tags) ? (p.tags as unknown as string[]).join(", ") : p.tags })}
                    className="shrink-0 rounded-lg border border-sand-deep bg-paper px-3 py-1.5 text-sm font-medium text-ink hover:bg-sand"
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {editingPost && (
            <form onSubmit={savePost} className="h-fit space-y-4 rounded-xl border border-sand-deep bg-paper p-5">
              <h2 className="font-display text-lg font-semibold text-ink">Edit post</h2>
              <Field label="Slug">
                <input
                  value={editingPost.slug}
                  onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                  required
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <Field label="Title">
                <input
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  required
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <Field label="Excerpt">
                <textarea
                  value={editingPost.excerpt}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  rows={2}
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                />
              </Field>
              <Field label="Body (Markdown)">
                <textarea
                  value={editingPost.body}
                  onChange={(e) => setEditingPost({ ...editingPost, body: e.target.value })}
                  rows={10}
                  className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 font-mono text-xs focus:border-maroon focus:outline-none"
                />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Date">
                  <input
                    type="date"
                    value={editingPost.date}
                    onChange={(e) => setEditingPost({ ...editingPost, date: e.target.value })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
                <Field label="Tags (comma separated)">
                  <input
                    value={editingPost.tags}
                    onChange={(e) => setEditingPost({ ...editingPost, tags: e.target.value })}
                    className="w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm focus:border-maroon focus:outline-none"
                  />
                </Field>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-paper hover:bg-maroon-deep disabled:opacity-50"
                >
                  <Save className="h-4 w-4" strokeWidth={1.75} />
                  {saving ? "Saving…" : "Save post"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="rounded-lg border border-sand-deep bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-sand"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

export function AdminPreviewNotice() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 p-5 text-sm leading-relaxed text-ink">
      <Database className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.75} />
      <div>
        <p className="font-semibold">Supabase is not connected yet</p>
        <p className="mt-1 text-ink-soft">
          The site is running on its seed data (14 verified stations,
          3 blog articles) and works fully without a database. To enable the
          admin panel — sign-in, station and post editing, driver reports —
          follow <code className="rounded bg-paper px-1 py-0.5">SUPABASE_SETUP.md</code>:
          create the free Supabase project, run the SQL, create one Auth user,
          and add the two <code>NEXT_PUBLIC_SUPABASE_*</code> variables.
        </p>
      </div>
    </div>
  );
}
