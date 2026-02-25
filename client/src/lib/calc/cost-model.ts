// Cost estimation model for Chris Bot project
// All calculations deterministic given same inputs

export interface CostEstimate {
  development: number;
  dataIntegration: number;
  testingQA: number;
  trainingChangeMgmt: number;
  contingency: number;
  total: number;
  perUser: number;
  monthlyPerUser: number;
}

const BUDGET_MIDPOINTS: Record<string, number> = {
  "50-100k": 75000,
  "100-200k": 150000,
  "200-350k": 275000,
  "350-500k": 425000,
  "500k+": 600000,
};

export function calculateCostEstimate(
  budgetRange: string,
  allocation: Record<string, number>,
  contingencyPct: number,
  totalUsers: number
): CostEstimate {
  const baseBudget = BUDGET_MIDPOINTS[budgetRange] || 150000;
  const devPct = (allocation["Development"] || 45) / 100;
  const dataPct = (allocation["Data Integration"] || 20) / 100;
  const testPct = (allocation["Testing & QA"] || 15) / 100;
  const trainPct = (allocation["Training & Change Management"] || 10) / 100;
  const contPct = (contingencyPct || 10) / 100;

  const workingBudget = baseBudget * (1 - contPct);
  const development = Math.round(workingBudget * devPct);
  const dataIntegration = Math.round(workingBudget * dataPct);
  const testingQA = Math.round(workingBudget * testPct);
  const trainingChangeMgmt = Math.round(workingBudget * trainPct);
  const contingency = Math.round(baseBudget * contPct);
  const total = development + dataIntegration + testingQA + trainingChangeMgmt + contingency;
  const users = Math.max(totalUsers || 35, 1);
  const perUser = Math.round(total / users);
  const monthlyPerUser = Math.round(perUser / 12);

  return {
    development,
    dataIntegration,
    testingQA,
    trainingChangeMgmt,
    contingency,
    total,
    perUser,
    monthlyPerUser,
  };
}

export function getCostBreakdown(estimate: CostEstimate) {
  return [
    { name: "Development", value: estimate.development, color: "var(--chart-1)" },
    { name: "Data Integration", value: estimate.dataIntegration, color: "var(--chart-2)" },
    { name: "Testing & QA", value: estimate.testingQA, color: "var(--chart-3)" },
    { name: "Training", value: estimate.trainingChangeMgmt, color: "var(--chart-4)" },
    { name: "Contingency", value: estimate.contingency, color: "var(--chart-5)" },
  ];
}
