import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  BarChart3,
  Bell,
  Command,
  Download,
  FileText,
  FolderKanban,
  Inbox,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  Settings,
  Sun,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { useTheme } from '@/lib/theme';
import { api, clearTokens } from '@/lib/api';

type AdminTab =
  | 'overview'
  | 'leads'
  | 'projects'
  | 'content'
  | 'team'
  | 'analytics'
  | 'settings';

interface LeadRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget_range: string;
  message: string;
  status: string;
  notes: string;
}

interface ProjectRow {
  id: number;
  title: string;
  client: string;
  owner_name: string;
  due_date: string;
  status: string;
  progress: number;
}

interface CaseStudyRow {
  id: number;
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  summary: string;
  image_url: string;
  published: boolean;
}

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'leads', label: 'Leads & Inquiries', icon: Inbox },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'content', label: 'Case Studies & CMS', icon: FileText },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const CHART_COLORS = ['#001EFF', '#0EA5E9', '#10B981', '#F59E0B', '#64748B'];

export function AdminDashboard({
  user,
  onLogout,
}: {
  user: { id: number; email: string; name: string; role: string };
  onLogout: () => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const qc = useQueryClient();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [range, setRange] = useState<'7d' | '30d'>('30d');

  // Leads state
  const [leadSearch, setLeadSearch] = useState('');
  const [leadStatus, setLeadStatus] = useState('All');
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);

  // New project form
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjClient, setNewProjClient] = useState('');

  // CMS upload preview
  const [previewUrl, setPreviewUrl] = useState('');
  const [csTitle, setCsTitle] = useState('');
  const [csSlug, setCsSlug] = useState('');
  const [csSummary, setCsSummary] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const analyticsQ = useQuery({
    queryKey: ['admin-analytics', range],
    queryFn: () => api.getAnalytics(range),
  });

  const leadsQ = useQuery({
    queryKey: ['admin-leads', leadStatus, leadSearch],
    queryFn: () =>
      api.getLeads(
        `?status_filter=${encodeURIComponent(leadStatus)}&q=${encodeURIComponent(leadSearch)}`
      ),
  });

  const projectsQ = useQuery({
    queryKey: ['admin-projects'],
    queryFn: () => api.getProjects(),
  });

  const caseStudiesQ = useQuery({
    queryKey: ['admin-case-studies'],
    queryFn: () => api.getCaseStudies(),
  });

  const teamQ = useQuery({
    queryKey: ['admin-team'],
    queryFn: () => api.getTeam(),
  });

  const handleExportCsv = () => {
    const rows = (leadsQ.data?.items || []) as LeadRow[];
    const header = 'ID,Name,Email,Service,Budget,Status\n';
    const body = rows
      .map((r) => `${r.id},"${r.name}","${r.email}","${r.service}","${r.budget_range}","${r.status}"`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bitnology-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast('Exported leads to CSV', 'success');
  };

  const analytics = (analyticsQ.data || {}) as {
    kpis?: {
      new_leads: number;
      total_leads: number;
      active_projects: number;
      conversion_rate: number;
      site_visits: number;
    };
    leads_over_time?: { period: string; leads: number; visits: number }[];
    leads_by_service?: { name: string; value: number }[];
    device_split?: { device: string; percent: number }[];
  };

  const leads = (leadsQ.data?.items || []) as LeadRow[];
  const projects = (projectsQ.data || []) as ProjectRow[];
  const caseStudies = (caseStudiesQ.data || []) as CaseStudyRow[];
  const team = (teamQ.data || []) as { id: number; name: string; role: string; bio: string }[];

  return (
    <div className="min-h-screen flex bg-[var(--bg-0)] text-[var(--text-0)]">
      {/* Collapsible Sidebar (Desktop/Tablet) */}
      <aside
        className={`hidden md:flex flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-1)] transition-all duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-4 space-y-6">
          <div className="flex items-center justify-between">
            {!collapsed && <BrandLogo height={26} />}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="p-2 rounded-lg hover:bg-[var(--bg-2)] text-[var(--text-2)] cursor-pointer"
              aria-label="Toggle sidebar"
            >
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          </div>

          <nav className="space-y-1" aria-label="Admin navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#001EFF] text-white'
                      : 'text-[var(--text-1)] hover:bg-[var(--bg-2)]'
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => {
              clearTokens();
              onLogout();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-400 hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut size={17} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top Bar */}
        <header className="h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-1)] px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] px-3.5 py-2 text-xs font-mono-label text-[var(--text-2)] hover:text-[var(--text-0)] cursor-pointer w-60 justify-between"
          >
            <span className="inline-flex items-center gap-2">
              <Search size={14} /> Quick jump...
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-[var(--bg-2)] px-1.5 py-0.5 text-[10px]">
              <Command size={10} /> K
            </span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] text-[var(--text-1)] cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              onClick={() => toast(`${analytics.kpis?.new_leads ?? 0} new leads awaiting review`, 'info')}
              className="p-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] text-[var(--text-1)] cursor-pointer"
              aria-label="Notifications"
            >
              <Bell size={16} />
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[var(--border-subtle)]">
              <Badge variant="accent">{user.role}</Badge>
              <span className="text-xs font-medium">{user.name}</span>
            </div>
          </div>
        </header>

        {/* Screen Body */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {analyticsQ.isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-28" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'New Leads', value: analytics.kpis?.new_leads ?? 0, delta: '+14%' },
                    { label: 'Active Projects', value: analytics.kpis?.active_projects ?? 0, delta: '+2' },
                    { label: 'Conversion Rate', value: `${analytics.kpis?.conversion_rate ?? 0}%`, delta: '+3.2%' },
                    { label: 'Site Visits (30d)', value: analytics.kpis?.site_visits ?? 0, delta: '+18%' },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-5"
                    >
                      <div className="text-xs font-mono-label text-[var(--text-2)]">
                        {kpi.label}
                      </div>
                      <div className="mt-2 flex items-baseline justify-between">
                        <span className="text-3xl font-display font-bold">{kpi.value}</span>
                        <Badge variant="success">{kpi.delta}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6">
                  <h2 className="text-base font-display font-bold mb-4">Leads Over Time</h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={analytics.leads_over_time || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                        <XAxis dataKey="period" stroke="#94a3b8" fontSize={12} />
                        <YAxis stroke="#94a3b8" fontSize={12} />
                        <Tooltip />
                        <Line type="monotone" dataKey="leads" stroke="#001EFF" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6">
                  <h2 className="text-base font-display font-bold mb-4">Leads by Service</h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={analytics.leads_by_service || []}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={50}
                          outerRadius={80}
                        >
                          {(analytics.leads_by_service || []).map((_, idx) => (
                            <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LEADS */}
          {tab === 'leads' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    placeholder="Search name, email, service..."
                    className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-1)] px-3.5 py-2 text-sm"
                  />
                  {['All', 'New', 'Contacted', 'Qualified', 'Won', 'Lost'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setLeadStatus(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                        leadStatus === st
                          ? 'bg-[#001EFF] text-white'
                          : 'bg-[var(--bg-1)] border border-[var(--border-subtle)] text-[var(--text-1)]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <Button variant="outline" size="sm" onClick={handleExportCsv}>
                  <Download size={14} /> Export CSV
                </Button>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[var(--border-subtle)] text-xs font-mono-label text-[var(--text-2)]">
                    <tr>
                      <th className="p-4">Lead</th>
                      <th className="p-4">Service</th>
                      <th className="p-4">Budget</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((l) => (
                      <tr
                        key={l.id}
                        onClick={() => setSelectedLead(l)}
                        className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-2)]/40 cursor-pointer"
                      >
                        <td className="p-4">
                          <div className="font-semibold">{l.name}</div>
                          <div className="text-xs text-[var(--text-2)]">{l.email}</div>
                        </td>
                        <td className="p-4">{l.service}</td>
                        <td className="p-4 font-mono-label text-xs">{l.budget_range}</td>
                        <td className="p-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={l.status}
                            onChange={async (e) => {
                              await api.updateLead(l.id, { status: e.target.value });
                              qc.invalidateQueries({ queryKey: ['admin-leads'] });
                              toast('Lead status updated', 'success');
                            }}
                            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-0)] px-2.5 py-1 text-xs"
                          >
                            {['New', 'Contacted', 'Qualified', 'Won', 'Lost'].map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {tab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newProjTitle.trim() || !newProjClient.trim()) return;
                  await api.createProject({
                    title: newProjTitle,
                    client: newProjClient,
                    status: 'Active',
                    progress: 25,
                  });
                  setNewProjTitle('');
                  setNewProjClient('');
                  qc.invalidateQueries({ queryKey: ['admin-projects'] });
                  toast('Project added', 'success');
                }}
                className="flex flex-wrap gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-4"
              >
                <input
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  placeholder="Project title..."
                  className="flex-1 min-w-[200px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-3.5 py-2 text-sm"
                />
                <input
                  value={newProjClient}
                  onChange={(e) => setNewProjClient(e.target.value)}
                  placeholder="Client..."
                  className="flex-1 min-w-[160px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-3.5 py-2 text-sm"
                />
                <Button type="submit" variant="primary" size="sm">
                  <Plus size={15} /> Add Project
                </Button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-5 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-base">{p.title}</h3>
                        <p className="text-xs text-[var(--text-2)]">{p.client}</p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await api.deleteProject(p.id);
                          qc.invalidateQueries({ queryKey: ['admin-projects'] });
                          toast('Project deleted', 'info');
                        }}
                        className="text-red-400 hover:text-red-300 cursor-pointer"
                        aria-label="Delete project"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-mono-label mb-1">
                        <span>{p.status}</span>
                        <span>{p.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-2)] overflow-hidden">
                        <div
                          className="h-full bg-[#001EFF]"
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-2)]">
                      <span>{p.owner_name}</span>
                      <span className="font-mono-label">Due {p.due_date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CASE STUDIES & CMS */}
          {tab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await api.createCaseStudy({
                    slug: csSlug || csTitle.toLowerCase().replace(/\s+/g, '-'),
                    title: csTitle,
                    client: '[CLIENT_NAME]',
                    industry: 'Software',
                    service: 'Web and Mobile Development',
                    summary: csSummary,
                    image_url: previewUrl,
                    published: true,
                  });
                  setCsTitle('');
                  setCsSlug('');
                  setCsSummary('');
                  setPreviewUrl('');
                  qc.invalidateQueries({ queryKey: ['admin-case-studies'] });
                  toast('Case study published', 'success');
                }}
                className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 space-y-4"
              >
                <h2 className="text-base font-display font-bold">New Case Study</h2>
                <input
                  required
                  value={csTitle}
                  onChange={(e) => setCsTitle(e.target.value)}
                  placeholder="Case study title"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-3.5 py-2 text-sm"
                />
                <input
                  value={csSlug}
                  onChange={(e) => setCsSlug(e.target.value)}
                  placeholder="url-slug"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-3.5 py-2 text-sm font-mono-label"
                />
                <textarea
                  required
                  rows={3}
                  value={csSummary}
                  onChange={(e) => setCsSummary(e.target.value)}
                  placeholder="Executive summary..."
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-0)] px-3.5 py-2 text-sm"
                />
                <div>
                  <label className="block text-xs font-mono-label text-[var(--text-2)] mb-1.5">
                    Cover Image Upload
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const res = await api.uploadFile(file);
                      setPreviewUrl(res.url);
                      toast('Image uploaded', 'success');
                    }}
                    className="text-xs"
                  />
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Upload preview"
                      className="mt-3 h-28 w-full object-cover rounded-xl border border-[var(--border-subtle)]"
                    />
                  )}
                </div>
                <Button type="submit" variant="primary" size="sm">
                  Publish Case Study
                </Button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                {caseStudies.map((cs) => (
                  <div
                    key={cs.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-semibold">{cs.title}</div>
                      <div className="text-xs text-[var(--text-2)]">{cs.client}</div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await api.updateCaseStudy(cs.id, { published: !cs.published });
                        qc.invalidateQueries({ queryKey: ['admin-case-studies'] });
                      }}
                      className="cursor-pointer"
                    >
                      <Badge variant={cs.published ? 'success' : 'neutral'}>
                        {cs.published ? 'Published' : 'Draft'}
                      </Badge>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TEAM */}
          {tab === 'team' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {team.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 space-y-2"
                >
                  <div className="font-display font-bold">{m.name}</div>
                  <Badge variant="accent">{m.role}</Badge>
                  <p className="text-sm text-[var(--text-1)] pt-2">{m.bio}</p>
                </div>
              ))}
            </div>
          )}

          {/* ANALYTICS */}
          {tab === 'analytics' && (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                {(['7d', '30d'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-label cursor-pointer ${
                      range === r
                        ? 'bg-[#001EFF] text-white'
                        : 'bg-[var(--bg-1)] border border-[var(--border-subtle)]'
                    }`}
                  >
                    Last {r}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(analytics.device_split || []).map((d) => (
                  <div
                    key={d.device}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6"
                  >
                    <div className="text-xs font-mono-label text-[var(--text-2)]">{d.device}</div>
                    <div className="text-3xl font-display font-bold mt-1">{d.percent}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {tab === 'settings' && (
            <div className="max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6 space-y-4">
              <h2 className="text-lg font-display font-bold">Workspace &amp; Brand Settings</h2>
              <div className="text-sm text-[var(--text-1)] space-y-2">
                <div>Signed in as: <span className="font-mono-label">{user.email}</span></div>
                <div>Role: <Badge variant="accent">{user.role}</Badge></div>
                <div>Primary Accent: <span className="font-mono-label">#001EFF</span></div>
                <div>API Endpoint: <span className="font-mono-label">/api/v1</span></div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Sheet Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-1)] flex justify-around py-2">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-0.5 text-[10px] ${
                tab === item.id ? 'text-[#4d6bff]' : 'text-[var(--text-2)]'
              }`}
            >
              <Icon size={18} />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex justify-end"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="w-full max-w-md bg-[var(--bg-1)] h-full p-6 border-l border-[var(--border-subtle)] space-y-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-bold">{selectedLead.name}</h3>
              <button type="button" onClick={() => setSelectedLead(null)} className="cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <div className="text-xs font-mono-label text-[var(--text-2)]">
              {selectedLead.email} • {selectedLead.phone || 'No phone'}
            </div>
            <Badge variant="accent">{selectedLead.service}</Badge>
            <p className="text-sm text-[var(--text-1)] leading-relaxed">
              {selectedLead.message}
            </p>
          </div>
        </div>
      )}

      {/* Command Palette (Cmd/Ctrl+K) */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-start justify-center pt-24 px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-1)] p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Jump to screen..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-0)] px-4 py-2.5 text-sm"
            />
            <div className="space-y-1">
              {NAV_ITEMS.filter((i) =>
                i.label.toLowerCase().includes(cmdQuery.toLowerCase())
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setCmdOpen(false);
                    setCmdQuery('');
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[var(--bg-2)] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
