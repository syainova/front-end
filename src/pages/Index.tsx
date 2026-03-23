import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import RotatingEarth from "@/components/ui/wireframe-dotted-globe";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarMarcus from "@/assets/avatar-marcus.jpg";
import avatarAisha from "@/assets/avatar-aisha.jpg";
import FadeInSection from "@/components/FadeInSection";
import heroBg from "@/assets/hero-bg.jpg"; // Keep for now or remove if unused elsewhere
import {
  Lightbulb, Brain, FileText, TrendingUp, BarChart3, ShieldCheck, ArrowRight, ArrowDown, Cpu,
  Target, Rocket, Check, Mail, Send, Phone, MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import React, { lazy, Suspense } from "react";

const Feature108 = lazy(() => import("@/components/ui/shadcnblocks-com-feature108").then(m => ({ default: m.Feature108 })));
const PricingContainer = lazy(() => import("@/components/ui/pricing-container").then(m => ({ default: m.PricingContainer })));
const ReCAPTCHA = lazy(() => import("react-google-recaptcha"));

const steps = [
  { iconSrc: "/Idea Input.png", title: "Idea Input", desc: "Users enter a startup idea, concept, or industry problem.", width: 50, height: 50 },
  { iconSrc: "/AI Innovation Engine.png", title: "AI Innovation Engine", desc: "AI analyzes trends, technologies, and market opportunities.", width: 50, height: 50 },
  { iconSrc: "/Startup Blueprint.png", title: "Startup Blueprint", desc: "The system generates structured product ideas, feature frameworks, and business models.", width: 50, height: 50 },
];

const features = [
  { icon: Brain, title: "AI Startup Idea Generator", desc: "Generate validated startup concepts from raw ideas." },
  { icon: FileText, title: "Product Roadmap Builder", desc: "Build structured development roadmaps automatically." },
  { icon: BarChart3, title: "Business Model Generator", desc: "Create comprehensive business model frameworks." },
  { icon: TrendingUp, title: "Market Opportunity Analyzer", desc: "Discover trends and market signals with AI." },
  { icon: Lightbulb, title: "Innovation Dashboard", desc: "Command center for your innovation pipeline." },
  { icon: ShieldCheck, title: "Startup Concept Validator", desc: "Validate and stress-test your startup concepts." },
];

const pipelineSteps = [
  { label: "Idea Input", desc: "Raw concept, industry problem, or technology trend." },
  { label: "AI Trend Analysis", desc: "Cross-references emerging trends, technologies, and markets." },
  { label: "Market Signal Processing", desc: "Identifies demand signals and competitive landscape." },
  { label: "Product Idea Generation", desc: "Generates structured product concepts and features." },
  { label: "Business Model Structuring", desc: "Creates revenue models, go-to-market strategies." },
  { label: "Startup Blueprint Output", desc: "Delivers complete startup blueprint with roadmap." },
];




const aboutSections = [
  { iconSrc: "/mission.png", title: "Our Mission", text: "Founded on May 30, 2023, by Joseph Rendez, Syainova was created to simplify the process of turning ideas into structured startup opportunities. Innovation is often limited by the complexity of research, planning, and validation. Our goal is to remove these barriers by providing an intelligent platform that helps innovators move from concept to structured opportunity faster." },
  { iconSrc: "/The Innovation Philosophy.png", title: "The Innovation Philosophy", text: "Innovation is not just about generating ideas—it is about structuring them into meaningful opportunities. Syainova focuses on turning inspiration into actionable innovation frameworks that support real product development." },
  { iconSrc: "/vision.png", title: "Our Vision", text: "We envision a future where anyone with an idea can transform it into a viable startup concept using intelligent technology. Syainova aims to become a global innovation platform that empowers creators, entrepreneurs, and organizations to explore opportunities, structure ideas, and build the next generation of startups." },
];

const DASHBOARD_URL = "https://app.syainova.com";

const Index = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showRecaptcha, setShowRecaptcha] = useState(false);
  const contactRef = React.useRef<HTMLDivElement>(null);
  const [state, handleSubmit] = useForm("mrbegrrk");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowRecaptcha(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (contactRef.current) observer.observe(contactRef.current);
    return () => observer.disconnect();
  }, []);

  if (state.succeeded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="bg-card border-4 border-foreground rounded-2xl p-12 text-center shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] max-w-lg w-full">
          <div className="w-20 h-20 rounded-full bg-primary border-4 border-foreground flex items-center justify-center mx-auto mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
            <Check size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-black text-foreground uppercase tracking-tight mb-4">Message Sent!</h2>
          <p className="text-muted-foreground font-medium mb-8">Thank you for reaching out. Our team will get back to you inside 24 hours.</p>
          <Button variant="hero" onClick={() => window.location.reload()} className="w-full py-6 font-black uppercase tracking-widest border-3 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
            Back to Homepage
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section id="home" className="relative text-secondary-foreground overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/hero-bg.jpg"
            alt="AI innovation engineer workspace background with neon accents"
            className="w-full h-full object-cover"
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-secondary/85" />
        </div>
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-30 flex items-center justify-center lg:justify-end lg:-mr-48 overflow-hidden pointer-events-none">
          <RotatingEarth width={1000} height={1000} className="scale-150 lg:scale-100" />
        </div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <FadeInSection>
            <div className="max-w-3xl">
              <div className="flex flex-col items-start gap-6">
                <Badge variant="outline" className="border-2 border-primary/50 bg-secondary/50 backdrop-blur-md shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] px-4 py-1 text-sm font-bold uppercase tracking-wider text-secondary-foreground">
                  AI-Powered Innovation Platform
                </Badge>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-4 text-secondary-foreground
                  bg-secondary/40 backdrop-blur-sm px-8 py-6 rounded-2xl border-4 border-primary/30
                  shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)] inline-block">
                  The First <span className="text-primary-bright glow-text">AI-Powered</span> <br className="hidden md:block" /> Innovation Builder for Startup Ideas
                </h1>

                <p className="text-lg md:text-xl text-secondary-foreground/80 font-medium mb-10 max-w-2xl leading-relaxed">
                  Syainova   V2.1 is an advanced innovation platform designed for entrepreneurs, creators, and product builders who want to transform inspiration into actionable startup blueprints. Using AI-driven market analysis, trend discovery, and product structuring tools.
                </p>

                <div className="flex flex-wrap gap-6">
                  <Button variant="hero" size="xl" className="py-7 px-8 text-base font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)] border-2 border-foreground/20" asChild>
                    <Link to="/product">Start Innovation <ArrowRight size={20} className="ml-2" /></Link>
                  </Button>
                  <Button variant="hero-outline" size="xl" className="py-7 px-8 text-base font-black uppercase tracking-widest bg-secondary/20 backdrop-blur-sm border-2 border-primary/30 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)] transition-all" asChild>
                    <a href="#features">Explore the AI Innovation </a>
                  </Button>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{
          backgroundImage: "linear-gradient(90deg, var(--foreground) 1px, transparent 1px), linear-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="flex flex-col items-center text-center mb-16">
              <Badge variant="outline" className="border-2 border-foreground bg-card shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] px-4 py-1 text-sm font-bold uppercase tracking-wider mb-6">
                Process
              </Badge>
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 
                bg-card px-8 py-4 rounded-xl border-4 border-foreground
                shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                Innovation Pipeline
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto font-medium mt-4">Three steps from raw idea to structured startup blueprint.</p>
            </div>
          </FadeInSection>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="bg-card border-4 border-foreground rounded-2xl p-8 text-center shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[14px_14px_0px_0px_rgba(0,0,0,0.15)] transition-all h-full flex flex-col items-center">
                  <div className="w-20 h-20 rounded-2xl bg-primary border-3 border-foreground flex items-center justify-center mb-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] overflow-hidden">
                    <img
                      src={step.iconSrc}
                      alt={`${step.title} illustration`}
                      className="w-[50px] h-[50px] object-contain"
                      loading="lazy"
                      width={step.width}
                      height={step.height}
                    />
                  </div>
                  <div className="inline-block px-3 py-1 bg-secondary-foreground rounded-lg border-2 border-foreground mb-4">
                    <div className="text-xs font-black tracking-widest uppercase text-white">Step {i + 1}</div>
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-foreground uppercase tracking-tight">{step.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{step.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center">Loading Features...</div>}>
        <Feature108
          badge="Core Features"
          heading="Everything You Need to Build"
          description="Go from raw idea to structured startup concept with our integrated toolset."
          showButton={false}
          tabs={[
            {
              value: "idea-gen",
              icon: <img src="/core features.png" alt="Idea Generator Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Idea Generator",
              content: {
                badge: "Creation",
                title: "AI Startup Idea Generator",
                description: "Generate validated startup concepts from raw ideas using multi-dimensional analysis.",
                buttonText: "",
                imageSrc: "/features img.png",
                imageAlt: "Idea Generation",
              },
            },
            {
              value: "roadmap",
              icon: <img src="/core features (1).png" alt="Roadmap Builder Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Roadmap Builder",
              content: {
                badge: "Strategy",
                title: "Product Roadmap Builder",
                description: "Build structured development roadmaps automatically from your project blueprints.",
                buttonText: "",
                imageSrc: "/features img (1).png",
                imageAlt: "Roadmap Building",
              },
            },
            {
              value: "business",
              icon: <img src="/core features (2).png" alt="Model Generator Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Model Generator",
              content: {
                badge: "Monetization",
                title: "Business Model Generator",
                description: "Create comprehensive business model frameworks centered on real-world demand.",
                buttonText: "",
                imageSrc: "/features img (2).png",
                imageAlt: "Business Modeling",
              },
            },
            {
              value: "market",
              icon: <img src="/core features (3).png" alt="Market Analyzer Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Market Analyzer",
              content: {
                badge: "Intelligence",
                title: "Market Opportunity Analyzer",
                description: "Discover trends and market signals with AI to validate your concepts.",
                buttonText: "",
                imageSrc: "/features img (3).png",
                imageAlt: "Market Analysis",
              },
            },
            {
              value: "dashboard",
              icon: <img src="/core features (4).png" alt="Innovation Dashboard Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Innovation Dashboard",
              content: {
                badge: "Control",
                title: "Innovation Dashboard",
                description: "Command center for your innovation pipeline, tracking every concept from start to finish.",
                buttonText: "",
                imageSrc: "/features img (4).png",
                imageAlt: "Dashboard View",
              },
            },
            {
              value: "validator",
              icon: <img src="/core features (5).png" alt="Concept Validator Icon" className="w-7 h-auto object-contain shrink-0 brightness-0" width={28} height={28} />,
              label: "Concept Validator",
              content: {
                badge: "Validation",
                title: "Startup Concept Validator",
                description: "Validate and stress-test your startup concepts before committing resources.",
                buttonText: "",
                imageSrc: "/features img (5).png",
                imageAlt: "Concept Validation",
              },
            },
          ]}
        />
      </Suspense>

      {/* Innovation Engine */}
      <section id="innovation-engine" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, var(--foreground) 1px, transparent 0)",
          backgroundSize: "40px 40px"
        }} />

        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <Badge variant="outline" className="border-2 border-foreground bg-card shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] px-4 py-1 text-sm font-bold uppercase tracking-wider mb-6">
                  Architecture
                </Badge>
                <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 
                  bg-card px-8 py-4 rounded-xl border-4 border-foreground
                  shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                  Innovation Engine
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto font-medium mt-4">
                  A multi-stage AI pipeline that transforms raw ideas into structured startup blueprints.
                </p>
              </motion.div>
            </div>
          </FadeInSection>

          <div className="max-w-3xl mx-auto space-y-6">
            {pipelineSteps.map((step, i) => (
              <div key={i} className="relative">
                {i < pipelineSteps.length - 1 && (
                  <div className="absolute left-6 top-16 bottom-0 w-1 border-r-4 border-dotted border-foreground flex items-center justify-center z-0 opacity-20" />
                )}
                <FadeInSection delay={i * 100}>
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="bg-card border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.15)] transition-all relative z-10"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 rounded-xl bg-primary border-3 border-foreground flex items-center justify-center flex-shrink-0 text-white font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-black text-xl mb-2 text-foreground uppercase tracking-tight">{step.label}</h3>
                        <p className="text-muted-foreground font-medium">{step.desc}</p>
                      </div>
                      <div className="hidden sm:block opacity-20">
                        <ArrowRight size={24} width={24} height={24} aria-label="Next step" className="text-foreground rotate-45" />
                      </div>
                    </div>
                  </motion.div>
                </FadeInSection>
              </div>
            ))}

            <FadeInSection>
              <div className="mt-16 bg-secondary rounded-2xl p-8 text-center border-4 border-foreground shadow-[10px_10px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="flex items-center justify-center gap-4 font-black text-xl uppercase tracking-[0.2em] text-primary-bright">
                  <Cpu size={32} width={32} height={32} aria-label="CPU icon" className="animate-pulse text-primary-bright" />
                  <span className="glow-text">GPU-Accelerated AI Architecture</span>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center">Loading Pricing...</div>}>
        <PricingContainer
          title="Pricing"
          plans={[
            {
              name: "Starter",
              monthlyPrice: 0,
              yearlyPrice: 0,
              description: "Get started with basic innovation tools.",
              features: ["Free idea generation", "Basic innovation insights", "Limited idea processing"],
              isPopular: false,
              accent: "bg-sage-600",
              priceLabel: "Free",
              buttonLink: "/product",
              buttonText: "Start Building for Free",
              ariaLabel: "Get started for free with the Starter plan"
            },
            {
              name: "Pro",
              monthlyPrice: 49,
              yearlyPrice: 490,
              description: "Full access to the innovation engine.",
              features: ["Full innovation engine", "Product roadmap generator", "Market opportunity analysis", "Startup blueprint builder"],
              isPopular: true,
              accent: "bg-primary",
              buttonLink: "https://buy.stripe.com/test_14AdRagCx6ba0DE9ugao800",
              buttonText: "Join Pro Innovation Lab",
              ariaLabel: "Join the Pro Innovation Lab for forty-nine dollars per month"
            },
            {
              name: "Enterprise",
              monthlyPrice: 0,
              yearlyPrice: 0,
              description: "Team workspaces and advanced analytics.",
              features: ["Team innovation workspace", "Advanced analytics", "Enterprise startup labs", "API integration"],
              isPopular: false,
              accent: "bg-secondary-foreground",
              priceLabel: "Custom",
              buttonLink: "#contact",
              buttonText: "Book Sales Strategy",
              ariaLabel: "Contact sales to discuss Enterprise solutions"
            }
          ]}
        />
      </Suspense>

      {/* Testimonials */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{
          backgroundImage: "linear-gradient(45deg, var(--foreground) 1px, transparent 1px), linear-gradient(-45deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="flex flex-col items-center text-center mb-16">
              <Badge variant="outline" className="border-2 border-foreground bg-card shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] px-4 py-1 text-sm font-bold uppercase tracking-wider mb-6">
                Testimonials
              </Badge>
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 
                bg-card px-8 py-4 rounded-xl border-4 border-foreground
                shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                Voices From The Innovation Community
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto font-medium mt-4">Builders reveal how Syainova accelerates startup creation.</p>
            </div>
          </FadeInSection>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Daniel Mercer", role: "Startup Founder & Product Innovator", quote: "Syainova completely changed how I approach early-stage ideas. Instead of spending weeks researching markets and structuring concepts, the platform helped me generate a clear startup blueprint within minutes. The AI innovation engine provided structured insights that allowed me to visualize the product roadmap and business model instantly.", avatar: avatarMarcus },
              { name: "Aisha Rahman", role: "Senior Product Development Strategist", quote: "As someone who works on product concepts regularly, Syainova has become an essential tool in my workflow. The platform doesn’t just generate ideas, it structures them into meaningful product frameworks. It’s like having an AI innovation strategist helping analyze opportunities and map out product development paths.", avatar: avatarAisha },
              { name: "Lucas Bennett", role: "Innovation Research Consultant", quote: "One of the biggest challenges in innovation is validating whether an idea has real market potential. Syainova provides intelligent insights that help evaluate opportunities quickly. The structured startup models and market analysis features make it significantly easier to explore viable business concepts.", avatar: avatarSarah },
            ].map((t, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="bg-card border-4 border-foreground rounded-2xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.15)] transition-all h-full flex flex-col">
                  <div className="text-primary text-4xl font-black mb-4">"</div>
                  <p className="text-muted-foreground font-medium leading-relaxed flex-1 mb-8 italic">
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={t.avatar} alt={`Customer testimonial from ${t.name}`} className="w-14 h-14 rounded-full object-cover border-3 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]" width={56} height={56} loading="lazy" />
                    <div>
                      <div className="font-black text-foreground text-sm uppercase tracking-tight">{t.name}</div>
                      <div className="text-xs font-bold text-primary uppercase">{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{
          backgroundImage: "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="flex flex-col items-center text-center mb-16">
              <Badge variant="outline" className="border-2 border-foreground bg-card shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] px-4 py-1 text-sm font-bold uppercase tracking-wider mb-6">
                Our Story
              </Badge>
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 
                bg-card px-8 py-4 rounded-xl border-4 border-foreground
                shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                About Syainova
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-medium mt-4">The AI innovation platform transforming how startups are built.</p>
            </div>
          </FadeInSection>
          <div className="max-w-4xl mx-auto space-y-8">
            {aboutSections.map((s, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="bg-card border-4 border-foreground rounded-2xl p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.15)] transition-all flex flex-col md:flex-row items-start gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border-3 border-foreground flex items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] overflow-hidden">
                    <img src={s.iconSrc} alt={`${s.title} illustration`} className="w-[40px] h-[40px] object-contain" width={40} height={40} loading="lazy" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-foreground uppercase tracking-tight mb-4">{s.title}</h3>
                    <p className="text-muted-foreground font-medium leading-relaxed text-lg">{s.text}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pt-32 pb-24 bg-background relative overflow-x-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, var(--foreground) 1px, transparent 0)",
          backgroundSize: "30px 30px"
        }} />
        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="flex flex-col items-center text-center mb-16">
              <Badge variant="outline" className="border-2 border-foreground bg-card shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] px-4 py-1 text-sm font-bold uppercase tracking-wider mb-6">
                Get in Touch
              </Badge>
              <h2 className="text-2xl xs:text-3xl md:text-5xl font-black text-foreground mb-4 
                bg-card px-4 md:px-8 py-4 rounded-xl border-4 border-foreground
                shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] leading-tight max-w-[90vw]">
                Let’s Build Innovation Together
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto font-medium mt-4 px-2 text-sm md:text-base">Our team is ready to help you discover how AI-powered innovation tools can accelerate your startup development journey.</p>
            </div>
          </FadeInSection>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 max-w-7xl mx-auto" ref={contactRef}>
            {/* Contact Info & Map */}
            <FadeInSection delay={100}>
              <div className="space-y-8 h-full">
                <div className="bg-card border-4 border-foreground rounded-2xl p-5 xs:p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] space-y-8">
                  <h3 className="text-lg md:text-2xl font-black text-foreground uppercase tracking-tight mb-8">Contact Information</h3>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3 md:gap-6 group">
                      <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary border-2 md:border-3 border-foreground flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] group-hover:bg-primary/90 transition-colors">
                        <Phone size={20} width={20} height={20} aria-label="Phone icon" className="text-white md:hidden" />
                        <Phone size={28} width={28} height={28} aria-label="Phone icon" className="text-white hidden md:block" />
                      </div>
                      <div>
                        <div className="font-black text-foreground uppercase text-[10px] md:text-sm tracking-widest">Phone</div>
                        <p className="text-muted-foreground font-bold text-base md:text-lg">+1 323-662-8685</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-6 group">
                      <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-secondary-foreground border-2 md:border-3 border-foreground flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] group-hover:bg-secondary-foreground/90 transition-colors">
                        <Mail size={20} width={20} height={20} aria-label="Mail icon" className="text-white md:hidden" />
                        <Mail size={28} width={28} height={28} aria-label="Mail icon" className="text-white hidden md:block" />
                      </div>
                      <div>
                        <div className="font-black text-foreground uppercase text-[10px] md:text-sm tracking-widest">Email</div>
                        <a href="mailto:contact@syainova.com" className="text-muted-foreground font-bold text-base md:text-lg hover:text-primary transition-colors">contact@syainova.com</a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-6 group">
                      <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary/20 border-2 md:border-3 border-foreground flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] group-hover:bg-primary/30 transition-colors">
                        <MapPin size={20} width={20} height={20} aria-label="Map pin icon" className="text-primary md:hidden" />
                        <MapPin size={28} width={28} height={28} aria-label="Map pin icon" className="text-primary hidden md:block" />
                      </div>
                      <div>
                        <div className="font-black text-foreground uppercase text-[10px] md:text-sm tracking-widest">Location</div>
                        <p className="text-muted-foreground font-bold text-base md:text-sm md:text-lg leading-tight break-words max-w-[200px] md:max-w-none">3115 Los Feliz Blvd, Los Angeles, CA 90039, United States</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Integration */}
                <div className="bg-card border-4 border-foreground rounded-2xl overflow-hidden h-[350px] relative shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.468204648356!2d-118.26189562419075!3d34.12154447313361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c0989f626245%3A0xe7268579fc26aa35!2s3115%20Los%20Feliz%20Blvd%2C%20Los%20Angeles%2C%20CA%2090039!5e0!3m2!1sen!2sus!4v1710321234567!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Syainova Office Location"
                    className="opacity-70 grayscale hover:grayscale-0 transition-all duration-500"
                  ></iframe>
                </div>
              </div>
            </FadeInSection>

            {/* Contact Form */}
            <FadeInSection delay={200}>
              <div className="bg-card border-4 border-foreground rounded-2xl p-5 xs:p-6 md:p-10 h-full shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
                <h3 className="text-lg md:text-3xl font-black text-foreground uppercase tracking-tight mb-8">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-black uppercase tracking-widest mb-2">Name</label>
                    <input id="name" name="name" type="text" required
                      className="w-full px-5 py-4 rounded-xl border-3 border-foreground bg-background text-foreground text-base focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                      placeholder="Your Name" />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="text-destructive text-xs font-bold mt-2 uppercase tracking-wide" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-black uppercase tracking-widest mb-2">Email</label>
                    <input id="email" name="email" type="email" required
                      className="w-full px-5 py-4 rounded-xl border-3 border-foreground bg-background text-foreground text-base focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                      placeholder="your.email@example.com" />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="text-destructive text-xs font-bold mt-2 uppercase tracking-wide" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-black uppercase tracking-widest mb-2">Message</label>
                    <textarea id="message" name="message" required rows={5}
                      className="w-full px-5 py-4 rounded-xl border-3 border-foreground bg-background text-foreground text-base focus:outline-none focus:ring-4 focus:ring-primary/20 resize-none transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)]"
                      placeholder="How can we help you?" />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-destructive text-xs font-bold mt-2 uppercase tracking-wide" />
                  </div>
                  <div className="flex justify-center py-2 bg-background border-3 border-foreground rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] overflow-hidden">
                    <div className="scale-[0.85] xs:scale-95 origin-center min-h-[78px]">
                      {showRecaptcha && (
                        <Suspense fallback={<div className="h-[78px] w-[304px] bg-muted animate-pulse rounded-lg" />}>
                          <ReCAPTCHA
                            sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                          />
                        </Suspense>
                      )}
                    </div>
                  </div>
                  <Button variant="hero" size="xl" className="w-full py-8 text-lg font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] border-3 border-foreground disabled:opacity-50 disabled:cursor-not-allowed" type="submit" disabled={state.submitting}>
                    {state.submitting ? "Sending..." : "Send Message"} <Send size={20} width={20} height={20} aria-label="Send message" className="ml-3" />
                  </Button>
                </form>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <FadeInSection>
            <div className="max-w-4xl mx-auto bg-secondary/40 backdrop-blur-md border-4 border-primary/20 rounded-3xl p-8 md:p-16 text-center shadow-[16px_16px_0px_0px_rgba(0,0,0,0.3)]">
              <Badge variant="outline" className="border-2 border-primary/50 bg-secondary/80 px-4 py-1 text-sm font-bold uppercase tracking-wider mb-8 text-primary-bright">
                Final Call
              </Badge>

              <h2 className="text-3xl md:text-5xl font-black text-secondary-foreground mb-8 leading-tight">
                Ready to Build Your <br />
                <span className="bg-primary text-white px-4 py-1 inline-block -rotate-1 border-3 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">Next Big Idea?</span>
              </h2>

              <p className="text-secondary-foreground/70 text-lg md:text-xl font-medium max-w-xl mx-auto mb-12 leading-relaxed">
                Join innovators using Syainova to transform concepts into actionable startup blueprints.
              </p>

              <Button variant="hero" size="xl" className="w-full md:w-auto py-5 md:py-7 px-6 md:px-10 text-base md:text-lg font-black uppercase tracking-widest shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] border-2 border-foreground/20 hover:translate-x-1 hover:translate-y-1 transition-all" asChild>
                <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer">
                  Start Building Now <ArrowRight size={24} className="ml-2" />
                </a>
              </Button>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default Index;
