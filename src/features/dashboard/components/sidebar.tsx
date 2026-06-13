"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  navIconVariants,
  sidebarActiveIndicatorVariants,
  sidebarFooterButtonVariants,
  sidebarLogoVariants,
  sidebarNavLinkVariants,
  sidebarNavVariants,
  sidebarVariants,
} from "@/src/styles";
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
    <aside className={sidebarVariants({ collapsed })}>
      <div className={cn("pt-10", collapsed ? "px-4" : "px-8")}>
        <p className={sidebarLogoVariants({ collapsed })}>
          {collapsed ? "f" : "finance"}
        </p>
      </div>

      <nav className={sidebarNavVariants({ collapsed })}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={sidebarNavLinkVariants({ collapsed, active: isActive })}
            >
              {isActive && (
                <span className={sidebarActiveIndicatorVariants()} />
              )}

              <NavIcon
                id={item.id}
                className={navIconVariants({ active: isActive })}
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
        className={sidebarFooterButtonVariants({ collapsed })}
      >
        <ChevronLeftIcon
          className={cn("h-4 w-4 shrink-0", collapsed && "rotate-180")}
        />
        {!collapsed && <span>Minimize Menu</span>}
      </button>
    </aside>
  );
}
