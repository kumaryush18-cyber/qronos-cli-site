import {
  Brain,
  Check,
  Code2,
  KeyRound,
  ReceiptText,
  ShieldCheck,
  Terminal,
  TextQuote,
  Timer,
  Workflow,
} from "lucide-react";
import { Eyebrow } from "@/components/layout/Eyebrow";
import { Section, Shell } from "@/components/layout/Shell";
import { TerminalMock } from "@/components/terminal/TerminalMock";
import { StarBorder } from "@/components/ui/StarBorder";
import { WorkflowPanelMock } from "@/components/workflow/WorkflowPanelMock";
import { Button } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { CodePanel } from "@/components/ui/CodePanel";
import { CompareTable } from "@/components/ui/CompareTable";
import { CopyButton } from "@/components/ui/CopyButton";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Reveal } from "@/components/ui/Reveal";
import { Tabs } from "@/components/ui/Tabs";
import {
  CLOSING,
  MARQUEE,
  COMPARISON,
  FAQ,
  FEATURES,
  HERO,
  HERO_TERMINAL,
  PROOF,
  QUICKSTART,
  STATS,
  WHATS_NEW,
  WORKFLOWS,
} from "@/lib/copy";
import { SITE } from "@/lib/site";

const FEATURE_ICONS = [Workflow, ReceiptText, TextQuote, Brain, Code2, ShieldCheck] as const;
const PROOF_ICONS = { tick: Check, clock: Timer, key: KeyRound, terminal: Terminal } as const;

interface Headline {
  readonly before: string;
  readonly accent: string;
  readonly after: string;
}

/** The one-word serif accent inside a headline. */
function Headline({ headline, className }: { headline: Headline; className?: string }) {
  return (
    <h2 className={className}>
      {headline.before}
      <em>{headline.accent}</em>
      {headline.after}
    </h2>
  );
}

