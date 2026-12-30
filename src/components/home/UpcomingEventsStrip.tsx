'use client';

import { CalendarClock, MessageSquare, Trophy, ArrowUpRight } from 'lucide-react';

const highlights = [
  {
    icon: CalendarClock,
    badge: 'Weekly',
    title: 'Community Tech Sessions',
    meta: 'Live demos, code reviews & Q&A',
    href: 'https://linkly.link/2WCTY',
    cta: 'RSVP Now',
  },
  {
    icon: Trophy,
    badge: 'Open Source',
    title: 'Weekend Build Sprints',
    meta: 'Ship real PRs with peer mentors',
    href: 'https://github.com/Aditya948351/DevPath-Web',
    cta: 'Join Sprint',
  },
  {
    icon: MessageSquare,
    badge: '24/7 Active',
    title: 'WhatsApp & Discord Lounge',
    meta: 'Daily discussions, jobs & help',
    href: 'https://chat.whatsapp.com/D2PRfQy4HYgC4XURhY2X8C',
    cta: 'Join Chat',
  },
];

export default function UpcomingEventsStrip() {
  return (
    <section id="events" className="py-12 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-border/70 bg-card/50 backdrop-blur-xl p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Community Highlights
              </span>
              <h2 className="font-space text-2xl sm:text-3xl font-bold text-foreground mt-1">
                Upcoming Sessions &amp; Discussions
              </h2>
            </div>
            <a
              href="https://linkly.link/2WCTY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-all w-fit"
            >
              Join Community <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-border/60 bg-background/50 p-5 flex flex-col justify-between gap-4 hover:border-primary/40 hover:bg-background/80 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-space text-base font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.meta}</p>
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    {item.cta} <ArrowUpRight size={14} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
