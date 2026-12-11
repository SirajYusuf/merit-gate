import Link from 'next/link';
import { ChevronRight, FileText, Search, Sparkles } from 'lucide-react';
import LandingNav from '@/components/LandingNav';
import HeroDemo from '@/components/HeroDemo';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'Merit Gate — Turn project work into tailored resumes',
  description:
    'Merit Gate stores your real project experience, grounds every bullet in evidence, and tailors it to the job description.',
};

const STEPS = [
  {
    number: '01',
    title: 'Add your projects',
    text: 'Bring in the real work behind your experience — the stack, the problems, and the outcomes that actually happened.',
  },
  {
    number: '02',
    title: 'Build your memory library',
    text: 'Project details are parsed into searchable memories: a grounded evidence base every application can draw from.',
  },
  {
    number: '03',
    title: 'Tailor to the job',
    text: 'Paste a job description and get targeted bullets matched to its language — built from your own experience, never invented.',
  },
];

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Tailored, never invented',
    text: 'Every generated bullet traces back to a memory from your real projects, so nothing on your resume is a fabrication.',
    classes: 'bg-deep-teal text-white',
    iconClasses: 'text-rose',
  },
  {
    icon: FileText,
    title: 'A run history you can trust',
    text: 'Each tailoring run is saved against its job description, ready to revisit, compare, and re-use for the next application.',
    classes: 'bg-burgundy text-white',
    iconClasses: 'text-rose',
  },
  {
    icon: Search,
    title: 'Your memory library',
    text: 'Your parsed project bullets stay organized and searchable, waiting to be matched against whatever role you chase next.',
    classes: 'border-2 border-deep-teal/10 bg-white text-deep-teal',
    iconClasses: 'text-rose',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-base text-text-primary">
      <LandingNav />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-36 pb-20 text-center md:pt-48 md:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-rose/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-32 h-96 w-96 rounded-full bg-teal-muted/15 blur-3xl"
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-deep-teal/15 bg-white px-4 py-1.5 text-xs font-bold tracking-widest text-teal-muted uppercase">
              <Sparkles size={14} className="text-rose" />
              AI-powered resume tailoring
            </p>

            <h1 className="mx-auto mt-8 max-w-4xl text-5xl leading-[0.95] font-black tracking-tighter text-deep-teal md:text-7xl lg:text-8xl">
              Turn project work into <span className="text-rose">resumes</span>{' '}
              that land interviews.
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed font-medium text-text-body md:text-xl">
              Merit Gate reads your real project experience, grounds every
              bullet in evidence, and tailors it to the job description — so
              each application sounds like your best professional self, without
              inventing a thing.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="flex items-center gap-2 rounded-full bg-deep-teal px-8 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-rose"
              >
                Get started free <ChevronRight size={18} />
              </Link>
              <a
                href="#how"
                className="rounded-full border-2 border-deep-teal/15 bg-white/70 px-8 py-4 text-sm font-bold tracking-widest text-deep-teal uppercase transition-colors hover:border-rose hover:text-rose"
              >
                See how it works
              </a>
            </div>
            <p className="mt-4 text-sm font-medium text-teal-muted">
              Free while in beta · Set up in minutes
            </p>

            <ScrollReveal delay={200} className="mt-16 md:mt-20">
              <HeroDemo />
            </ScrollReveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 bg-deep-teal px-6 py-24 text-white md:px-24 md:py-32">
          <ScrollReveal>
            <h2 className="mb-4 text-sm font-bold tracking-widest text-teal-muted uppercase">
              01. How it works
            </h2>
            <p className="mb-16 max-w-2xl text-3xl leading-tight font-black tracking-tight md:text-5xl">
              From raw projects to a tailored resume in three steps.
            </p>
          </ScrollReveal>

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className="border-t-2 border-white/15 pt-8">
                  <p className="mb-4 text-lg font-bold tracking-widest text-rose uppercase">
                    {step.number}.
                  </p>
                  <h3 className="mb-3 text-2xl font-black tracking-tight uppercase">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed font-medium text-white/70">
                    {step.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-24 px-6 py-24 md:px-24 md:py-32">
          <ScrollReveal>
            <h2 className="mb-4 text-sm font-bold tracking-widest text-rose uppercase">
              02. Why Merit Gate
            </h2>
            <h3 className="mb-16 max-w-3xl text-4xl leading-[0.95] font-black tracking-tighter text-deep-teal md:text-6xl">
              Not vibes. Evidence.
            </h3>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 150} className="h-full">
                <article className={`h-full rounded-3xl p-8 md:p-10 ${feature.classes}`}>
                  <feature.icon size={32} className={feature.iconClasses} />
                  <h4 className="mt-6 mb-3 text-2xl font-black tracking-tight">
                    {feature.title}
                  </h4>
                  <p className="leading-relaxed font-medium opacity-75">
                    {feature.text}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-burgundy px-6 py-24 text-center text-white md:py-32">
          <ScrollReveal>
            <h2 className="mx-auto mb-10 max-w-3xl text-4xl leading-[0.95] font-black tracking-tighter md:text-6xl">
              Your next application starts here.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="flex items-center gap-2 rounded-full bg-rose px-8 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:bg-rose-dark"
              >
                Get started free <ChevronRight size={18} />
              </Link>
              <Link
                href="/login"
                className="rounded-full border-2 border-white/30 px-8 py-4 text-sm font-bold tracking-widest text-white uppercase transition-colors hover:border-rose hover:text-rose"
              >
                Sign in
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="border-t border-deep-teal/10 px-6 py-10 md:px-24">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-lg font-black tracking-tighter text-deep-teal uppercase">
            Merit Gate.
          </p>
          <nav className="flex items-center gap-8 text-sm font-bold tracking-widest text-text-body uppercase">
            <a href="#how" className="transition-colors hover:text-rose">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-rose">
              Features
            </a>
            <Link href="/login" className="transition-colors hover:text-rose">
              Sign in
            </Link>
            <Link href="/register" className="transition-colors hover:text-rose">
              Register
            </Link>
          </nav>
          <p className="text-sm font-medium text-teal-muted">
            © {new Date().getFullYear()} Merit Gate
          </p>
        </div>
      </footer>
    </div>
  );
}
