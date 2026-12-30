'use client';

import { Calendar, Bell, WifiOff, Sparkles, ExternalLink, Smartphone } from 'lucide-react';

const features = [
  { icon: Calendar, label: 'Curated Observances' },
  { icon: Bell, label: 'Daily Reminders' },
  { icon: WifiOff, label: 'Works Offline' },
  { icon: Sparkles, label: 'Clean & Fast UI' },
];

export default function AppsShowcase() {
  return (
    <section id="apps" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Official App
          </span>
          <h2 className="font-space text-3xl sm:text-5xl font-bold text-foreground mb-4">
            Built by DevPath
          </h2>
          <p className="text-base text-muted-foreground">
            Explore our official mobile utility published on Google Play.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 md:p-12 shadow-xl shadow-black/5">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/15 blur-[90px]" />

          <div className="relative z-10 grid md:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400 mb-5">
                <Smartphone size={14} />
                <span>Android • Google Play</span>
              </div>

              <h3 className="font-space text-2xl sm:text-4xl font-bold text-foreground mb-4">
                Important Days &amp; Dates
              </h3>

              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                Stay updated with national, international, and cultural
                observances at a glance. Designed for students, exam aspirants,
                and curious minds with fast offline access and timely reminders.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {features.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-background/50 px-3.5 py-2.5 text-sm font-medium text-foreground"
                    >
                      <Icon size={16} className="text-primary shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <a
                href="https://play.google.com/store/apps/details?id=com.importantdays"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-primary px-6 py-3.5 text-sm sm:text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 hover:scale-[1.02] transition-all"
              >
                Get it on Google Play <ExternalLink size={16} />
              </a>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-gradient-to-br from-primary/10 via-background/60 to-purple-500/10 p-8 text-center">
              <div className="h-20 w-20 rounded-3xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary mb-4 shadow-lg shadow-primary/10">
                <Calendar size={38} />
              </div>
              <p className="font-space text-lg font-bold text-foreground mb-1">
                Important Days &amp; Dates
              </p>
              <p className="text-xs font-mono text-muted-foreground mb-4">
                com.importantdays
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 border border-border/60 px-3 py-1 text-xs text-muted-foreground">
                Free on Google Play
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
