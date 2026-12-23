import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Eye,
  Globe,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Reply,
  Search,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { api } from '@/lib/api';

const INSIGHTS_TOKEN_KEY = 'bitnology_insights_token';

type VisitorInsightsResponse = Awaited<ReturnType<typeof api.getVisitorInsights>>;
type VisitorItem = VisitorInsightsResponse['visitors'][number];

function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const normalized = iso.endsWith('Z') ? iso : `${iso}Z`;
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

function formatLocation(v: VisitorItem): string {
  const parts = [v.city, v.region, v.country].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : 'Unknown';
}

function buildGmailReplyUrl(msg: VisitorInsightsResponse['messages'][number]): string {
  const subject = `Re: Your inquiry with Bitnology Solutions — ${msg.service || 'Project Inquiry'}`;
  const body = [
    `Hi ${msg.name || 'there'},`,
    '',
    `Welcome to Bitnology Solutions! Thank you for reaching out to us regarding "${msg.service || 'your project'}".`,
    '',
    'We have received your message and would love to understand your goals in more detail. How can we help you get started? Please reply to this email or let us know a convenient time for a quick call.',
    '',
    'Best regards,',
    'Bitnology Solutions Team',
  ].join('\n');

  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: msg.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function VisitorInsightsPage() {
  const [token, setToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(INSIGHTS_TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authenticating, setAuthenticating] = useState(false);

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [clearingVisitors, setClearingVisitors] = useState(false);
  const [clearingMessages, setClearingMessages] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [data, setData] = useState<VisitorInsightsResponse | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleLock = useCallback(() => {
    try {
      sessionStorage.removeItem(INSIGHTS_TOKEN_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setData(null);
    setPassword('');
  }, []);

  const fetchInsights = useCallback(
    async (activeToken: string, queryText: string) => {
      if (!activeToken) return;
      setLoading(true);
      setLoadError('');
      try {
        const res = await api.getVisitorInsights(activeToken, queryText);
        setData(res);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to load visitor insights';
        if (msg.includes('401') || msg.toLowerCase().includes('invalid') || msg.toLowerCase().includes('expired')) {
          handleLock();
          setAuthError('Session expired. Please enter the password again.');
        } else {
          setLoadError(msg);
        }
      } finally {
        setLoading(false);
      }
    },
    [handleLock]
  );

  const handleClearVisitors = async () => {
    if (!token) return;
    if (!window.confirm('Clear all visitor logs and session history? This cannot be undone.')) {
      return;
    }
    setClearingVisitors(true);
    setLoadError('');
    try {
      await api.clearVisitorLogs(token);
      setExpandedId(null);
      await fetchInsights(token, search);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to clear visitor logs');
    } finally {
      setClearingVisitors(false);
    }
  };

  const handleClearMessages = async () => {
    if (!token) return;
    if (!window.confirm('Clear all contact messages? This cannot be undone.')) {
      return;
    }
    setClearingMessages(true);
    setLoadError('');
    try {
      await api.clearContactMessages(token);
      await fetchInsights(token, search);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to clear contact messages');
    } finally {
      setClearingMessages(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchInsights(token, '');
    }
  }, [token, fetchInsights]);

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!password.trim()) {
      setAuthError('Please enter the password.');
      return;
    }
    setAuthenticating(true);
    try {
      const res = await api.visitorInsightsAuth(password);
      try {
        sessionStorage.setItem(INSIGHTS_TOKEN_KEY, res.access_token);
      } catch {
        // ignore
      }
      setToken(res.access_token);
      setPassword('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Incorrect password';
      if (msg.includes('Incorrect password')) {
        setAuthError('Incorrect password. Please check VISITOR_INSIGHTS_PASSWORD in backend .env.');
      } else {
        setAuthError(msg);
      }
    } finally {
      setAuthenticating(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--bg-0)] text-[var(--text-0)]">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-0)] bg-[var(--bg-1)] p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Protected Visitor Insights</h1>
              <p className="text-xs text-[var(--text-2)]">Enter the environment password to continue</p>
            </div>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-1)] mb-1.5">
                Access Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password from .env"
                autoFocus
                className="w-full rounded-xl border border-[var(--border-0)] bg-[var(--bg-0)] px-3.5 py-2.5 text-sm text-[var(--text-0)] outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {authError && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authenticating}
              className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-medium text-sm py-2.5 transition-colors cursor-pointer"
            >
              {authenticating ? 'Verifying...' : 'Unlock Visitor Details'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const summary = data?.summary;
  const visitors = data?.visitors || [];
  const messages = data?.messages || [];

  return (
    <div className="min-h-screen bg-[var(--bg-0)] text-[var(--text-0)] px-4 sm:px-8 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[var(--border-0)] pb-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2.5">
              <Eye className="w-6 h-6 text-emerald-400" />
              Visitor Insights
            </h1>
            <p className="text-xs text-[var(--text-2)] mt-1">
              Real-time visitor counts, active attention time, IP addresses, locations, and names linked from contact inquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleClearVisitors}
              disabled={clearingVisitors || loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 disabled:opacity-50 text-red-400 px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {clearingVisitors ? 'Clearing...' : 'Clear Visitors'}
            </button>
            <button
              onClick={() => fetchInsights(token, search)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-0)] bg-[var(--bg-1)] hover:bg-[var(--bg-2)] px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Lock
            </button>
          </div>
        </header>

        {summary && (
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                Unique Visitors
              </div>
              <div className="text-2xl font-semibold mt-1">{summary.total_visitors}</div>
            </div>
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <Eye className="w-3.5 h-3.5 text-sky-400" />
                Total Visits
              </div>
              <div className="text-2xl font-semibold mt-1">{summary.total_visits}</div>
            </div>
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Total Attention
              </div>
              <div className="text-2xl font-semibold mt-1">
                {formatDuration(summary.total_attention_seconds)}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                Avg Attention
              </div>
              <div className="text-2xl font-semibold mt-1">
                {formatDuration(summary.avg_attention_seconds)}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                Named Visitors
              </div>
              <div className="text-2xl font-semibold mt-1">{summary.identified_visitors}</div>
            </div>
            <div className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] p-4">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-2)]">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                Countries
              </div>
              <div className="text-2xl font-semibold mt-1">{summary.unique_countries}</div>
            </div>
          </section>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchInsights(token, search);
          }}
          className="flex gap-2"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--text-2)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, IP, city, or country..."
              className="w-full rounded-xl border border-[var(--border-0)] bg-[var(--bg-1)] pl-9 pr-3.5 py-2 text-sm text-[var(--text-0)] outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[var(--bg-1)] border border-[var(--border-0)] hover:bg-[var(--bg-2)] px-4 py-2 text-sm font-medium cursor-pointer"
          >
            Search
          </button>
        </form>

        {loadError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {loadError}
          </div>
        )}

        <div className="rounded-2xl border border-[var(--border-0)] bg-[var(--bg-1)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--border-0)] text-xs text-[var(--text-2)] bg-[var(--bg-0)]/40">
                  <th className="py-3 px-4 font-medium">Visitor / Name</th>
                  <th className="py-3 px-4 font-medium">IP Address</th>
                  <th className="py-3 px-4 font-medium">Location</th>
                  <th className="py-3 px-4 font-medium">Visits</th>
                  <th className="py-3 px-4 font-medium">Attention Time</th>
                  <th className="py-3 px-4 font-medium">Pages Visited</th>
                  <th className="py-3 px-4 font-medium">Last Seen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-0)]">
                {visitors.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-sm text-[var(--text-2)]">
                      {loading ? 'Loading visitor records...' : 'No visitors recorded yet.'}
                    </td>
                  </tr>
                ) : (
                  visitors.map((v) => {
                    const isExpanded = expandedId === v.id;
                    return (
                      <>
                        <tr
                          key={v.id}
                          onClick={() => setExpandedId(isExpanded ? null : v.id)}
                          className="hover:bg-[var(--bg-0)]/40 transition-colors cursor-pointer"
                        >
                          <td className="py-3 px-4 align-top">
                            <div className="flex items-start gap-2">
                              <span className="mt-0.5 text-[var(--text-2)]">
                                {isExpanded ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </span>
                              <div>
                                <div className="font-medium text-[var(--text-0)]">
                                  {v.name ? v.name : <span className="text-[var(--text-2)]">Anonymous Visitor</span>}
                                </div>
                                {v.email && (
                                  <div className="text-xs text-emerald-400">{v.email}</div>
                                )}
                                <div className="text-xs text-[var(--text-2)] mt-0.5">
                                  {v.device_label || 'Unknown Device'}
                                  {v.isp ? ` · ${v.isp}` : ''}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 align-top font-mono text-xs text-[var(--text-1)]">
                            {v.ip_address || '—'}
                          </td>
                          <td className="py-3 px-4 align-top">
                            <div className="flex items-center gap-1.5 text-xs text-[var(--text-1)]">
                              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>{formatLocation(v)}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 align-top">
                            <span className="inline-flex items-center rounded-full bg-sky-500/15 text-sky-400 px-2.5 py-0.5 text-xs font-medium">
                              {v.visit_count} {v.visit_count === 1 ? 'visit' : 'visits'}
                            </span>
                          </td>
                          <td className="py-3 px-4 align-top font-medium text-amber-400">
                            {formatDuration(v.total_attention_seconds)}
                          </td>
                          <td className="py-3 px-4 align-top">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {v.pages_visited.map((p) => (
                                <span
                                  key={p}
                                  className="rounded-md border border-[var(--border-0)] bg-[var(--bg-0)] px-1.5 py-0.5 text-[11px] font-mono text-[var(--text-1)]"
                                >
                                  {p}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-4 align-top text-xs text-[var(--text-2)] whitespace-nowrap">
                            {formatDateTime(v.last_seen)}
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr key={`${v.id}-sessions`} className="bg-[var(--bg-0)]/50">
                            <td colSpan={7} className="px-10 py-4">
                              <div className="text-xs font-medium text-[var(--text-1)] mb-2">
                                Recent Visits (First seen: {formatDateTime(v.first_seen)})
                              </div>
                              {v.recent_sessions.length === 0 ? (
                                <div className="text-xs text-[var(--text-2)]">No session details recorded.</div>
                              ) : (
                                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                  {v.recent_sessions.map((s) => (
                                    <div
                                      key={s.session_key}
                                      className="rounded-lg border border-[var(--border-0)] bg-[var(--bg-1)] p-3 text-xs space-y-1"
                                    >
                                      <div className="flex items-center justify-between">
                                        <span className="font-mono text-[var(--text-0)]">
                                          {s.entry_path} → {s.last_path}
                                        </span>
                                        <span className="text-amber-400 font-medium">
                                          {formatDuration(s.attention_seconds)}
                                        </span>
                                      </div>
                                      <div className="text-[var(--text-2)]">
                                        Started: {formatDateTime(s.started_at)}
                                      </div>
                                      {s.referrer && (
                                        <div className="text-[var(--text-2)] truncate">
                                          Referrer: {s.referrer}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <section className="space-y-4 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                Contact Messages
                <span className="ml-1 rounded-full bg-emerald-500/15 text-emerald-400 px-2.5 py-0.5 text-xs font-medium">
                  {messages.length}
                </span>
              </h2>
              <p className="text-xs text-[var(--text-2)] mt-0.5">
                Messages submitted through the website contact form. Click Reply to open Gmail with a pre-filled draft.
              </p>
            </div>
            <button
              onClick={handleClearMessages}
              disabled={clearingMessages || loading || messages.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 disabled:opacity-50 text-red-400 px-3 py-2 text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {clearingMessages ? 'Clearing...' : 'Clear Messages'}
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-0)] bg-[var(--bg-1)] p-8 text-center text-sm text-[var(--text-2)]">
              {loading ? 'Loading messages...' : 'No contact messages yet.'}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[var(--border-0)] bg-[var(--bg-1)] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold text-[var(--text-0)]">{m.name}</div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-2)] mt-1">
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <Mail className="w-3.5 h-3.5" />
                            {m.email}
                          </span>
                          {m.phone && (
                            <span className="inline-flex items-center gap-1">
                              <Phone className="w-3.5 h-3.5" />
                              {m.phone}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-[var(--border-0)] bg-[var(--bg-0)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-1)]">
                        {m.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="rounded-md bg-sky-500/15 text-sky-400 px-2 py-0.5 font-medium">
                        {m.service}
                      </span>
                      {m.budget_range && m.budget_range !== 'Not specified' && (
                        <span className="rounded-md border border-[var(--border-0)] bg-[var(--bg-0)] px-2 py-0.5 text-[var(--text-1)]">
                          Budget: {m.budget_range}
                        </span>
                      )}
                    </div>

                    <p className="rounded-xl border border-[var(--border-0)] bg-[var(--bg-0)]/60 p-3 text-sm text-[var(--text-1)] whitespace-pre-wrap leading-relaxed">
                      {m.message}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-0)]">
                    <span className="text-xs text-[var(--text-2)]">
                      {formatDateTime(m.created_at)}
                    </span>
                    <a
                      href={buildGmailReplyUrl(m)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-xs px-3.5 py-2 transition-colors"
                    >
                      <Reply className="w-3.5 h-3.5" />
                      Reply in Gmail
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
