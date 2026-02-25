import { useParams } from "wouter";
import ThemeToggle from "../components/layout/ThemeToggle";
import { brand } from "../lib/brand";
import { SECTIONS } from "@shared/convictions";
import { getQuestionsBySection, getSectionProgress, QUESTIONS } from "@shared/questions";
import { useSessionAnswers } from "../hooks/useSessionAnswers";
import { calculateCostEstimate } from "@/lib/calc/cost-model";
import { calculateTimeline } from "@/lib/calc/timeline-model";
import BudgetDonut from "@/components/dashboard/BudgetDonut";
import TimelineGantt from "@/components/dashboard/TimelineGantt";
import CompletionRadar from "@/components/dashboard/CompletionRadar";
import ComplexityGauge from "@/components/dashboard/ComplexityGauge";
import UserSegmentTreemap from "@/components/dashboard/UserSegmentTreemap";
import DataSourcesHub from "@/components/dashboard/DataSourcesHub";
import UseCasePriority from "@/components/dashboard/UseCasePriority";
import { generateHTMLReport } from "@/lib/export/htmlReportGenerator";
import {
  Home,
  Download,
  FileText,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function Review() {
  const params = useParams<{ sessionId: string }>();
  const { answers } = useSessionAnswers(params.sessionId || "default");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  // Calculate progress
  const sectionProgress: Record<string, number> = {};
  let totalAnswered = 0;
  let totalRequired = 0;
  SECTIONS.forEach((s) => {
    sectionProgress[s.id] = getSectionProgress(s.id, answers);
    const questions = getQuestionsBySection(s.id);
    const required = questions.filter((q) => q.required);
    totalRequired += required.length;
    totalAnswered += required.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== null && answers[q.id] !== ""
    ).length;
  });
  const overallProgress = totalRequired > 0 ? Math.round((totalAnswered / totalRequired) * 100) : 0;

  // Extract data for charts
  const costEstimate = calculateCostEstimate(
    answers["q11.2"] || "100-200k",
    answers["q11.3"] || {},
    answers["q11.4"] || 10,
    answers["q4.1"] || 35
  );

  const timelinePhases = calculateTimeline(
    Array.isArray(answers["q11.1"])
      ? answers["q11.1"]
      : [
          { phase: "Discovery & Data Prep", weeks: 3, milestones: "", dependencies: "None" },
          { phase: "Core Bot Development", weeks: 4, milestones: "", dependencies: "Discovery" },
          { phase: "Integration & Testing", weeks: 3, milestones: "", dependencies: "Core Dev" },
          { phase: "Pilot Launch", weeks: 2, milestones: "", dependencies: "Integration" },
          { phase: "Full Deployment", weeks: 2, milestones: "", dependencies: "Pilot" },
        ]
  );

  const dataSources = [
    { name: "Microsoft Teams", enabled: answers["q3.1"] ?? true },
    { name: "Outlook Email", enabled: answers["q3.2"] ?? true },
    { name: "SharePoint", enabled: answers["q3.3"] ?? true },
    { name: "Calendar", enabled: answers["q3.4"] ?? true },
  ];

  const segments = Array.isArray(answers["q4.2"])
    ? answers["q4.2"].map((s: any) => ({ name: s.name, count: s.count || 5 }))
    : [
        { name: "Executive Leadership", count: 5 },
        { name: "Operations Team", count: 10 },
        { name: "Delivery & Construction", count: 8 },
        { name: "Corporate Functions", count: 7 },
        { name: "New Hires", count: 5 },
      ];

  const useCases = Array.isArray(answers["q5.1"])
    ? answers["q5.1"]
    : [
        { title: "What would Chris think?", frequency: "Daily", priority: "Critical", segment: "All" },
        { title: "Four Convictions in action", frequency: "Daily", priority: "Critical", segment: "All" },
        { title: "Meeting prep", frequency: "Weekly", priority: "High", segment: "Operations" },
        { title: "Policy lookup", frequency: "Daily", priority: "High", segment: "All" },
      ];

  const complexityFactors = {
    userCount: answers["q4.1"] || 35,
    dataSourceCount: dataSources.filter((d) => d.enabled).length,
    segmentCount: segments.length,
    complianceCount: Array.isArray(answers["q6.4"]) ? answers["q6.4"].length : 1,
    personalizationLevel: 2,
    integrationCount: dataSources.filter((d) => d.enabled).length,
  };

  function toggleSection(sectionId: string) {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  }

  function handleExportHTML() {
    const html = generateHTMLReport(answers, costEstimate, overallProgress);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chrisbot-scoping-report.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-header bg-card/80 border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="p-1.5 rounded-md hover:bg-muted transition-colors">
              <Home className="w-5 h-5" />
            </a>
            <div>
              <h1 className="font-semibold text-sm">Scoping Review</h1>
              <p className="text-xs text-muted-foreground">
                {overallProgress}% complete &middot; Compass Datacenters
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportHTML}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              Export HTML
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Executive Summary */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Chris Bot Scoping Summary</h2>
          <p className="text-muted-foreground">
            AI-powered digital avatar for Compass Datacenters. {segments.reduce((s, seg) => s + seg.count, 0)} users.{" "}
            {dataSources.filter((d) => d.enabled).length} data sources. {useCases.length} use cases.
          </p>
        </div>

        {/* Dashboard Charts - Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <CompletionRadar sectionProgress={sectionProgress} />
          <BudgetDonut estimate={costEstimate} />
          <ComplexityGauge factors={complexityFactors} />
        </div>

        {/* Dashboard Charts - Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TimelineGantt phases={timelinePhases} />
          <DataSourcesHub sources={dataSources} />
        </div>

        {/* Dashboard Charts - Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <UserSegmentTreemap segments={segments} />
          <UseCasePriority useCases={useCases} />
        </div>

        {/* Section-by-Section Answers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Detailed Responses
          </h3>
          <div className="space-y-3">
            {SECTIONS.map((section) => {
              const progress = sectionProgress[section.id] || 0;
              const isExpanded = expandedSections.has(section.id);
              const questions = getQuestionsBySection(section.id);

              return (
                <div
                  key={section.id}
                  className="bg-card border border-border rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {progress === 100 ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : progress > 0 ? (
                        <BarChart3 className="w-5 h-5 text-primary" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-muted-foreground" />
                      )}
                      <div className="text-left">
                        <div className="font-medium text-sm">
                          {section.number}. {section.title}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {progress}% complete &middot; {section.questionCount} questions
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="px-5 pb-4 border-t border-border/50">
                      <div className="space-y-3 pt-3">
                        {questions.map((q) => {
                          const answer = answers[q.id];
                          const displayValue =
                            answer !== undefined && answer !== null && answer !== ""
                              ? typeof answer === "object"
                                ? JSON.stringify(answer, null, 2)
                                : String(answer)
                              : q.smartDefault !== undefined
                                ? `(Default) ${typeof q.smartDefault === "object" ? JSON.stringify(q.smartDefault) : q.smartDefault}`
                                : "Not answered";

                          return (
                            <div key={q.id} className="flex gap-3 text-sm">
                              <span className="text-muted-foreground w-8 flex-shrink-0 text-right">
                                {q.number}.
                              </span>
                              <div className="flex-1 min-w-0">
                                <span className="font-medium">{q.label}: </span>
                                <span className="text-muted-foreground break-words">
                                  {displayValue.length > 200
                                    ? displayValue.substring(0, 200) + "..."
                                    : displayValue}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
