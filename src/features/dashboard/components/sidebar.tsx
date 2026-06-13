"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/cn";
import { navItems } from "../lib/navigation";
import { ChevronLeftIcon, NavIcon } from "./icons";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden h-dvh shrink-0 flex-col bg-[#060607] transition-all duration-300 lg:sticky lg:top-0 lg:flex",
        collapsed ? "w-[88px]" : "w-[300px]"
      )}
    >
      <div className={cn("pt-10", collapsed ? "px-4" : "px-8")}>
        <p
          className={cn(
            "font-bold lowercase text-white",
            collapsed ? "text-center text-lg" : "text-[1.75rem] leading-none"
          )}
        >
          {collapsed ? "f" : "finance"}
        </p>
      </div>

      <nav
        className={cn(
          "mt-12 flex flex-1 flex-col gap-1",
          collapsed ? "px-2" : "pr-6"
        )}
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "group relative flex items-center font-bold transition-colors",
                collapsed
                  ? "justify-center px-3 py-4"
                  : "gap-4 py-4 pr-4",
                isActive
                  ? "rounded-r-xl bg-[#F8F4F0] text-[#201F24] pl-6"
                  : "pl-8 text-[#B3B3B3] hover:text-white"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-[#277C78]" />
              )}

              <NavIcon
                id={item.id}
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive
                    ? "text-[#277C78]"
                    : "text-[#B3B3B3] group-hover:text-white"
                )}
              />

              {!collapsed && (
                <span className="text-sm leading-none">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "mb-10 flex items-center py-3 text-sm font-bold text-[#B3B3B3] transition-colors hover:text-white",
          collapsed ? "justify-center px-3" : "gap-4 pl-8 pr-6"
        )}
      >
        <ChevronLeftIcon
          className={cn("h-4 w-4 shrink-0", collapsed && "rotate-180")}
        />
        {!collapsed && <span>Minimize Menu</span>}
      </button>
    </aside>
  );
}