export function Home() {
  return (
    <>
      {/* --- Hero: the Qronos AI page's centred field, same measures --------- */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* No orange circle here any more: the orbits carry the field, and a warm
              blob behind a centred headline only fought the text. */}
          <div className="hero-aurora" />
          <div className="hero-grid" />
          <div className="hero-orbit hero-orbit--one hidden lg:block" />
          <div className="hero-orbit hero-orbit--two hidden lg:block" />
          <div className="hero-orbit hero-orbit--three hidden xl:block" />
        </div>

        <div className="measure hero-center">
          {/* The mark, from the Qronos AI workspace: a ring of light behind it, so it
              sits in the field instead of floating on it. */}
          <div className="hero-mark">
            <img src="/logo/qronos-mark.png" alt="Qronos" width={72} height={72} decoding="async" />
          </div>

          {/* The badge carries the release and the one thing that changed, the way
              an issue line carries its number. */}
          <div className="hero-pill">
            <span className="pill-badge">v{SITE.version}</span>
            <span>New: the free models arrive through our own gateway</span>
          </div>

          <h1 className="display-xxl mt-7 max-w-4xl text-ink">
            <span className="block">A terminal that thinks </span>
            <span className="block hero-accent-text">in workflows.</span>
          </h1>

          <p className="eyebrow-mono mt-4">Reads files · runs your shell · edits in place</p>

          <p className="mt-6 max-w-2xl text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
            {HERO.sub}
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <a className="pill-solid" href="/docs">
              Read the docs
              <span aria-hidden className="pill-arrow">
                →
              </span>
            </a>
            <a className="pill-ghost" href={SITE.repo} target="_blank" rel="noreferrer">
              Star on GitHub
            </a>
          </div>

          <div className="install-pill mt-9">
            <span aria-hidden className="install-prompt">
              ❯
            </span>
            <code className="font-mono">{SITE.install}</code>
            <CopyButton text={SITE.install} className="border-transparent px-2 py-1" live={false} />
            <a className="install-go" href="/docs">
              Install
              <span aria-hidden>→</span>
            </a>
          </div>
          <p className="mt-3 text-[12.5px] text-muted">
            <b className="font-semibold text-ink">187 verbs</b> · 2 862 tests · ten minutes for one
            workflow run · <span className="font-mono text-[11.5px]">{HERO.installNote}</span>
          </p>
        </div>

        {/* The AI page closes its hero with a scrolling strip. A strip that scrolls
            has to be cropped at both ends, and a frozen crop reads as a bug — so
            here the same facts wrap into a centred row that never clips, and the
            row is complete without depending on an animation. */}
        <div className="measure">
          <div className="marquee pb-14">
            <div className="marquee-track">
              {MARQUEE.map((item) => (
                <span key={item} className="marquee-chip">
                  <span className="spark-dot" aria-hidden />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Proof strip --------------------------------------------------- */}
      <Shell>
        <ul className="grid gap-3 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((item, index) => {
            const Icon = PROOF_ICONS[item.icon];
            return (
              <Reveal
                key={item.text}
                as="li"
                index={index}
                className="flex items-start gap-2.5 text-[12.5px] text-muted"
              >
                <Icon size={15} strokeWidth={2} aria-hidden className="mt-[2px] shrink-0 text-orange" />
                {item.text}
              </Reveal>
            );
          })}
        </ul>
      </Shell>

      {/* --- Numbers ------------------------------------------------------- */}
      <Shell>
        <div className="grid gap-8 border-y border-line py-10 sm:grid-cols-3 sm:gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="stat-figure text-ink">{stat.figure}</span>
              <span className="text-[12.5px] leading-relaxed text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </Shell>

      {/* --- What's new ---------------------------------------------------- */}
      <Shell>
        <StarBorder className="mt-4" duration={11} width={140} radius={22}>
          <section aria-labelledby="whats-new" className="panel flex flex-col gap-6 p-6 lg:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="whats-new" className="text-[15px] font-bold tracking-tight text-ink">
              What is new in <em className="serif-accent not-italic">this</em> release
            </h2>
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">v{SITE.version}</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHATS_NEW.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-orange uppercase">{item.label}</span>
                <p className="text-[12.5px] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
          </section>
        </StarBorder>
      </Shell>

      {/* --- Features: eyebrow, display heading, then a wide product shot ---- */}
      <section id="features" aria-labelledby="features-heading" className="section-pad">
        <div className="measure">
          <div className="max-w-3xl">
            <p className="eyebrow-mono">Stateful execution.</p>
            <h2 id="features-heading" className="display-xl mt-4 text-ink">
              Six things you can watch it <em className="serif-accent">do</em>.
            </h2>
            <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-muted">
              One binary, one config file, and a live panel that says what every agent is doing.
            </p>
          </div>

          {/* The accent panel that frames the terminal, the way the reference page
              frames its product shot: one loud surface, then the product itself in
              a white card. */}
          <div className="showcase mt-14">
            <div className="showcase-label">
              <span aria-hidden>◍</span>
              Live session · hashline edit · LSP on write
            </div>
            <div className="showcase-inner">
              <TerminalMock lines={HERO_TERMINAL} className="w-full" />
            </div>
          </div>

          <div className="badge-card mt-6">
            <span>Works offline · your key stays in your environment</span>
            <span className="font-mono text-[11px] text-orange">MIT · no account required</span>
          </div>
        </div>

        <div className="measure mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.id} index={index % 3} className="h-full">
              {/* The travelling light the AI page puts on its cards: one slow lap each,
                  staggered so six of them never light up together. */}
              <StarBorder className="h-full" duration={10 + index} width={120} radius={18}>
                <FeatureCard
                  step={feature.id}
                  title={feature.title}
                  body={feature.body}
                  icon={FEATURE_ICONS[index] ?? Workflow}
                />
              </StarBorder>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Workflows ----------------------------------------------------- */}
      <Section id="workflows" labelledBy="workflows-heading" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-[66px]">
          <Reveal className="flex min-w-0 flex-col gap-5">
            <Eyebrow>{WORKFLOWS.eyebrow}</Eyebrow>
            <Headline headline={WORKFLOWS.headline} className="heading" />
            <p className="lead">{WORKFLOWS.body}</p>

            <ul className="mt-2 flex flex-col gap-5">
              {WORKFLOWS.bullets.map((bullet) => (
                <li key={bullet.title} className="border-l border-line pl-4">
                  <p className="text-[14px] font-bold text-ink">{bullet.title}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{bullet.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={1}>
            <StarBorder className="self-start" duration={12} width={140} radius={22}>
              <WorkflowPanelMock />
            </StarBorder>
          </Reveal>
        </div>
      </Section>

      {/* --- Comparison ---------------------------------------------------- */}
      <Section labelledBy="compare-heading" className="border-t border-line">
        <Reveal className="flex flex-col gap-4">
          <Eyebrow>How it compares</Eyebrow>
          <h2 id="compare-heading" className="heading">
            Different in <em className="serif-accent">four</em> ways that matter.
          </h2>
        </Reveal>
        <Reveal index={1}>
          <CompareTable rows={COMPARISON.rows} footnote={COMPARISON.footnote} className="mt-10" />
        </Reveal>
      </Section>

      {/* --- Quickstart ---------------------------------------------------- */}
      <Section labelledBy="quickstart-heading" className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[66px]">
          <Reveal className="flex min-w-0 flex-col gap-5">
            <Eyebrow>Quickstart</Eyebrow>
            <Headline headline={QUICKSTART.headline} className="heading" />
            <p className="lead">{QUICKSTART.body}</p>

            <ol className="mt-2 flex flex-col gap-4">
              {QUICKSTART.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="mt-[1px] grid size-6 shrink-0 place-items-center rounded-full border border-orange-line font-mono text-[11px] text-orange">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-ink">{step.title}</p>
                    <p className="font-mono text-[11.5px] leading-relaxed break-words text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal index={1} className="flex min-w-0 flex-col gap-4">
            <Tabs
              label="How to start"
              tabs={[
                {
                  id: "first-run",
                  label: "First run",
                  panel: <CodePanel code={SITE.install} label="shell" />,
                },
                {
                  id: "byok",
                  label: "Bring your own key",
                  panel: <CodePanel code={QUICKSTART.byok.join("\n")} label="providers" />,
                },
              ]}
            />
            <Callout tone="honest">{QUICKSTART.keyNote}</Callout>
          </Reveal>
        </div>
      </Section>

      {/* --- FAQ ----------------------------------------------------------- */}
      <Section labelledBy="faq-heading" className="border-t border-line">
        <Reveal className="flex flex-col gap-4">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="faq-heading" className="heading">
            The things people <em className="serif-accent">ask</em>.
          </h2>
        </Reveal>

        <Reveal index={1} as="div" className="mt-10 flex flex-col divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-[14.5px] font-bold text-ink marker:content-none">
                <span
                  aria-hidden
                  className="font-mono text-[13px] leading-none text-orange transition-transform duration-[160ms] group-open:rotate-45"
                >
                  +
                </span>
                {item.question}
              </summary>
              <p className="mt-3 max-w-[68ch] pl-6 text-[13.5px] leading-[1.75] text-muted">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </Section>

      {/* --- Closing CTA --------------------------------------------------- */}
      <Section className="border-t border-line" spacing="tight">
        <Reveal className="flex flex-col items-center gap-5 py-8 text-center">
          <div aria-hidden className="flex gap-1.5">
            <span className="size-1.5 rounded-full bg-orange-pale/90" />
            <span className="size-1.5 rounded-full bg-orange-pale/60" />
            <span className="size-1.5 rounded-full bg-orange-pale/30" />
          </div>
          <Eyebrow>{CLOSING.eyebrow}</Eyebrow>
          <Headline headline={CLOSING.headline} className="heading max-w-[18ch]" />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <CopyButton
              text={SITE.install}
              label="Install Qronos CLI"
              className="cta-install px-6 py-3.5 text-[13px] font-semibold"
              live={false}
            />
            <Button href="/docs" variant="ghost">
              Read the docs
            </Button>
          </div>
          <p className="font-mono text-[11px] text-muted">{CLOSING.micro}</p>
        </Reveal>
      </Section>
    </>
  );
}
