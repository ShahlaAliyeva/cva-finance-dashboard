import { cn } from "@/src/lib/cn";

export function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-5 w-5", className)} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M10 2.5 3 8.5v9h5v-5h4v5h5v-9L10 2.5Z" />
    </svg>
  );
}

export function ArrowsIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-5 w-5", className)} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M6 4 2 8l4 4V9h8v2l4-4-4-4v3H6V4Z" />
      <path d="M14 16l4-4-4-4v3H6V9l-4 4 4 4v-3h8v3Z" />
    </svg>
  );
}

export function PieIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-5 w-5", className)} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M10 2a8 8 0 0 0-8 8h8V2Z" />
      <path d="M10 2v8h8a8 8 0 0 0-8-8Z" opacity="0.5" />
      <path d="M18 10a8 8 0 1 1-8-8v8h8Z" opacity="0.75" />
    </svg>
  );
}

export function PotIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-5 w-5", className)} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M4 8h12v2c0 3.3-2.7 6-6 6s-6-2.7-6-6V8Z" />
      <path d="M6 8V6c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v2H6Z" />
    </svg>
  );
}

export function BillIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-5 w-5", className)} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M5 3h10a2 2 0 0 1 2 2v12l-2-1.5L13 17l-2-1.5L9 17 7 15.5 5 17V5a2 2 0 0 1 2-2Z" />
      <path d="M7 7h6v1.5H7V7Zm0 3h6v1.5H7V10Z" />
    </svg>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4", className)}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
    >
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m13.5 13.5 3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-3 w-3", className)} viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="m4 2 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-4 w-4", className)} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PiggyBankIcon({ className }: { className?: string }) {
  return (
    <svg className={cn("h-6 w-6", className)} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 10c0-3.3 2.7-6 6-6 2.2 0 4.1 1.2 5.2 3H20a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1.1c-.3 2.2-2.2 4-4.5 4H8.5A4.5 4.5 0 0 1 4 12.5V10H6Z" />
      <circle cx="14" cy="9" r="1" />
    </svg>
  );
}

export function PotJarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-10 w-10", className)}
      viewBox="0 0 40 40"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 14h16v3c0 5.5-3.6 10-8 10s-8-4.5-8-10v-3Z" />
      <path d="M14 14V11c0-1.7 1.3-3 3-3h6c1.7 0 3 1.3 3 3v3H14Z" />
      <path
        d="M18 8V6M22 8V6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M20 18.5c-1.4 0-2 .6-2 1.3s.8 1.1 2.2 1.4c1.6.4 2.8 1 2.8 2.3 0 1.2-1 2-2.8 2.1"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M20 16.8v-.3M20 25v.2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const iconMap = {
  overview: HomeIcon,
  transactions: ArrowsIcon,
  budgets: PieIcon,
  pots: PotIcon,
  "recurring-bills": BillIcon,
} as const;

export function NavIcon({
  id,
  className,
}: {
  id: keyof typeof iconMap;
  className?: string;
}) {
  const Icon = iconMap[id];
  return <Icon className={className} />;
}
