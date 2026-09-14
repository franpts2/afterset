import { Globe2, LockKeyhole, UsersRound } from "lucide-react";

import { cn } from "@/app/lib/utils";
import { Badge } from "@/components/ui/badge";

export type Visibility = "private" | "followers" | "public";

const visibilityDetails = {
  private: {
    label: "Only you",
    Icon: LockKeyhole,
  },
  followers: {
    label: "Followers",
    Icon: UsersRound,
  },
  public: {
    label: "Public",
    Icon: Globe2,
  },
} satisfies Record<Visibility, { label: string; Icon: typeof LockKeyhole }>;

type PrivacyIndicatorProps = {
  visibility: Visibility;
  className?: string;
};

export function PrivacyIndicator({
  visibility,
  className,
}: PrivacyIndicatorProps) {
  const { label, Icon } = visibilityDetails[visibility];

  return (
    <Badge
      variant="outline"
      className={cn("bg-surface/60 text-muted-foreground", className)}
      aria-label={`Visibility: ${label}`}
    >
      <Icon aria-hidden="true" />
      {label}
    </Badge>
  );
}
