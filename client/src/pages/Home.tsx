import { useState } from "react";
import { useLocation } from "wouter";
import { brand } from "../lib/brand";
import ThemeToggle from "../components/layout/ThemeToggle";
import { FOUR_CONVICTIONS, SECTIONS, TOTAL_QUESTIONS } from "@shared/convictions";
import {
  Compass,
  ArrowRight,
  Heart,
  Handshake,
  TrendingUp,
  HelpCircle,
  Sparkles,
  BarChart3,
  Shield,
  Users,
} from "lucide-react";

const CONVICTION_ICONS: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  Handshake: <Handshake className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  HelpCircle: <HelpCircle className="w-6 h-6" />,
};

export default function Home() {
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);

  async function startNewSession() {
    setLoading(true);
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-owner-token":
            localStorage.getItem("owner_token") ||
            `cb_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
        },
        body: JSON.stringify({ projectName: "Chris Bot Scoping" }),
      });
      const session = await res.json();
      navigate(`/session/${session.id}`);
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-header bg-card/80 border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={brand.logos.dark}
              alt="BlueAlly"
              className="h-8 hidden dark:block"
            />
            <img
              src={brand.logos.dark}
              alt="BlueAlly"
              className="h-8 dark:hidden"
            />
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{ background: brand.gradients.hero }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Scoping Tool
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-gradient">Chris Bot</span>
              <br />
              <span className="text-foreground">Scoping Engine</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Every great AI starts with great questions. This tool gathers
              everything CelebalTech needs to build Chris Bot right.
            </p>

            <p className="text-sm text-muted-foreground mb-8">
              {SECTIONS.length} sections &middot; {TOTAL_QUESTIONS} questions
              &middot; Smart defaults &middot; Interactive calculations
            </p>

            <button
              onClick={startNewSession}
              disabled={loading}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl text-lg font-semibold btn-glow transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Starting..." : "Start Scoping Session"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Four Convictions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-primary mb-3">
            <Compass className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Compass Datacenters
            </span>
          </div>
          <h2 className="text-3xl font-bold mb-3">The Four Convictions</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Not just words. Deeply held beliefs about how people should
            collaborate and communicate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOUR_CONVICTIONS.map((conviction) => (
            <div
              key={conviction.id}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                {CONVICTION_ICONS[conviction.icon]}
              </div>
              <div className="text-xs font-semibold text-primary mb-1">
                Conviction {conviction.number}
              </div>
              <h3 className="font-bold text-lg mb-2">{conviction.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {conviction.shortDescription}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Gather */}
      <section className="bg-muted/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">
              What This Tool Gathers
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Twelve sections. Eighty-nine questions. Each one sharpened to
              extract exactly what CelebalTech needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {SECTIONS.map((section) => (
              <div
                key={section.id}
                className="flex items-center gap-3 bg-card border border-border rounded-lg p-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                  {section.number}
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-sm truncate">
                    {section.title}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {section.questionCount} questions
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg mb-2">Compass Datacenters</h3>
            <p className="text-sm text-muted-foreground">
              The client. Chris Crosby's vision. The Four Convictions. A
              culture-first organization with 35 people.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg mb-2">BlueAlly</h3>
            <p className="text-sm text-muted-foreground">
              The technology consultant. Managing the project. Ensuring every
              requirement is captured.
            </p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-4">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg mb-2">CelebalTech</h3>
            <p className="text-sm text-muted-foreground">
              The builder. Azure AI Foundry experts. This scoping document is
              their blueprint.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={brand.logos.dark} alt="BlueAlly" className="h-6" />
            <span className="text-sm text-muted-foreground">
              &copy; 2026 BlueAlly. Confidential.
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            Powered by Claude AI &middot; Built for Compass Datacenters
          </div>
        </div>
      </footer>
    </div>
  );
}
