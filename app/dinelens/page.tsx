import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Database,
} from "lucide-react";

export const metadata = {
  title: "DineLens — Multi-Tenant Restaurant SaaS | Musawwir Bhutto",
  description:
    "Case study for DineLens, a multi-tenant restaurant SaaS with QR table menus, live ordering, AR 3D food preview, and Firebase + Supabase architecture.",
};

export default function DineLensPage() {
  return (
    <div className="relative min-h-screen bg-transparent text-neutral-100 z-10 px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Back Navigation */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-blue-400" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-6 rounded-3xl border border-white/10 bg-neutral-950/65 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_70px_-20px_rgba(14,165,233,0.25)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-mono font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              MULTI-TENANT RESTAURANT SAAS
            </span>

            <a
              href="https://dinelens.pro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold transition-colors shadow-[0_0_20px_rgba(37,99,235,0.4)]"
            >
              <span>Live Landing Page: dinelens.pro</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            DineLens
          </h1>

          <p className="text-neutral-300 text-base md:text-lg leading-relaxed max-w-2xl">
            Multi-tenant restaurant SaaS enabling digital QR menus, live
            customer ordering, checkout, and AR 3D food previews.
          </p>
        </header>

        {/* Problem & Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-neutral-950/60 backdrop-blur-xl p-7 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-blue-400 font-semibold">
              Problem
            </h2>
            <p className="text-neutral-200 leading-relaxed">
              Restaurants need digital menus and live ordering without building
              their own software, customers can order from their phones, no
              order takers needed from ordering to payment.
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-500/20 bg-emerald-950/15 backdrop-blur-xl p-7 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Status
            </h2>
            <p className="text-neutral-200 leading-relaxed">
              Piloted with one restaurant. Opened as a SaaS.
            </p>
          </div>
        </div>

        {/* What I Built */}
        <section className="rounded-3xl border border-white/10 bg-neutral-950/60 backdrop-blur-xl p-8 space-y-4">
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-blue-400" />
            What I Built
          </h2>
          <p className="text-neutral-200 leading-relaxed">
            QR table menus, live ordering, an admin dashboard, Checkout System,
            Discount and Special Offer Systems, and an AR 3D food preview,
            deployed solo on a custom domain.
          </p>
        </section>

        {/* Architecture */}
        <section className="rounded-3xl border border-white/10 bg-neutral-950/60 backdrop-blur-xl p-8 space-y-4">
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Database className="w-5 h-5 text-sky-400" />
            Architecture
          </h2>
          <p className="text-neutral-200 leading-relaxed">
            Flutter app. Firebase Auth for admin login. The Firebase JWT is
            verified by Supabase, and Row Level Security policies let only the
            owning admin change menu data. Menu items live in Supabase
            (Postgres). Orders sync in real time through Firestore, scoped by
            restaurant ID and table ID. Per-restaurant branding is stored in
            Firestore.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {[
              "Flutter",
              "Firebase Auth",
              "Supabase (Postgres + RLS)",
              "Cloud Firestore",
              "AR 3D Preview",
              "dinelens.pro",
            ].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neutral-900/80 border border-white/10 text-xs font-mono text-neutral-300"
              >
                <ShieldCheck className="w-3 h-3 text-blue-400" />
                {tag}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
