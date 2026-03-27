import { Link } from "react-router-dom";
import { Sparkles, Palette, QrCode, Globe, ArrowRight } from "lucide-react";

// Hero Section
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container relative px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-6 animate-fade-up">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Branding Tools</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground mb-6 animate-fade-up stagger-1">
            BrandForge — AI-Powered{" "}
            <span className="text-gradient">Branding & Marketing</span>{" "}
            for Modern Businesses
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up stagger-2">
            Create stunning logos, generate QR codes, build portfolio websites,
            and craft engaging social media content — all powered by AI.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-up stagger-3">
            <Link
              to="/logo-generator"
              className="flex items-center gap-2 px-6 py-3 text-white bg-gradient-primary rounded-lg shadow-warm hover:opacity-90 transition-opacity"
            >
              <Palette className="h-5 w-5" />
              Generate Logo
            </Link>

            <Link
              to="/qr-generator"
              className="flex items-center gap-2 px-6 py-3 text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors"
            >
              <QrCode className="h-5 w-5" />
              Create QR Code
            </Link>

            <Link
              to="/portfolio-generator"
              className="flex items-center gap-2 px-6 py-3 text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors"
            >
              <Globe className="h-5 w-5" />
              Build Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section
const features = [
  {
    icon: Palette,
    title: "AI Logo Generator",
    description:
      "Create unique, professional logos in seconds with our AI-powered design engine.",
    href: "/logo-generator",
    color: "text-coral",
    bgColor: "bg-coral/10",
  },
  {
    icon: QrCode,
    title: "QR Code Creator",
    description:
      "Generate custom QR codes with your branding and logo embedded seamlessly.",
    href: "/qr-generator",
    color: "text-orange",
    bgColor: "bg-orange/10",
  },
  {
    icon: Globe,
    title: "Portfolio Builder",
    description:
      "Build stunning one-page portfolio websites in minutes with guided forms.",
    href: "/portfolio-generator",
    color: "text-golden",
    bgColor: "bg-golden/10",
  },
];

function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Everything You Need to Build Your Brand
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful AI tools designed to help you create a cohesive brand
            identity and grow your online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.href}
              className={`group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 shadow-card hover:shadow-elevated transition-all duration-300 hover-lift animate-fade-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.bgColor} mb-4`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {feature.description}
              </p>
              <span className="inline-flex items-center text-sm font-medium text-primary">
                Get Started
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section
const steps = [
  {
    number: "01",
    title: "Describe Your Brand",
    description:
      "Tell us about your business, goals, and the style you're looking for.",
  },
  {
    number: "02",
    title: "AI Creates Options",
    description:
      "Our AI generates multiple professional designs tailored to your needs.",
  },
  {
    number: "03",
    title: "Customize & Download",
    description:
      "Fine-tune your favorites and download high-quality assets instantly.",
  },
];

function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to transform your brand identity with AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary text-white font-display font-bold text-xl mb-4 shadow-warm">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Main Landing Page
export default function Index() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
    </>
  );
}