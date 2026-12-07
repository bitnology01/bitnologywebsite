import { Badge } from '@/components/ui/Badge';
import { TEAM_DATA } from '@/data/siteData';

const MILESTONES = [
  {
    year: '[YEAR_FOUNDED]',
    title: 'Bitnology Solutions Founded',
    desc: 'Started with a simple premise: assemble small, well-crafted digital bits into dependable software.',
  },
  {
    year: '2024',
    title: 'Expanded Full-Stack React & Python Practice',
    desc: 'Delivered enterprise analytics dashboards, cloud APIs, and custom ERP workflows.',
  },
  {
    year: '2025',
    title: 'Walchand Institute of Technology, Solapur Website Contribution',
    desc: 'Contributed to the official institutional web presence at witsolapur.org.',
  },
  {
    year: 'Today',
    title: 'Scaling Digital Products',
    desc: 'Scaling custom SaaS, AI automation, and cloud-native platforms for ambitious startups and enterprises.',
  },
];

export default function AboutPage() {
  return (
    <main className="py-20 bg-[var(--bg-0)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Story & Mission */}
        <section className="max-w-3xl space-y-5">
          <Badge variant="accent">About Bitnology Solutions</Badge>
          <h1 className="text-hero text-[var(--text-0)]">
            From bits to impact.
          </h1>
          <p className="text-subhead text-[var(--text-1)]">
            Bitnology combines <em>bit</em> and <em>technology</em>. We believe
            great software is never accidental—it is the result of small,
            carefully engineered components assembling into systems people trust
            every day.
          </p>
        </section>

        {/* Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Plain-Spoken Clarity',
              desc: 'No buzzword soup. We communicate in clear milestones, honest trade-offs, and working software.',
            },
            {
              title: 'Craft in Every Layer',
              desc: 'From keyboard accessibility in React to clean SQLAlchemy schemas in Python, quality is built in.',
            },
            {
              title: 'Long-Term Ownership',
              desc: 'We build maintainable systems that your team can understand, extend, and rely on.',
            },
          ].map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7"
            >
              <h2 className="text-lg font-display font-bold text-[var(--text-0)] mb-2">
                {val.title}
              </h2>
              <p className="text-sm text-[var(--text-1)]">{val.desc}</p>
            </div>
          ))}
        </section>

        {/* Team Grid with hover bios */}
        <section className="space-y-8">
          <div className="space-y-2">
            <Badge variant="neutral">Team</Badge>
            <h2 className="text-section text-[var(--text-0)]">
              The people behind the bits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_DATA.map((member) => (
              <div
                key={member.id}
                className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-7 overflow-hidden"
              >
                <div className="h-14 w-14 rounded-2xl bg-[var(--accent-soft)] text-[#4d6bff] flex items-center justify-center font-display font-bold text-xl mb-5">
                  {member.name.slice(1, 3)}
                </div>
                <h3 className="text-lg font-display font-bold text-[var(--text-0)]">
                  {member.name}
                </h3>
                <div className="text-xs font-mono-label text-[#4d6bff] mb-3">
                  {member.role}
                </div>
                <p className="text-sm text-[var(--text-1)] leading-relaxed transition-opacity group-hover:text-[var(--text-0)]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Milestone Timeline */}
        <section className="space-y-8">
          <div className="space-y-2">
            <Badge variant="neutral">Timeline</Badge>
            <h2 className="text-section text-[var(--text-0)]">Key milestones</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-1)] p-6"
              >
                <div className="font-mono-label text-sm font-bold text-[#4d6bff] mb-2">
                  {m.year}
                </div>
                <h3 className="text-base font-display font-bold text-[var(--text-0)] mb-2">
                  {m.title}
                </h3>
                <p className="text-sm text-[var(--text-1)]">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
