import {
  Activity,
  BarChart3,
  Globe,
  KeyRound,
  Layers,
  Zap,
} from "lucide-react";
import {
  CtaBanner,
  Faq,
  FeatureBento,
  Footer,
  Hero,
  LogoCloud,
  MetricsStrip,
  Navbar,
  Pricing,
  Testimonials,
} from "@dp/sections";
import { DashboardPreview } from "@/components/DashboardPreview";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const featureItems = [
    {
      title: "Real-time revenue & usage telemetry",
      description:
        "Monitor MRR, cohort retention, and feature adoption as events stream in — no brittle ETL pipelines or delayed daily reports.",
      icon: <BarChart3 className="h-5 w-5" aria-hidden="true" />,
      badge: "Core",
      span: "wide" as const,
      preview: (
        <div className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-surface-muted/60 p-4">
          {[
            { label: "Trial → Paid", value: "34.2%", delta: "+4.8%" },
            { label: "Net Retention", value: "118%", delta: "+6.1%" },
            { label: "Avg. Payback", value: "3.4 mo", delta: "-0.7 mo" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg bg-surface p-3 border border-border/70">
              <div className="text-[11px] text-subtle">{stat.label}</div>
              <div className="mt-1 text-base font-semibold text-foreground sm:text-lg">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-accent">
                {stat.delta}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Sub-50ms edge routing",
      description:
        "Serve marketing pages and API webhooks from 35+ global regions with automatic failover and smart caching.",
      icon: <Globe className="h-5 w-5" aria-hidden="true" />,
    },
    {
      title: "Workspace roles & SSO",
      description:
        "Ship enterprise-ready permissions, SAML SSO, and audit logs on day one without months of auth boilerplate.",
      icon: <KeyRound className="h-5 w-5" aria-hidden="true" />,
    },
    {
      title: "Instant billing & seat metering",
      description:
        "Sync flat plans, usage tiers, and annual upgrades with one clean webhook layer built for modern SaaS teams.",
      icon: <Layers className="h-5 w-5" aria-hidden="true" />,
      badge: "Billing",
      span: "wide" as const,
      preview: (
        <div className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-surface-muted/60 p-4 text-xs">
          {[
            { plan: "Starter", detail: "Flat monthly" },
            { plan: "Scale", detail: "Seat + usage" },
            { plan: "Enterprise", detail: "Custom annual" },
          ].map((tier) => (
            <div
              key={tier.plan}
              className="rounded-lg border border-border/70 bg-surface p-3"
            >
              <div className="font-semibold text-foreground">{tier.plan}</div>
              <div className="mt-0.5 text-[11px] text-subtle">{tier.detail}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Automated launch workflows",
      description:
        "Trigger onboarding emails, Slack deal alerts, and CRM syncs whenever a workspace hits a key activation milestone.",
      icon: <Zap className="h-5 w-5" aria-hidden="true" />,
      badge: "Automation",
      span: "full" as const,
      preview: (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-muted/60 p-4 text-xs font-medium text-muted">
          <span className="rounded-lg border border-border bg-surface px-3 py-1.5 text-foreground">
            Signup created
          </span>
          <span className="text-subtle">→</span>
          <span className="rounded-lg border border-accent/30 bg-accent-soft px-3 py-1.5 text-accent">
            Score lead intent
          </span>
          <span className="text-subtle">→</span>
          <span className="rounded-lg border border-border bg-surface px-3 py-1.5 text-foreground">
            Notify #growth in Slack
          </span>
          <span className="text-subtle">→</span>
          <span className="rounded-lg border border-border bg-surface px-3 py-1.5 text-foreground">
            Start onboarding sequence
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        brandName={siteConfig.name}
        links={siteConfig.navLinks}
        loginLabel="Sign in"
        loginHref="#pricing"
        ctaLabel="Start free trial"
        ctaHref="#get-started"
      />

      <main className="flex-1">
        <Hero
          badge={siteConfig.hero.badge}
          headline={siteConfig.hero.headline}
          subheadline={siteConfig.hero.subheadline}
          primaryCta={siteConfig.hero.primaryCta}
          secondaryCta={siteConfig.hero.secondaryCta}
          note={siteConfig.hero.note}
          visual={<DashboardPreview />}
        />

        <LogoCloud
          label="Trusted by fast-moving product teams"
          logos={siteConfig.logos}
        />

        <FeatureBento
          eyebrow="Platform"
          title="Everything you need to launch and scale faster"
          description="Replace five disconnected growth tools with one clean operating layer designed for high-velocity SaaS teams."
          features={featureItems}
        />

        <MetricsStrip metrics={siteConfig.metrics} />

        <Pricing
          eyebrow="Pricing"
          title="Simple pricing that grows with your product"
          description="Start free while you validate. Upgrade smoothly as your team, traffic, and revenue expand."
          tiers={siteConfig.pricing}
        />

        <Testimonials
          eyebrow="Customer stories"
          title="Built for teams who measure every launch"
          description="Founders, product leads, and engineers rely on LaunchKit to turn releases into compounding growth."
          items={siteConfig.testimonials}
        />

        <Faq
          eyebrow="FAQ"
          title="Common questions, straight answers"
          description="Everything you need to know about setup, billing, integrations, and migrating from your existing stack."
          items={siteConfig.faqs}
        />

        <CtaBanner
          headline={siteConfig.cta.headline}
          description={siteConfig.cta.description}
          primaryCta={siteConfig.cta.primaryCta}
          secondaryCta={siteConfig.cta.secondaryCta}
        />
      </main>

      <Footer
        brandName={siteConfig.name}
        tagline={siteConfig.tagline}
        columns={siteConfig.footerColumns}
        copyright={`© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`}
      />

      {/* Subtle status badge anchor for screen reader completeness */}
      <span className="sr-only">
        <Activity aria-hidden="true" />
      </span>
    </div>
  );
}
