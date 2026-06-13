"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  bottomNavLinkVariants,
  bottomNavVariants,
  navIconVariants,
} from "@/src/styles";
import { cn } from "@/src/lib/cn";
import { navItems } from "../lib/navigation";
import { NavIcon } from "./icons";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={bottomNavVariants()}>
      <ul className="mx-auto flex max-w-3xl items-stretch justify-between gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.id} className="flex-1">
              <Link
                href={item.href}
                className={bottomNavLinkVariants({ active: isActive })}
              >
                <NavIcon
                  id={item.id}
                  className={navIconVariants({ size: "sm", active: isActive })}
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
