import { summary, formatCurrency } from "../data/overview";

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 xl:gap-6">
      <article className="rounded-lg bg-[#060607] px-5 py-6 text-white sm:col-span-1">
        <p className="text-sm text-white/70">Current Balance</p>
        <p className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {formatCurrency(summary.balance)}
        </p>
      </article>

      <article className="rounded-lg bg-white px-5 py-6 shadow-sm">
        <p className="text-sm text-foreground/60">Income</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {formatCurrency(summary.income)}
        </p>
      </article>

      <article className="rounded-lg bg-white px-5 py-6 shadow-sm">
        <p className="text-sm text-foreground/60">Expenses</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {formatCurrency(summary.expenses)}
        </p>
      </article>
    </div>
  );
}
