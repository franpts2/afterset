import { Link } from "react-router-dom";

import { cn } from "@/app/lib/utils";

type BrandProps = {
  compact?: boolean;
  className?: string;
};

export function Brand({ compact = false, className }: BrandProps) {
  return (
    <Link
      to="/"
      className={cn(
        "group focus-visible:ring-ring focus-visible:ring-offset-background flex w-fit items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-offset-4",
        className,
      )}
      aria-label="Afterset home"
    >
      <span className="bg-foreground font-display text-background group-hover:bg-violet grid size-9 shrink-0 place-items-center text-xl font-bold transition-colors motion-reduce:transition-none">
        A/
      </span>
      <span className="flex items-baseline gap-3">
        <span className="font-display tracking-poster text-3xl leading-none font-bold uppercase">
          Afterset
        </span>
        {!compact && (
          <span className="text-muted-foreground hidden text-xs xl:block">
            Your live music, remembered.
          </span>
        )}
      </span>
    </Link>
  );
}
