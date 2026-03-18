"use client";

import { ArrowRight, BarChart3, BadgeCheck, MessageSquareText, Zap } from "lucide-react";
import { MotionDiv, MotionSection } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { AnimatedBlobs } from "@/components/effects/animated-blobs";
import { FloatParallax } from "@/components/effects/float-parallax";
import { Reveal } from "@/components/animations/reveal";
import { TiltCard } from "@/components/animations/tilt-card";
import { stagger } from "@/components/animations/variants";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-white text-zinc-900">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.28]" />
      <AnimatedBlobs />

      <Navbar />

      <main className="relative mx-auto w-full max-w-6xl px-6">
        <MotionSection
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pt-12 pb-10 md:pt-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs text-zinc-600">
                <BadgeCheck className="h-3.5 w-3.5 text-zinc-900" />
                Production-ready CRM + Billing + Automation
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                A premium CRM for agencies that want predictable revenue.
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
                Close deals faster with a clean pipeline, WhatsApp follow-ups, subscriptions (Stripe + Razorpay),
                and an automation engine—built for Indian agencies.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="/login">
                  <Button size="lg">
                    Create your workspace <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#pricing">
                  <Button variant="secondary" size="lg">
                    View pricing
                  </Button>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                <span>7-day trial on paid plans</span>
                <span className="h-1 w-1 rounded-full bg-zinc-300" />
                <span>Cancel anytime</span>
                <span className="h-1 w-1 rounded-full bg-zinc-300" />
                <span>Secure cookie-based auth</span>
              </div>
            </div>

            <FloatParallax>
            <MotionDiv
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-b from-zinc-900/5 to-transparent blur-2xl" />
              <TiltCard className="rounded-2xl">
                <Card className="relative overflow-hidden border-zinc-900/10">
                  <div className="pointer-events-none absolute inset-0 rounded-2xl [background:linear-gradient(120deg,rgba(99,102,241,0.14),transparent_40%,rgba(16,185,129,0.10))]" />
                  <CardHeader>
                    <div className="text-sm font-semibold">Automation panel</div>
                    <div className="mt-1 text-sm text-zinc-600">
                      Leads → Deals → Revenue, with step-based automations.
                    </div>
                  </CardHeader>
                  <CardContent>
                    <motion.div
                      variants={stagger(0.08, 0.08)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="grid gap-3"
                    >
                      <motion.div variants={{ hidden: { opacity: 0, x: 14 }, show: { opacity: 1, x: 0, transition: { duration: 0.5 } } }}>
                        <MiniRow icon={<MessageSquareText className="h-4 w-4" />} title="WhatsApp follow-ups" desc="Trigger messages when a lead is added." />
                      </motion.div>
                      <motion.div variants={{ hidden: { opacity: 0, x: 14 }, show: { opacity: 1, x: 0, transition: { duration: 0.5 } } }}>
                        <MiniRow icon={<BarChart3 className="h-4 w-4" />} title="Revenue analytics" desc="Track successful payments from webhooks." />
                      </motion.div>
                      <motion.div variants={{ hidden: { opacity: 0, x: 14 }, show: { opacity: 1, x: 0, transition: { duration: 0.5 } } }}>
                        <MiniRow icon={<Zap className="h-4 w-4" />} title="Automation rules" desc="IF this then that for sales ops." />
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-6 rounded-2xl border bg-zinc-50 p-4"
                    >
                      <div className="text-xs font-medium text-zinc-600">Example automation</div>
                      <div className="mt-2 text-sm text-zinc-800">
                        IF <span className="font-semibold">lead_added</span> → send WhatsApp
                      </div>
                      <div className="mt-1 text-sm text-zinc-800">
                        IF <span className="font-semibold">payment_success</span> → upgrade plan
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </TiltCard>
            </MotionDiv>
            </FloatParallax>
          </div>
        </MotionSection>

        <section id="features" className="py-12 md:py-16">
          <div className="flex flex-col gap-2">
            <div className="text-sm font-medium text-zinc-600">What you get</div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Built for performance, security, and daily use
            </h2>
          </div>

          <motion.div
            variants={stagger(0.08, 0.04)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -120px 0px" }}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="CRM pipeline"
                desc="Leads, clients, deals, and an activity timeline—per workspace."
                icon={<BadgeCheck className="h-4 w-4" />}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="WhatsApp automation"
                desc="Twilio integration with rule-based triggers and throttling-friendly architecture."
                icon={<MessageSquareText className="h-4 w-4" />}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="Subscriptions"
                desc="Stripe + Razorpay checkout with webhook-driven subscription status."
                icon={<Zap className="h-4 w-4" />}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="Secure auth"
                desc="JWT + refresh rotation in HttpOnly cookies (no localStorage tokens)."
                icon={<BadgeCheck className="h-4 w-4" />}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="Automation engine"
                desc="IFTTT rules with execution logs and audit-style visibility."
                icon={<Zap className="h-4 w-4" />}
              />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <FeatureCard
                title="Analytics-ready"
                desc="Revenue tracking + conversion metrics (Recharts-ready layer)."
                icon={<BarChart3 className="h-4 w-4" />}
              />
            </motion.div>
          </motion.div>
        </section>

        <section id="pricing" className="py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-zinc-600">Pricing</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Plans that scale from solo to agency
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Upgrade anytime. 7-day trial on paid plans.
              </p>
            </div>
          </div>

          <motion.div
            variants={stagger(0.08, 0.05)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -120px 0px" }}
            className="mt-8 grid gap-4 lg:grid-cols-4"
          >
            {(
              [
                {
                  name: "Free",
                  price: "₹0",
                  tagline: "For trying it out",
                  highlight: false,
                  bullets: ["1 user", "50 leads", "Basic CRM"]
                },
                {
                  name: "Starter",
                  price: "₹499/mo",
                  tagline: "For solo operators",
                  highlight: true,
                  bullets: ["3 team members", "1,000 leads", "WhatsApp automation"]
                },
                {
                  name: "Pro",
                  price: "₹1499/mo",
                  tagline: "For growing teams",
                  highlight: false,
                  bullets: ["10 team members", "10,000 leads", "AI chatbot"]
                },
                {
                  name: "Agency",
                  price: "₹4999/mo",
                  tagline: "For agencies at scale",
                  highlight: false,
                  bullets: ["50 team members", "100,000 leads", "Advanced automation"]
                }
              ] as const
            ).map((tier) => (
              <motion.div
                key={tier.name}
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
              >
                <TiltCard className="rounded-2xl transition-transform hover:scale-[1.01]">
                  <Card
                    className={
                      tier.highlight
                        ? "border-zinc-900/20 shadow-sm relative"
                        : "relative"
                    }
                  >
                    {tier.highlight ? (
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute -inset-px rounded-2xl"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(99,102,241,0.55), rgba(16,185,129,0.38), rgba(244,63,94,0.38))",
                          filter: "blur(10px)",
                          opacity: 0.35
                        }}
                        animate={{ opacity: [0.2, 0.45, 0.2] }}
                        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                    ) : null}
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold">{tier.name}</div>
                        {tier.highlight ? (
                          <span className="rounded-full bg-zinc-900 px-2 py-1 text-[10px] font-semibold text-white">
                            Most popular
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-2 text-3xl font-semibold tracking-tight">{tier.price}</div>
                      <div className="mt-1 text-sm text-zinc-600">{tier.tagline}</div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-zinc-700">
                        {tier.bullets.map((b) => (
                          <li key={b} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <a href="/login" className="mt-6 block">
                        <Button className="w-full hover:scale-[1.03] hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)]" variant={tier.highlight ? "primary" : "secondary"}>
                          Get started
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="faq" className="py-12 md:py-16">
          <div className="rounded-3xl border bg-zinc-900 p-8 text-white md:p-10">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-tight">Ready to look like a serious SaaS?</h3>
              <p className="mt-2 text-sm text-zinc-200">
                A clean CRM, predictable follow-ups, and billing that just works. Designed to scale to ₹10L+/month.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="/login">
                  <Button className="bg-white text-zinc-900 hover:bg-zinc-100">
                    Create your workspace <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#features">
                  <Button variant="secondary" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                    Explore features
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative mx-auto w-full max-w-6xl px-6 py-10 text-sm text-zinc-500">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} ProAgency.</div>
          <div className="flex gap-4">
            <a className="hover:text-zinc-700" href="#pricing">
              Pricing
            </a>
            <a className="hover:text-zinc-700" href="/login">
              Sign in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  icon
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="group overflow-hidden border-zinc-900/10 bg-white/70 backdrop-blur">
      <CardHeader className="flex flex-row items-start gap-3">
        <motion.div
          whileHover={{ rotate: 6, y: -2 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border bg-zinc-50 text-zinc-900"
        >
          {icon}
        </motion.div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm text-zinc-600">{desc}</div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-200 to-transparent opacity-0 transition group-hover:opacity-100" />
      </CardContent>
    </Card>
  );
}

function MiniRow({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border bg-white p-4">
      <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-1 text-sm text-zinc-600">{desc}</div>
      </div>
    </div>
  );
}
