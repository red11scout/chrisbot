export const FOUR_CONVICTIONS = [
  {
    id: "humility",
    number: 1,
    title: "Humility In, Pride Out",
    description:
      "We seek to learn from every situation, listen more than we speak, and analyze rather than criticize. Understanding the 'why' behind requirements enables us to optimize going forward.",
    shortDescription: "Learn. Listen. Analyze.",
    icon: "Heart",
  },
  {
    id: "actions-words",
    number: 2,
    title: "Actions and Words are One",
    description:
      "There is alignment between what is said and what is done. Integrity in every interaction, every promise, every delivery.",
    shortDescription: "Say it. Do it.",
    icon: "Handshake",
  },
  {
    id: "continuous-improvement",
    number: 3,
    title: "Continuous Improvement of People, Processes and Systems",
    description:
      "Every employee shares responsibility for improvement across all areas of the business. Growth is not optional.",
    shortDescription: "Always improve.",
    icon: "TrendingUp",
  },
  {
    id: "ask-why",
    number: 4,
    title: "We Ask Why to Understand the Needs versus the Wants",
    description:
      "Going beyond surface-level requests to understand deeper requirements. The real answer lives beneath the first question.",
    shortDescription: "Ask why. Then ask again.",
    icon: "HelpCircle",
  },
] as const;

export const SECTIONS = [
  { id: "culture-vision", number: 1, title: "Company Culture & Vision", icon: "Compass", questionCount: 7 },
  { id: "avatar-persona", number: 2, title: "Avatar & Persona Design", icon: "User", questionCount: 8 },
  { id: "data-sources", number: 3, title: "Data Sources & Integration", icon: "Database", questionCount: 9 },
  { id: "user-segmentation", number: 4, title: "User Segmentation", icon: "Users", questionCount: 6 },
  { id: "use-cases", number: 5, title: "Use Cases & Scenarios", icon: "Lightbulb", questionCount: 7 },
  { id: "technical-infra", number: 6, title: "Technical Infrastructure", icon: "Server", questionCount: 8 },
  { id: "content-knowledge", number: 7, title: "Content & Knowledge Base", icon: "BookOpen", questionCount: 6 },
  { id: "personalization", number: 8, title: "Personalization Rules", icon: "Sliders", questionCount: 5 },
  { id: "deployment", number: 9, title: "Deployment & Channels", icon: "Rocket", questionCount: 6 },
  { id: "success-metrics", number: 10, title: "Success Metrics & KPIs", icon: "BarChart3", questionCount: 6 },
  { id: "timeline-budget", number: 11, title: "Timeline & Budget", icon: "Calendar", questionCount: 5 },
  { id: "governance", number: 12, title: "Governance & Compliance", icon: "Shield", questionCount: 6 },
] as const;

export const TOTAL_QUESTIONS = SECTIONS.reduce((sum, s) => sum + s.questionCount, 0);
