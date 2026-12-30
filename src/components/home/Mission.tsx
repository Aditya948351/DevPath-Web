'use client';

import { Users, Sparkles, Globe } from 'lucide-react';

const pillars = [
  {
    icon: Users,
    title: 'Collaborate',
    description:
      'Build meaningful connections and ship impactful open-source and community projects together.',
    accent: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  },
  {
    icon: Sparkles,
    title: 'Innovate',
    description:
      'Experiment with modern stacks, share knowledge freely, and build products that solve real problems.',
    accent: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  },
  {
    icon: Globe,
    title: 'Lead Globally',
    description:
      'Empower developers across Bharat to become confident builders, maintainers, and tech leaders.',
    accent: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
];

export default function Mission() {
  return (
    <section id="mission" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Our Purpose
          </span>
          <h2 className="font-space text-3xl sm:text-5xl font-bold text-foreground mb-5">
            Built for Builders
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            To unite developers, innovators, and creators in a collaborative
            ecosystem that fosters innovation, open knowledge, and real-world
            engineering excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-3xl border border-border/60 bg-card/50 backdrop-blur-xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <div
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${pillar.accent}`}
                >
                  <Icon size={26} />
                </div>
                <h3 className="font-space text-xl font-bold text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
