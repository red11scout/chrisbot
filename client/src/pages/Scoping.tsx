import { useParams, useLocation } from "wouter";
import ThemeToggle from "../components/layout/ThemeToggle";
import { brand } from "../lib/brand";
import { SECTIONS } from "@shared/convictions";
import { getQuestionsBySection, getSectionProgress, SECTION_OPENINGS } from "@shared/questions";
import { useSessionAnswers } from "../hooks/useSessionAnswers";
import QuestionCard from "../components/scoping/QuestionCard";
import AIChat from "../components/scoping/AIChat";
import { Progress } from "../components/ui/progress";
import {
  Compass,
  User,
  Database,
  Users,
  Lightbulb,
  Server,
  BookOpen,
  Sliders,
  Rocket,
  BarChart3,
  Calendar,
  Shield,
  Check,
  Home,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const SECTION_ICONS: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-4 h-4" />,
  User: <User className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  Lightbulb: <Lightbulb className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
  Sliders: <Sliders className="w-4 h-4" />,
  Rocket: <Rocket className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-4 h-4" />,
  Calendar: <Calendar className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
};

const SECTION_ICONS_LG: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-6 h-6" />,
  User: <User className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Sliders: <Sliders className="w-6 h-6" />,
  Rocket: <Rocket className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Calendar: <Calendar className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
};

export default function Scoping() {
  const params = useParams<{ sessionId: string; section?: string }>();
  const [, navigate] = useLocation();
  const currentSectionId = params.section || SECTIONS[0].id;
  const currentSection = SECTIONS.find((s) => s.id === currentSectionId) || SECTIONS[0];
  const currentIndex = SECTIONS.findIndex((s) => s.id === currentSectionId);
  const prevSection = currentIndex > 0 ? SECTIONS[currentIndex - 1] : null;
  const nextSection = currentIndex < SECTIONS.length - 1 ? SECTIONS[currentIndex + 1] : null;

  const { answers, setAnswer } = useSessionAnswers(params.sessionId || "default");
  const questions = getQuestionsBySection(currentSectionId);
  const sectionOpening = SECTION_OPENINGS[currentSectionId];

  // Calculate progress for each section
  const sectionProgressMap: Record<string, number> = {};
  let totalAnswered = 0;
  let totalRequired = 0;
  SECTIONS.forEach((s) => {
    const prog = getSectionProgress(s.id, answers);
    sectionProgressMap[s.id] = prog;
    const sQuestions = getQuestionsBySection(s.id);
    const required = sQuestions.filter((q) => q.required);
    totalRequired += required.length;
    totalAnswered += required.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== null && answers[q.id] !== ""
    ).length;
  });
  const overallProgress = totalRequired > 0 ? Math.round((totalAnswered / totalRequired) * 100) : 0;

  // Filter out conditional questions whose condition isn't met
  const visibleQuestions = questions.filter((q) => {
    if (!q.conditionalOn) return true;
    const depValue = answers[q.conditionalOn.questionId];
    // Show if the dependency value does NOT match (inverted conditional — e.g., q5.6 shows when q5.5 !== "reactive")
    return depValue !== q.conditionalOn.value;
  });

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 border-r border-border flex-col bg-card/50">
        <div className="p-4 border-b border-border">
          <a href="/" className="flex items-center gap-2">
            <img src={brand.logos.dark} alt="BlueAlly" className="h-7" />
          </a>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          {SECTIONS.map((section) => {
            const isActive = section.id === currentSectionId;
            const progress = sectionProgressMap[section.id] || 0;
            const isCompleted = progress === 100;

            return (
              <a
                key={section.id}
                href={`/session/${params.sessionId}/${section.id}`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold ${
                    isCompleted
                      ? "bg-green-500/20 text-green-600 dark:text-green-400"
                      : isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    section.number
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="truncate block">{section.title}</span>
                  {progress > 0 && progress < 100 && (
                    <div className="h-1 bg-muted rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full bg-primary/60 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="text-xs text-muted-foreground mb-2">
            Overall Progress
          </div>
          <Progress value={overallProgress} className="h-2" />
          <div className="text-xs text-muted-foreground mt-1">
            {overallProgress}% complete
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="glass-header bg-card/80 border-b border-border/50 sticky top-0 z-40">
          <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="p-1.5 rounded-md hover:bg-muted transition-colors lg:hidden"
              >
                <Home className="w-5 h-5" />
              </a>
              <div>
                <h1 className="font-semibold text-sm">
                  {currentSection.title}
                </h1>
                <p className="text-xs text-muted-foreground">
                  Section {currentSection.number} of {SECTIONS.length} &middot;{" "}
                  {currentSection.questionCount} questions
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground hidden sm:block">
                {sectionProgressMap[currentSectionId] || 0}% section complete
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Section Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                {SECTION_ICONS_LG[currentSection.icon]}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{currentSection.title}</h2>
                <p className="text-sm text-muted-foreground">
                  Section {currentSection.number} &middot;{" "}
                  {currentSection.questionCount} questions with smart defaults
                </p>
              </div>
            </div>

            {/* Section Opening (Hemingway voice) */}
            {sectionOpening && (
              <div className="flex items-start gap-3 mb-8 p-4 rounded-lg bg-primary/5 border border-primary/10">
                <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground/80 italic leading-relaxed">
                  {sectionOpening}
                </p>
              </div>
            )}

            {/* Questions */}
            <div className="space-y-6">
              {visibleQuestions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  value={answers[question.id]}
                  onChange={(value) => setAnswer(question.id, value)}
                  number={question.number}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
              {prevSection ? (
                <button
                  onClick={() => navigate(`/session/${params.sessionId}/${prevSection.id}`)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {prevSection.title}
                </button>
              ) : (
                <div />
              )}
              {nextSection ? (
                <button
                  onClick={() => navigate(`/session/${params.sessionId}/${nextSection.id}`)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  {nextSection.title}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  <Check className="w-4 h-4" />
                  Complete Scoping
                </button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* AI Chat Panel */}
      <AIChat
        sessionId={params.sessionId || "default"}
        section={currentSectionId}
        answers={answers}
      />
    </div>
  );
}
