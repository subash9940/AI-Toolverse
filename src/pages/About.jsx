import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Compass,
  Filter,
  LockOpen,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { tools } from '../data/tools';
import { categories } from '../data/categories';
import { useSEO } from '../hooks/useSEO';

const STEPS = [
  {
    icon: Search,
    title: '1. Search instantly',
    body: 'Press / or use the search bar to locate tools by name, category, feature, or pricing keyword.',
  },
  {
    icon: Filter,
    title: '2. Combine filters',
    body: 'Stack category, Free/Freemium/Paid, and sorting options to narrow down the exact fit.',
  },
  {
    icon: Bookmark,
    title: '3. Bookmark locally',
    body: 'Save interesting tools to your browser’s LocalStorage without signing up or sharing an email.',
  },
  {
    icon: Compass,
    title: '4. Visit official sites',
    body: 'Every external link opens safely in a new tab straight to the official vendor website.',
  },
];

export default function About() {
  useSEO({
    title: 'About',
    description:
      'Learn why AI ToolVerse exists, our commitment to completely free AI tool discovery without login, and our third-party disclaimer.',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-up space-y-12">
      {/* Intro */}
      <section>
        <h1 className="text-3xl sm:text-4xl font-bold text-primary">
          About AI ToolVerse
        </h1>
        <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed">
          AI ToolVerse is a free, public discovery platform built to help anyone find genuinely useful AI software without wading through cluttered newsletters, paywalls, or mandatory accounts.
        </p>
      </section>

      {/* Mission & Free Commitment */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="surface-card rounded-2xl p-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-400 mb-4">
            <LockOpen className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-primary">Why this platform exists</h2>
          <p className="mt-2.5 text-sm text-secondary leading-relaxed">
            New AI tools launch every week, yet most directories bury helpful software behind popups, inflated stats, and login walls. AI ToolVerse keeps things simple: {tools.length} real, recognizable tools organized across {categories.length} clear categories with honest descriptions and direct official links.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-primary">Commitment to free discovery</h2>
          <p className="mt-2.5 text-sm text-secondary leading-relaxed">
            Browsing, searching, filtering, and bookmarking on AI ToolVerse are completely free and open to everyone. There is no user registration, no backend database tracking your searches, and no personal data collection. Your bookmarks and theme preference live strictly inside your own browser’s LocalStorage.
          </p>
        </div>
      </section>

      {/* How to use */}
      <section>
        <h2 className="text-2xl font-bold text-primary mb-5">How to use AI ToolVerse</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STEPS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="surface-card rounded-2xl p-5 flex items-start gap-3.5">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl surface-elevated text-violet-600 dark:text-violet-400 shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-primary">{title}</h3>
                <p className="mt-1 text-sm text-secondary leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Static metadata note */}
      <section className="surface-card rounded-2xl p-6 space-y-3">
        <h2 className="text-lg font-semibold text-primary">About pricing & sorting metadata</h2>
        <p className="text-sm text-secondary leading-relaxed">
          Tools are labeled <strong>Free</strong> (no core paywall), <strong>Freemium</strong> (usable free tier with paid upgrades), or <strong>Paid</strong> (subscription required, sometimes with a short trial). When pricing or free limits change frequently or vary by region, we flag them with a verification note.
        </p>
        <p className="text-sm text-secondary leading-relaxed">
          The “Most Popular” sort uses a static editorial curation score stored directly in the frontend dataset — not fake live visitor numbers or artificial real-time statistics.
        </p>
      </section>

      {/* Disclaimer */}
      <section className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-6">
        <div className="flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-primary">Third-Party Disclaimer</h2>
            <p className="text-sm text-secondary leading-relaxed">
              AI ToolVerse is an independent informational directory and is not affiliated with, endorsed by, or responsible for the third-party tools listed on this site. Every listed AI tool operates independently under its own pricing plans, availability limits, terms of service, and privacy policies. Always review the official website of a tool before uploading sensitive information or purchasing a subscription.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="pt-2 flex flex-wrap gap-3">
        <Link
          to="/explore"
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-medium"
        >
          Explore Tools
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/categories"
          className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 h-11 text-sm font-medium"
        >
          Browse Categories
        </Link>
      </div>
    </div>
  );
}
