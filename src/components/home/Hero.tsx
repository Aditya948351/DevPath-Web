'use client';

import dynamic from 'next/dynamic';
import { ArrowRight, Sparkles, Code2, Users, Zap } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import InteractiveBackground from '../ui/InteractiveBackground';

const HeaderScene = dynamic(() => import('@/components/3d/HeaderScene'), {
  ssr: false,
  loading: () => null,
});

function AnimatedCounter({
  target,
  suffix = '',
  duration = 1800,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [showHeaderScene, setShowHeaderScene] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowHeaderScene(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-16 px-4"
    >
      <InteractiveBackground />

      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-primary/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[110px]" />

      {/* 3D Community Logo Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-35 md:opacity-65">
        {showHeaderScene ? <HeaderScene /> : null}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-primary mb-6 backdrop-blur-md">
          <Sparkles size={15} />
          <span>DevPath Bharat Community</span>
        </div>

        <h1 className="font-space text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.08] mb-6">
          The Ecosystem for{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-primary to-purple-500 bg-clip-text text-transparent">
            Ambitious Developers
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-base sm:text-xl text-muted-foreground leading-relaxed mb-10">
          Stop coding alone. Join{' '}
          <strong className="text-foreground font-semibold">
            500+ active developers
          </strong>{' '}
          building real-world projects, contributing to open source, and
          growing together.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="https://linkly.link/2WCTY"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:scale-[1.02] hover:opacity-95 transition-all"
          >
            Join Community <ArrowRight size={18} />
          </a>
          <a
            href="#mission"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-card/60 backdrop-blur-md px-8 py-4 text-base font-semibold text-foreground hover:border-primary/40 hover:bg-card/90 transition-all"
          >
            Explore Mission
          </a>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl p-5 flex items-center gap-4 text-left">
            <div className="h-11 w-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
              <Users size={22} />
            </div>
            <div>
              <div className="font-space text-2xl font-bold text-foreground">
                <AnimatedCounter target={500} suffix="+" />
              </div>
              <div className="text-xs text-muted-foreground">
                Active Developers
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl p-5 flex items-center gap-4 text-left">
            <div className="h-11 w-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
              <Code2 size={22} />
            </div>
            <div>
              <div className="font-space text-2xl font-bold text-foreground">
                <AnimatedCounter target={50} suffix="+" />
              </div>
              <div className="text-xs text-muted-foreground">
                Open Source Projects
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl p-5 flex items-center gap-4 text-left">
            <div className="h-11 w-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Zap size={22} />
            </div>
            <div>
              <div className="font-space text-2xl font-bold text-foreground">
                <AnimatedCounter target={24} suffix="/7" />
              </div>
              <div className="text-xs text-muted-foreground">Peer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
