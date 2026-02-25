import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { getCostBreakdown, type CostEstimate } from "@/lib/calc/cost-model";
import { formatCurrency } from "@/lib/utils";

interface BudgetDonutProps {
  estimate: CostEstimate;
}

const COLORS = ["#02a2fd", "#36bf78", "#f59e0b", "#8b5cf6", "#6b7280"];

export default function BudgetDonut({ estimate }: BudgetDonutProps) {
  const data = getCostBreakdown(estimate);

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="font-semibold mb-1">Budget Allocation</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Total: {formatCurrency(estimate.total)}
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            dataKey="value"
            nameKey="name"
            strokeWidth={2}
            stroke="var(--background)"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "11px" }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-3 mt-4 text-center">
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-lg font-bold">{formatCurrency(estimate.perUser)}</div>
          <div className="text-xs text-muted-foreground">Per User / Year</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-lg font-bold">{formatCurrency(estimate.monthlyPerUser)}</div>
          <div className="text-xs text-muted-foreground">Per User / Month</div>
        </div>
      </div>
    </div>
  );
}
