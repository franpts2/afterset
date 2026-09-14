import { Link } from "react-router-dom";

import { cn } from "@/app/lib/utils";

type BrandProps = {
  className?: string;
};

export function Brand({ className }: BrandProps) {
  return (
    <Link
      to="/"
      className={cn(
        "focus-visible:ring-ring focus-visible:ring-offset-background w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-4",
        className,
      )}
      aria-label="Afterset home"
    >
      <span className="font-display text-2xl leading-none font-semibold">
        Afterset
      </span>
    </Link>
  );
}
