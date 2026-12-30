'use client';

import { useState } from 'react';
import { ShieldCheck, CheckCircle2, Send, Copy, Check } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

const tracks = [
  'Open Source Contributor',
  'Community Member',
  'Campus / City Lead',
  'App Tester / Reviewer',
];

export default function ApplyVerification() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [track, setTrack] = useState(tracks[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const buildPayload = () =>
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Track: ${track}`,
      `GitHub / Profile: ${profileUrl.trim()}`,
      `Details: ${notes.trim() || 'N/A'}`,
    ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !profileUrl.trim()) {
      setError('Please fill in your name, email, and GitHub/profile link.');
      return;
    }

    const subject = encodeURIComponent(
      `[DevPath Verification] ${name.trim()} — ${track}`
    );
    const body = encodeURIComponent(buildPayload());
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPayload());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="verify" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 md:p-12 grid lg:grid-cols-2 gap-10 items-start">
          {/* Left Info */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-5">
              <ShieldCheck size={14} />
              <span>Developer &amp; Community Verification</span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Apply for Verification
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Get verified in the DevPath Bharat ecosystem to unlock official
              contributor recognition, collaborate on community releases, and
              receive priority support.
            </p>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Verified badge for active contributors &amp; leads</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Direct review by the DevPath core maintainers</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Fast turnaround via {siteConfig.contact.email}</span>
              </li>
            </ul>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border/60 bg-background/60 p-6 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aditya Patil"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                  Verification Track
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  {tracks.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                  GitHub / LinkedIn URL *
                </label>
                <input
                  type="url"
                  value={profileUrl}
                  onChange={(e) => setProfileUrl(e.target.value)}
                  placeholder="https://github.com/username"
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5">
                Contributions / Notes (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share PR links, app feedback, or why you're applying..."
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
            </div>

            {error && <p className="text-xs text-red-400 font-medium">{error}</p>}

            {submitted && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-400 flex items-center justify-between gap-2">
                <span>
                  Email draft opened! You can also copy your application below.
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 font-semibold underline shrink-0"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 hover:opacity-95 transition-all"
            >
              <Send size={15} /> Submit Verification Application
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
