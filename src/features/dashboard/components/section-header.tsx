import { ChevronRightIcon } from "./icons";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
}

export function SectionHeader({ title, actionLabel = "See Details" }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <button
        type="button"
        className="inline-flex items-center gap-1 text-sm font-bold text-foreground/50 transition-colors hover:text-foreground"
      >
        {actionLabel}
        <ChevronRightIcon />
      </button>
    </div>
  );
}
