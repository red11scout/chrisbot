import {
  calculateComplexity,
  getComplexityTier,
  getComplexityColor,
  type ComplexityFactors,
} from "@/lib/calc/complexity-model";

interface ComplexityGaugeProps {
  factors: ComplexityFactors;
}

export default function ComplexityGauge({ factors }: ComplexityGaugeProps) {
  const score = calculateComplexity(factors);
  const tier = getComplexityTier(score);
  const color = getComplexityColor(tier);
  const rotation = (score / 10) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Project Complexity</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Composite score based on scope factors
      </p>
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 200 120" className="w-full max-w-[240px]">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="var(--border)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Standard zone (green) */}
          <path
            d="M 20 100 A 80 80 0 0 1 76 28"
            fill="none"
            stroke="#36bf78"
            strokeWidth="16"
            strokeLinecap="round"
            opacity={0.3}
          />
          {/* Complex zone (blue) */}
          <path
            d="M 76 28 A 80 80 0 0 1 124 28"
            fill="none"
            stroke="#02a2fd"
            strokeWidth="16"
            opacity={0.3}
          />
          {/* Enterprise zone (amber) */}
          <path
            d="M 124 28 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="16"
            strokeLinecap="round"
            opacity={0.3}
          />
          {/* Needle */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="30"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${rotation}, 100, 100)`}
          />
          <circle cx="100" cy="100" r="6" fill={color} />
          {/* Score text */}
          <text
            x="100"
            y="90"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="var(--foreground)"
          >
            {score.toFixed(1)}
          </text>
          {/* Labels */}
          <text x="20" y="118" textAnchor="start" fontSize="8" fill="var(--muted-foreground)">
            Standard
          </text>
          <text x="100" y="18" textAnchor="middle" fontSize="8" fill="var(--muted-foreground)">
            Complex
          </text>
          <text x="180" y="118" textAnchor="end" fontSize="8" fill="var(--muted-foreground)">
            Enterprise
          </text>
        </svg>
        <div
          className="mt-2 px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {tier}
        </div>
      </div>
    </div>
  );
}
