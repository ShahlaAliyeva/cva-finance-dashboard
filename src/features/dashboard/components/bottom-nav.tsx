"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/cn";
import { navItems } from "../lib/navigation";
import { NavIcon } from "./icons";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 shrink-0 bg-[#060607] px-3 py-3 lg:hidden">
      <ul className="mx-auto flex max-w-3xl items-stretch justify-between gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.id} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2.5 text-[10px] font-bold transition-colors sm:text-xs",
                  isActive
                    ? "bg-[#F8F4F0] text-[#277C78]"
                    : "text-[#B3B3B3]"
                )}
              >
                <NavIcon
                  id={item.id}
                  className={cn(
                    "h-4 w-4 sm:h-5 sm:w-5",
                    isActive ? "text-[#277C78]" : "text-[#B3B3B3]"
                  )}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
