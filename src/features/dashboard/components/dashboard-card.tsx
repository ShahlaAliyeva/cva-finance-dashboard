import { cn } from "@/src/lib/cn";

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
}

export function DashboardCard({ children, className }: DashboardCardProps) {
  return (
    <section
      className={cn(
        "rounded-lg bg-white p-5 shadow-sm md:p-6",
        className
      )}
    >
      {children}
    </section>
  );
}
