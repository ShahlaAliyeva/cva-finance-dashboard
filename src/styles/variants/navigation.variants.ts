import { cva } from "class-variance-authority";

/**
 * Navigation styles use explicit palette values from colors.ts
 * so menu colors render reliably in Tailwind v4.
 */
export const sidebarVariants = cva(
  "hidden h-dvh shrink-0 flex-col bg-[#060607] transition-all duration-300 lg:sticky lg:top-0 lg:flex",
  {
    variants: {
      collapsed: {
        true: "w-[88px]",
        false: "w-[300px]",
      },
    },
    defaultVariants: {
      collapsed: false,
    },
  }
);

export const sidebarLogoVariants = cva("font-bold lowercase text-white", {
  variants: {
    collapsed: {
      true: "text-center text-lg",
      false: "text-[1.75rem] leading-none",
    },
  },
  defaultVariants: {
    collapsed: false,
  },
});

export const sidebarNavVariants = cva("mt-12 flex flex-1 flex-col gap-1", {
  variants: {
    collapsed: {
      true: "px-2",
      false: "pr-6",
    },
  },
  defaultVariants: {
    collapsed: false,
  },
});

export const sidebarNavLinkVariants = cva(
  "group relative flex items-center font-bold transition-colors",
  {
    variants: {
      collapsed: {
        true: "justify-center px-3 py-4",
        false: "gap-4 py-4 pr-4",
      },
      active: {
        true: "rounded-r-xl bg-[#F8F4F0] pl-6 text-[#201F24]",
        false: "pl-8 text-[#B3B3B3] hover:text-white",
      },
    },
    defaultVariants: {
      collapsed: false,
      active: false,
    },
  }
);

export const sidebarActiveIndicatorVariants = cva(
  "absolute left-0 top-0 h-full w-1 bg-[#277C78]"
);

export const sidebarFooterButtonVariants = cva(
  "mb-10 flex items-center py-3 text-sm font-bold text-[#B3B3B3] transition-colors hover:text-white",
  {
    variants: {
      collapsed: {
        true: "justify-center px-3",
        false: "gap-4 pl-8 pr-6",
      },
    },
    defaultVariants: {
      collapsed: false,
    },
  }
);

export const bottomNavVariants = cva(
  "fixed inset-x-0 bottom-0 z-40 shrink-0 bg-[#060607] px-3 py-3 lg:hidden"
);

export const bottomNavLinkVariants = cva(
  "flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2.5 text-[10px] font-bold transition-colors sm:text-xs",
  {
    variants: {
      active: {
        true: "bg-[#F8F4F0] text-[#277C78]",
        false: "text-[#B3B3B3]",
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

export const navIconVariants = cva("shrink-0", {
  variants: {
    size: {
      md: "h-5 w-5",
      sm: "h-4 w-4 sm:h-5 sm:w-5",
    },
    active: {
      true: "text-[#277C78]",
      false: "text-[#B3B3B3] group-hover:text-white",
    },
  },
  defaultVariants: {
    size: "md",
    active: false,
  },
});
