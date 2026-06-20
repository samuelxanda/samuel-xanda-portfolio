// Admin.tsx — visitor analytics dashboard (password-gated)
// Real protection happens in netlify/functions/stats.ts (checks ADMIN_DASHBOARD_KEY).
// The password gate here is a UX layer, not a security boundary on its own —
// fine for personal traffic stats, not for anything more sensitive.

import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';

interface StatsResponse {
  totals: { sessions: number; unique_visitors: number };
  topReferrers: { referrer_domain: string; sessions: number }[];
  dailyVisitors: { day: string; unique_visitors: number }[];
  topPages: { path: string; views: number }[];
  deviceBreakdown: { device_type: string; count: number }[];
  newVsReturning: { new_visitors: number; returning_visitors: number };
  tierInterest: { tier_id: string; clicks: number }[];
  contactChannels: { platform: string; clicks: number }[];
  formConversion: { submissions: number; sessions: number };
  countries: { country: string; sessions: number }[];
}

const STORAGE_KEY = 'admin_key';

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className="w-32 shrink-0 truncate text-sm text-dark-muted">{label || '—'}</span>
      <div className="h-2 flex-1 rounded-full bg-dark-card">
        <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-10 shrink-0 text-right text-sm text-dark-text">{value}</span>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-dark-card bg-dark-card p-4">
      <p className="text-sm text-dark-muted">{label}</p>
      <p className="mt-1 font-heading text-2xl text-dark-text">{value}</p>
    </div>
  );
}

export default function Admin() {
  const [key, setKey] = useState('');
  const [authed, setAuthed] = useState(false);
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchStats(adminKey: string, range: number) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/stats?days=${range}`, {
        headers: { 'x-admin-key': adminKey },
      });
      if (res.status === 401) {
        sessionStorage.removeItem(STORAGE_KEY);
        setAuthed(false);
        setError('Invalid key.');
        return;
      }
      if (!res.ok) throw new Error('request failed');
      const data: StatsResponse = await res.json();
      setStats(data);
      setAuthed(true);
      sessionStorage.setItem(STORAGE_KEY, adminKey);
    } catch {
      setError('Failed to load stats.');
    } finally {
      setLoading(false);
    }
  }

  // try a stored key on first load
  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) fetchStats(stored, days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // refetch when the date range changes (only once authed)
  useEffect(() => {
    if (!authed) return;
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) fetchStats(stored, days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days]);

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-bg px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchStats(key, days);
          }}
          className="w-full max-w-sm space-y-3 rounded-lg border border-dark-card bg-dark-card p-6"
        >
          <h1 className="font-heading text-lg text-dark-text">Admin</h1>
          <Input
            type="password"
            placeholder="Admin key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            autoFocus
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Checking…' : 'Enter'}
          </Button>
        </form>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-bg">
        <p className="text-dark-muted">Loading…</p>
      </div>
    );
  }

  const maxDaily = Math.max(...stats.dailyVisitors.map((d) => d.unique_visitors), 1);
  const conversionRate =
    stats.formConversion.sessions > 0
      ? `${((stats.formConversion.submissions / stats.formConversion.sessions) * 100).toFixed(1)}%`
      : '—';

  return (
    <div className="min-h-screen bg-dark-bg px-4 py-8 text-dark-text sm:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="font-heading text-2xl">Analytics</h1>
          <div className="flex gap-2">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`rounded px-3 py-1 text-sm transition-colors ${
                  days === d ? 'bg-primary text-white' : 'bg-dark-card text-dark-muted'
                }`}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Sessions" value={stats.totals.sessions} />
          <StatCard label="Unique visitors" value={stats.totals.unique_visitors} />
          <StatCard label="Inquiries" value={stats.formConversion.submissions} />
          <StatCard label="Conversion" value={conversionRate} />
        </div>

        <section>
          <h2 className="mb-3 font-heading text-lg">Daily unique visitors</h2>
          <div className="flex h-32 items-end gap-1 rounded-lg border border-dark-card bg-dark-card p-3">
            {stats.dailyVisitors.map((d) => (
              <div
                key={d.day}
                title={`${d.day.slice(0, 10)}: ${d.unique_visitors}`}
                className="flex-1 rounded-t bg-primary"
                style={{ height: `${(d.unique_visitors / maxDaily) * 100}%` }}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Top referrers</h2>
          {stats.topReferrers.length === 0 && <p className="text-sm text-dark-muted">No data yet.</p>}
          {stats.topReferrers.map((r) => (
            <Bar
              key={r.referrer_domain}
              label={r.referrer_domain}
              value={r.sessions}
              max={stats.topReferrers[0]?.sessions ?? 1}
            />
          ))}
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Service tier interest</h2>
          {stats.tierInterest.length === 0 && <p className="text-sm text-dark-muted">No clicks yet.</p>}
          {stats.tierInterest.map((t) => (
            <Bar key={t.tier_id} label={t.tier_id} value={t.clicks} max={stats.tierInterest[0]?.clicks ?? 1} />
          ))}
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Contact channel preference</h2>
          {stats.contactChannels.length === 0 && <p className="text-sm text-dark-muted">No clicks yet.</p>}
          {stats.contactChannels.map((c) => (
            <Bar key={c.platform} label={c.platform} value={c.clicks} max={stats.contactChannels[0]?.clicks ?? 1} />
          ))}
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Device breakdown</h2>
          {stats.deviceBreakdown.map((d) => (
            <Bar key={d.device_type} label={d.device_type} value={d.count} max={stats.deviceBreakdown[0]?.count ?? 1} />
          ))}
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Top countries</h2>
          {stats.countries.length === 0 && <p className="text-sm text-dark-muted">No data yet.</p>}
          {stats.countries.map((c) => (
            <Bar key={c.country} label={c.country} value={c.sessions} max={stats.countries[0]?.sessions ?? 1} />
          ))}
        </section>

        <section>
          <h2 className="mb-3 font-heading text-lg">Top pages</h2>
          {stats.topPages.map((p) => (
            <Bar key={p.path} label={p.path} value={p.views} max={stats.topPages[0]?.views ?? 1} />
          ))}
        </section>

        <p className="text-xs text-dark-muted">
          New visitors: {stats.newVsReturning.new_visitors} · Returning: {stats.newVsReturning.returning_visitors}
        </p>
      </div>
    </div>
  );
}
