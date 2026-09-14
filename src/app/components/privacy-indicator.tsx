import { Globe2, LockKeyhole, UsersRound } from "lucide-react";

import { cn } from "@/app/lib/utils";
import { Badge } from "@/components/ui/badge";

export type Visibility = "private" | "followers" | "public";

const visibilityDetails = {
  private: {
    label: "Only you",
    Icon: LockKeyhole,
    className: "border-violet/40 bg-violet/10 text-violet",
  },
  followers: {
    label: "Followers",
    Icon: UsersRound,
    className: "border-magenta/40 bg-magenta/10 text-magenta",
  },
  public: {
    label: "Public",
    Icon: Globe2,
    className: "border-amber/40 bg-amber/10 text-amber",
  },
} satisfies Record<
  Visibility,
  { label: string; Icon: typeof LockKeyhole; className: string }
>;

type PrivacyIndicatorProps = {
  visibility: Visibility;
  className?: string;
};

export function PrivacyIndicator({
  visibility,
  className,
}: PrivacyIndicatorProps) {
  const {
    label,
    Icon,
    className: visibilityClassName,
  } = visibilityDetails[visibility];

  return (
    <Badge
      variant="outline"
      className={cn(visibilityClassName, className)}
      aria-label={`Visibility: ${label}`}
    >
      <Icon aria-hidden="true" />
      {label}
    </Badge>
  );
}
