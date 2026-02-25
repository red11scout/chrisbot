// Timeline calculation model for Gantt chart

export interface Phase {
  phase: string;
  weeks: number;
  milestones: string;
  dependencies: string;
  startWeek: number;
  endWeek: number;
}

export function calculateTimeline(
  phases: Array<{ phase: string; weeks: number; milestones: string; dependencies: string }>
): Phase[] {
  let currentWeek = 0;
  return phases.map((p) => {
    const startWeek = currentWeek;
    const endWeek = currentWeek + p.weeks;
    currentWeek = endWeek;
    return { ...p, startWeek, endWeek };
  });
}

export function getTotalWeeks(phases: Phase[]): number {
  if (phases.length === 0) return 0;
  return Math.max(...phases.map((p) => p.endWeek));
}

export function getGanttData(phases: Phase[]) {
  return phases
    .filter((p) => p.weeks > 0)
    .map((p, i) => ({
      name: p.phase,
      start: p.startWeek,
      duration: p.weeks,
      milestones: p.milestones,
      fill: `var(--chart-${(i % 5) + 1})`,
    }));
}
