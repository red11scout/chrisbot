// Complexity scoring model
// Composite score 0-10 based on multiple factors

export interface ComplexityFactors {
  userCount: number;
  dataSourceCount: number;
  segmentCount: number;
  complianceCount: number;
  personalizationLevel: number; // 0-3
  integrationCount: number;
}

export type ComplexityTier = "Standard" | "Complex" | "Enterprise";

export function calculateComplexity(factors: ComplexityFactors): number {
  let score = 0;

  // User count (0-2 points)
  if (factors.userCount <= 50) score += 0.5;
  else if (factors.userCount <= 200) score += 1;
  else if (factors.userCount <= 1000) score += 1.5;
  else score += 2;

  // Data sources (0-2 points)
  score += Math.min(factors.dataSourceCount * 0.4, 2);

  // Segments (0-1.5 points)
  score += Math.min(factors.segmentCount * 0.3, 1.5);

  // Compliance (0-2 points)
  score += Math.min(factors.complianceCount * 0.5, 2);

  // Personalization (0-1.5 points)
  score += factors.personalizationLevel * 0.5;

  // Integrations (0-1 point)
  score += Math.min(factors.integrationCount * 0.25, 1);

  return Math.min(Math.round(score * 10) / 10, 10);
}

export function getComplexityTier(score: number): ComplexityTier {
  if (score <= 3.5) return "Standard";
  if (score <= 6.5) return "Complex";
  return "Enterprise";
}

export function getComplexityColor(tier: ComplexityTier): string {
  switch (tier) {
    case "Standard": return "#36bf78";
    case "Complex": return "#02a2fd";
    case "Enterprise": return "#f59e0b";
  }
}
