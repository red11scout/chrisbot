import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface UseCase {
  title: string;
  frequency: string;
  priority: string;
  segment: string;
}

interface UseCasePriorityProps {
  useCases: UseCase[];
}

const FREQ_MAP: Record<string, number> = {
  Daily: 5,
  Weekly: 3,
  Monthly: 1,
  Rarely: 0.5,
};

const PRIORITY_MAP: Record<string, number> = {
  Critical: 5,
  High: 4,
  Medium: 3,
  Low: 2,
};

export default function UseCasePriority({ useCases }: UseCasePriorityProps) {
  const data = useCases.map((uc) => ({
    x: FREQ_MAP[uc.frequency] || 2,
    y: PRIORITY_MAP[uc.priority] || 3,
    z: uc.segment === "All" ? 100 : 60,
    name: uc.title,
    frequency: uc.frequency,
    priority: uc.priority,
  }));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Use Case Priority Matrix</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Frequency vs priority — bigger bubbles affect more segments
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ bottom: 20, left: 10, right: 20, top: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
          <XAxis
            type="number"
            dataKey="x"
            domain={[0, 6]}
            name="Frequency"
            tick={{ fontSize: 10 }}
            label={{
              value: "Frequency",
              position: "bottom",
              fontSize: 11,
              fill: "var(--muted-foreground)",
            }}
          />
          <YAxis
            type="number"
            dataKey="y"
            domain={[0, 6]}
            name="Priority"
            tick={{ fontSize: 10 }}
            label={{
              value: "Priority",
              angle: -90,
              position: "insideLeft",
              fontSize: 11,
              fill: "var(--muted-foreground)",
            }}
          />
          <ZAxis type="number" dataKey="z" range={[40, 200]} />
          <Tooltip
            formatter={(_: any, name: string, item: any) => {
              const { payload } = item;
              return [
                `${payload.frequency} / ${payload.priority}`,
                payload.name,
              ];
            }}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Scatter data={data} fill="#02a2fd" fillOpacity={0.7} stroke="#02a2fd" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
