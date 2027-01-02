export const siteConfig = {
  name: "LaunchKit",
  tagline:
    "The unified revenue, activation, and launch platform built for ambitious SaaS teams.",
  seo: {
    title: "LaunchKit — Ship, measure, and grow your SaaS faster",
    description:
      "A conversion-focused Next.js & Tailwind SaaS template featuring bento features, interactive pricing, dark mode, testimonials, and clean buyer-ready configuration.",
    url: "https://launchkit.example.com",
  },
  navLinks: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Customers", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    badge: "LaunchKit 2.0 is live",
    headline: "Turn every product launch into predictable growth",
    subheadline:
      "Track activations, automate billing workflows, and ship enterprise-ready SaaS experiences in a fraction of the time — all from one lightweight platform.",
    primaryCta: { label: "Start 14-day free trial", href: "#pricing" },
    secondaryCta: { label: "Explore features", href: "#features" },
    note: "No credit card required · Deploy in under 5 minutes · Cancel anytime",
  },
  logos: [
    "Northstar",
    "Fieldwork",
    "Kite Labs",
    "Cinder",
    "Parallel",
    "Meridian",
  ],
  metrics: [
    { value: "4,200+", label: "SaaS teams", detail: "Launching across 42 countries" },
    { value: "99.98%", label: "Uptime SLA", detail: "Global edge redundancy" },
    { value: "38%", label: "Faster activation", detail: "Median lift in 30 days" },
    { value: "12 ms", label: "Median latency", detail: "Across 35+ regions" },
  ],
  pricing: [
    {
      name: "Starter",
      description: "For solo founders and early product launches.",
      monthlyPrice: "$29",
      annualPrice: "$23",
      ctaLabel: "Start Starter trial",
      ctaHref: "#get-started",
      features: [
        "Up to 3 team workspaces",
        "Real-time revenue dashboard",
        "Email & Slack launch alerts",
        "Community support",
      ],
    },
    {
      name: "Scale",
      description: "For growing SaaS teams optimizing conversion.",
      monthlyPrice: "$79",
      annualPrice: "$63",
      ctaLabel: "Start Scale trial",
      ctaHref: "#get-started",
      highlighted: true,
      badge: "Most popular",
      features: [
        "Unlimited workspaces & seats",
        "Automated onboarding workflows",
        "Usage & seat-based billing sync",
        "Custom domains & white-label reports",
        "Priority email & chat support",
      ],
    },
    {
      name: "Enterprise",
      description: "For multi-product orgs with strict security needs.",
      monthlyPrice: "$199",
      annualPrice: "$159",
      ctaLabel: "Contact sales",
      ctaHref: "#get-started",
      features: [
        "SAML SSO & granular RBAC",
        "Dedicated region deployment",
        "SOC 2 audit exports & SLA",
        "Solutions engineer onboarding",
      ],
    },
  ],
  testimonials: [
    {
      quote:
        "We replaced three messy dashboards with LaunchKit in a single afternoon. Our team finally agrees on activation and expansion numbers.",
      author: "Maya Patel",
      role: "Head of Product",
      company: "Northstar Labs",
      initials: "MP",
    },
    {
      quote:
        "Our last major feature release drove 41% more trial-to-paid upgrades simply because sales saw intent signals the moment teams activated.",
      author: "Daniel Okafor",
      role: "Co-founder & CEO",
      company: "Fieldwork AI",
      initials: "DO",
    },
    {
      quote:
        "Clean UI, zero bloat, and an integration layer our engineers actually enjoy working with. It saved us at least six weeks of internal tooling.",
      author: "Hannah Lindholm",
      role: "VP Engineering",
      company: "Kite Commerce",
      initials: "HL",
    },
  ],
  faqs: [
    {
      question: "How long does it take to set up LaunchKit?",
      answer:
        "Most teams connect their product events and deploy their first live dashboard in under 15 minutes using our drop-in snippet and webhook guide.",
    },
    {
      question: "Can I switch plans or cancel anytime?",
      answer:
        "Yes. Upgrade, downgrade, or cancel directly from your workspace settings with no hidden fees or long-term lock-in.",
    },
    {
      question: "Does it support both light and dark modes?",
      answer:
        "Yes. LaunchKit ships with automatic system theme detection plus a persistent light/dark toggle powered by clean CSS design tokens.",
    },
    {
      question: "Can I deploy this as a static HTML site?",
      answer:
        "Absolutely. Every build outputs both a standalone Next.js source project and a fast static HTML export ready for Netlify, Vercel, Cloudflare Pages, or any static host.",
    },
  ],
  cta: {
    headline: "Ready to ship your next launch with clarity?",
    description:
      "Start your free 14-day trial today and give your product, growth, and engineering teams a single source of truth.",
    primaryCta: { label: "Start free trial", href: "#pricing" },
    secondaryCta: { label: "Read the FAQ", href: "#faq" },
  },
  footerColumns: [
    {
      heading: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Customer stories", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Documentation", href: "#features" },
        { label: "Changelog", href: "#features" },
        { label: "API Reference", href: "#features" },
        { label: "Status", href: "#get-started" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "#testimonials" },
        { label: "Security", href: "#faq" },
        { label: "Contact", href: "#get-started" },
      ],
    },
  ],
};
