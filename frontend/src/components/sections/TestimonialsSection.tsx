import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  outcome: string;
  tone: 'green' | 'blue';
}

const testimonials: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Bitnology Solutions automated our daily billing and order tracking in under two weeks. Tasks that used to take our staff 3 hours every evening now happen automatically.',
    author: 'Rajesh Kulkarni',
    role: 'Operations Head, Kulkarni Traders',
    outcome: 'Saved 15+ hrs/week',
    tone: 'green',
  },
  {
    id: 't2',
    quote:
      'They took time to understand how our clinic actually works instead of forcing complicated software on us. Our appointment scheduling and patient records run smoothly now.',
    author: 'Dr. Sneha Deshmukh',
    role: 'Director, CarePlus Clinic',
    outcome: 'Zero Manual Errors',
    tone: 'blue',
  },
  {
    id: 't3',
    quote:
      'Working with Bitnology felt like having an in-house tech partner. Clear weekly updates, zero confusing jargon, and a platform our entire team learned in one day.',
    author: 'Amitabh Joshi',
    role: 'Founder, SwiftLogistics',
    outcome: 'Launched in 3 Weeks',
    tone: 'green',
  },
  {
    id: 't4',
    quote:
      'Their custom portal replaced five separate spreadsheets and gave us live visibility into every branch from our phones. Best operational investment we made this year.',
    author: 'Priya Nair',
    role: 'Managing Partner, Apex Retail',
    outcome: '100% Real-Time Tracking',
    tone: 'blue',
  },
];

export function TestimonialsSection() {
  const [carouselPaused, setCarouselPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasOverflow = testimonials.length > 3;

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;

    if (direction === 'right') {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 8) {
        el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    if (!hasOverflow || carouselPaused) return;
    const timer = setInterval(() => {
      scrollByCard('right');
    }, 4500);
    return () => clearInterval(timer);
  }, [hasOverflow, carouselPaused]);

  return (
    <section className="py-24 bg-[#F8FAFC] dark:bg-[var(--bg-0)] border-t border-slate-200/80 dark:border-[var(--border-subtle)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/25 px-3.5 py-1 text-xs font-semibold">
              Testimonials &amp; Impact
            </span>
            <h2 className="text-section text-slate-900 dark:text-white">
              What partners say about working with us
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {hasOverflow && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setCarouselPaused(true);
                    scrollByCard('left');
                  }}
                  aria-label="Previous testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-1)] text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCarouselPaused(true);
                    scrollByCard('right');
                  }}
                  aria-label="Next testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-1)] text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setCarouselPaused((p) => !p)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-1)] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
            >
              {carouselPaused ? <Play size={14} /> : <Pause size={14} />}
              {carouselPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          className={
            hasOverflow
              ? 'flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
              : 'grid grid-cols-1 md:grid-cols-3 gap-6'
          }
        >
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`${
                hasOverflow
                  ? 'min-w-[85%] md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)] snap-start'
                  : ''
              } bg-white dark:bg-[var(--bg-1)] border border-slate-200/80 dark:border-[var(--border-subtle)] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote size={20} className="text-[#1D4ED8] dark:text-[#60a5fa]" />
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      item.tone === 'green'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25'
                        : 'bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/25'
                    }`}
                  >
                    {item.outcome}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  “{item.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-[var(--border-subtle)]">
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.author}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
