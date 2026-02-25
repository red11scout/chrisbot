import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { getGanttData, type Phase } from "@/lib/calc/timeline-model";

interface TimelineGanttProps {
  phases: Phase[];
}

const COLORS = ["#02a2fd", "#36bf78", "#f59e0b", "#8b5cf6", "#ec4899", "#6b7280"];

export default function TimelineGantt({ phases }: TimelineGanttProps) {
  const data = getGanttData(phases);

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Project Timeline</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {phases.length > 0
          ? `${Math.max(...phases.map((p) => p.endWeek))} weeks total`
          : "No phases defined"}
      </p>
      <ResponsiveContainer width="100%" height={Math.max(data.length * 48, 200)}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ left: 20, right: 20, top: 5, bottom: 5 }}
        >
          <XAxis
            type="number"
            tickFormatter={(v) => `W${v}`}
            style={{ fontSize: "11px" }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            style={{ fontSize: "11px" }}
            tick={{ fill: "var(--foreground)" }}
          />
          <Tooltip
            formatter={(value: number, name: string) => [`${value} weeks`, name]}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="duration" radius={[0, 4, 4, 0]} barSize={24}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
