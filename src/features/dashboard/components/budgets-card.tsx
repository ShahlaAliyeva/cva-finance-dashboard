"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import {
  budgets,
  formatCurrency,
  formatCurrencyCompact,
  getChartDataFromCategories,
} from "../data/overview";
import { CategoryRow } from "./category-row";
import { DashboardCard } from "./dashboard-card";
import { SectionHeader } from "./section-header";

const chartData = getChartDataFromCategories(budgets.categories);

export function BudgetsCard() {
  return (
    <DashboardCard className="self-start">
      <SectionHeader title="Budgets" />

      <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">
        <div className="relative mx-auto h-[240px] w-[240px] shrink-0 md:mx-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={72}
                outerRadius={100}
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
            <p className="text-[2rem] font-bold leading-none text-[#201F24]">
              {formatCurrencyCompact(budgets.spent)}
            </p>
            <p className="mt-2 text-xs text-[#696868]">
              of {formatCurrency(budgets.limit)} limit
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6">
          {budgets.categories.map((category) => (
            <CategoryRow
              key={category.name}
              label={category.name}
              amount={category.amount}
              theme={category.theme}
            />
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
