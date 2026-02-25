import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { SECTIONS } from "@shared/convictions";

interface CompletionRadarProps {
  sectionProgress: Record<string, number>;
}

export default function CompletionRadar({ sectionProgress }: CompletionRadarProps) {
  const data = SECTIONS.map((s) => ({
    section: s.title.length > 15 ? s.title.substring(0, 15) + "..." : s.title,
    fullTitle: s.title,
    progress: sectionProgress[s.id] || 0,
  }));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Scoping Completion</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Progress across all 12 sections
      </p>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis
            dataKey="section"
            tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 9 }}
            tickCount={5}
          />
          <Radar
            dataKey="progress"
            stroke="#02a2fd"
            fill="#02a2fd"
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Tooltip
            formatter={(value: number) => [`${value}%`, "Complete"]}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
