import { cn } from "@/src/lib/cn";
import { cardVariants } from "@/src/styles";

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
}

export function DashboardCard({ children, className }: DashboardCardProps) {
  return (
    <section className={cn(cardVariants(), className)}>{children}</section>
  );
}
