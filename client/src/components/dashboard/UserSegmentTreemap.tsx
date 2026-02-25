import { Treemap, ResponsiveContainer, Tooltip } from "recharts";

interface Segment {
  name: string;
  count: number;
  function?: string;
}

interface UserSegmentTreemapProps {
  segments: Segment[];
}

const COLORS = ["#02a2fd", "#36bf78", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6"];

function CustomContent(props: any) {
  const { x, y, width, height, name, index } = props;
  if (width < 40 || height < 30) return null;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={COLORS[index % COLORS.length]}
        rx={4}
        opacity={0.85}
        stroke="var(--background)"
        strokeWidth={2}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 - 6}
        textAnchor="middle"
        fill="white"
        fontSize={width < 80 ? 9 : 11}
        fontWeight="bold"
      >
        {name}
      </text>
      <text
        x={x + width / 2}
        y={y + height / 2 + 10}
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize={9}
      >
        {props.count} users
      </text>
    </g>
  );
}

export default function UserSegmentTreemap({ segments }: UserSegmentTreemapProps) {
  const data = segments.map((s) => ({
    name: s.name,
    size: Math.max(s.count, 1),
    count: s.count,
  }));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">User Segments</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {segments.reduce((sum, s) => sum + s.count, 0)} total users across{" "}
        {segments.length} segments
      </p>
      <ResponsiveContainer width="100%" height={240}>
        <Treemap
          data={data}
          dataKey="size"
          aspectRatio={4 / 3}
          content={<CustomContent />}
        >
          <Tooltip
            formatter={(value: number) => [`${value} users`, "Count"]}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}
