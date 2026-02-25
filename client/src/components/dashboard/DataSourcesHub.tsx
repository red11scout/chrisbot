// Hub-and-spoke diagram for data sources
// Chris Bot at center, data sources radiating outward

interface DataSource {
  name: string;
  enabled: boolean;
}

interface DataSourcesHubProps {
  sources: DataSource[];
}

export default function DataSourcesHub({ sources }: DataSourcesHubProps) {
  const enabledSources = sources.filter((s) => s.enabled);
  const total = enabledSources.length;
  const angleStep = total > 0 ? (2 * Math.PI) / total : 0;
  const cx = 150;
  const cy = 130;
  const radius = 90;

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Data Architecture</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {enabledSources.length} active data sources
      </p>
      <svg viewBox="0 0 300 260" className="w-full max-w-[360px] mx-auto">
        {/* Connecting lines */}
        {enabledSources.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const x2 = cx + radius * Math.cos(angle);
          const y2 = cy + radius * Math.sin(angle);
          return (
            <line
              key={`line-${i}`}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity={0.4}
            />
          );
        })}

        {/* Source nodes */}
        {enabledSources.map((source, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          return (
            <g key={source.name}>
              <circle
                cx={x}
                cy={y}
                r={22}
                fill="var(--primary)"
                opacity={0.1}
                stroke="var(--primary)"
                strokeWidth={1.5}
              />
              <text
                x={x}
                y={y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="8"
                fontWeight="600"
                fill="var(--foreground)"
              >
                {source.name.length > 12
                  ? source.name.substring(0, 12) + "..."
                  : source.name}
              </text>
            </g>
          );
        })}

        {/* Center hub */}
        <circle cx={cx} cy={cy} r={32} fill="var(--primary)" opacity={0.15} />
        <circle cx={cx} cy={cy} r={26} fill="var(--primary)" opacity={0.25} />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="var(--primary)"
        >
          Chris
        </text>
        <text
          x={cx}
          y={cy + 8}
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="var(--primary)"
        >
          Bot
        </text>
      </svg>
    </div>
  );
}
