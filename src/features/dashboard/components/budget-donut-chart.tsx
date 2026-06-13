"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  formatCurrency,
  formatCurrencyCompact,
  getChartDataFromCategories,
  type ThemeColor,
} from "../data/overview";
import { amountTextVariants, labelTextVariants } from "@/src/styles";
import { cn } from "@/src/lib/cn";

interface BudgetDonutChartProps {
  spent: number;
  limit: number;
  categories: { name: string; amount: number; theme: ThemeColor }[];
  className?: string;
  innerRadius?: number;
  outerRadius?: number;
}

export function BudgetDonutChart({
  spent,
  limit,
  categories,
  className,
  innerRadius = 72,
  outerRadius = 100,
}: BudgetDonutChartProps) {
  const chartData = getChartDataFromCategories(categories);

  return (
    <div className={cn("relative", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            startAngle={90}
            endAngle={-270}
            paddingAngle={3}
            stroke="none"
            isAnimationActive={false}
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className={amountTextVariants({ size: "xl" })}>
          {formatCurrencyCompact(spent)}
        </p>
        <p className={cn(labelTextVariants({ size: "xs" }), "mt-2")}>
          of {formatCurrency(limit)} limit
        </p>
      </div>
    </div>
  );
}
