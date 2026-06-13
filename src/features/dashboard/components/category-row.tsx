import { formatCurrency, themeBarClass, type ThemeColor } from "../data/overview";

interface CategoryRowProps {
  label: string;
  amount: number;
  theme: ThemeColor;
}

export function CategoryRow({ label, amount, theme }: CategoryRowProps) {
  return (
    <div className="flex gap-4">
      <span
        className={`w-1 shrink-0 rounded-full ${themeBarClass[theme]}`}
        style={{ minHeight: "2.5rem" }}
      />
      <div>
        <p className="text-xs leading-none text-[#696868]">{label}</p>
        <p className="mt-2 text-base font-bold leading-none text-[#201F24]">
          {formatCurrency(amount)}
        </p>
      </div>
    </div>
  );
}
