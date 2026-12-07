import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CASE_STUDIES_DATA } from '@/data/siteData';

export default function WorkPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [industryFilter, setIndustryFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');

  if (slug) {
    const study = CASE_STUDIES_DATA.find((c) => c.slug === slug);
    if (!study) {
      return (
        <main className="py-24 mx-auto max-w-4xl px-4 text-center space-y-4">
          <h1 className="text-section text-[var(--text-0)]">Case study not found</h1>
          <Link to="/work">
            <Button variant="primary">Back to all work</Button>
          </Link>
        </main>
      );
    }

    return (
      <main className="py-20 bg-[var(--bg-0)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-2)] hover:text-[var(--text-0)]"
          >
            <ArrowLeft size={16} /> Back to Work
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="accent">{study.industry}</Badge>
              <Badge variant="neutral">{study.service}</Badge>
            </div>
            <h1 className="text-hero text-[var(--text-0)]">{study.title}</h1>
            <p className="text-subhead text-[var(--text-1)]">{study.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {study.liveUrl && (
                <a href={study.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="md">
                    <ExternalLink size={16} /> Live site
                  </Button>
                </a>
              )}
            </div>
          </header>

          {/* Result Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6"
              >
                <div className="text-3xl font-display font-bold text-[#4d6bff]">
                  {m.value}
                </div>
                <div className="text-xs font-mono-label text-[var(--text-2)] mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Case Study Template Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Context', body: study.context },
              { title: 'Challenge', body: study.challenge },
              { title: 'Approach', body: study.approach },
              { title: 'Solution', body: study.solution },
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 space-y-2"
              >
                <h2 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
                  {block.title}
                </h2>
                <p className="text-sm text-[var(--text-1)] leading-relaxed">
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Used */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 space-y-3">
            <h2 className="text-xs font-mono-label uppercase tracking-wider text-[var(--text-2)]">
              Technology Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {study.techUsed.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  const industries = ['All', ...new Set(CASE_STUDIES_DATA.map((c) => c.industry))];
  const services = ['All', ...new Set(CASE_STUDIES_DATA.map((c) => c.service))];

  const filtered = CASE_STUDIES_DATA.filter((item) => {
    const matchInd = industryFilter === 'All' || item.industry === industryFilter;
    const matchSvc = serviceFilter === 'All' || item.service === serviceFilter;
    return matchInd && matchSvc;
  });

  return (
    <main className="py-20 bg-[var(--bg-0)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-12">
          <Badge variant="accent">Work &amp; Case Studies</Badge>
          <h1 className="text-hero text-[var(--text-0)]">
            Proof over promises.
          </h1>
          <p className="text-subhead text-[var(--text-1)]">
            Filter our work by industry or engineering discipline.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-6 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono-label text-[var(--text-2)] mr-1">
              Industry:
            </span>
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setIndustryFilter(ind)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  industryFilter === ind
                    ? 'bg-[#001EFF] text-white'
                    : 'bg-[var(--bg-1)] text-[var(--text-1)] border border-[var(--border-subtle)]'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono-label text-[var(--text-2)] mr-1">
              Service:
            </span>
            {services.map((svc) => (
              <button
                key={svc}
                type="button"
                onClick={() => setServiceFilter(svc)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  serviceFilter === svc
                    ? 'bg-[#001EFF] text-white'
                    : 'bg-[var(--bg-1)] text-[var(--text-1)] border border-[var(--border-subtle)]'
                }`}
              >
                {svc}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((study) => (
            <Link
              key={study.id}
              to={`/work/${study.slug}`}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 transition-all hover:-translate-y-1 hover:border-[#001EFF]/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="accent">{study.industry}</Badge>
                  <span className="text-xs font-mono-label text-[var(--text-2)]">
                    {study.service}
                  </span>
                </div>
                <h2 className="text-xl font-display font-bold text-[var(--text-0)] mb-2 group-hover:text-[#4d6bff] transition-colors">
                  {study.title}
                </h2>
                <p className="text-sm text-[var(--text-1)] mb-6">{study.summary}</p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {study.techUsed.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono-label px-2 py-0.5 rounded bg-[var(--bg-2)] text-[var(--text-1)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#4d6bff]">
                  Read case study <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
