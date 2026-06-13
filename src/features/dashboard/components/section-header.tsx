import Link from "next/link";
import {
  linkActionVariants,
  sectionHeaderVariants,
  sectionTitleVariants,
} from "@/src/styles";
import { ChevronRightIcon } from "./icons";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeader({
  title,
  actionLabel = "See Details",
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className={sectionHeaderVariants()}>
      <h2 className={sectionTitleVariants()}>{title}</h2>
      {actionHref ? (
        <Link href={actionHref} className={linkActionVariants()}>
          {actionLabel}
          <ChevronRightIcon />
        </Link>
      ) : null}
    </div>
  );
}
