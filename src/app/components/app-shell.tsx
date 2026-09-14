import { Archive, Compass, House, Plus, UserRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { Brand } from "@/app/components/brand";
import { cn } from "@/app/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Home", to: "/", icon: House, end: true },
  { label: "Explore", to: "/explore", icon: Compass },
  { label: "Vault", to: "/vault", icon: Archive },
  { label: "Profile", to: "/profile", icon: UserRound },
];

function DesktopNavigation() {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-stretch md:flex"
    >
      {navigation.map(({ label, to, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "border-border tracking-poster text-muted-foreground hover:bg-surface hover:text-foreground focus-visible:ring-ring relative flex min-h-20 items-center border-l px-5 text-xs font-semibold uppercase transition-colors outline-none focus-visible:z-10 focus-visible:ring-2 motion-reduce:transition-none lg:px-7",
              isActive &&
                "bg-surface text-foreground after:bg-violet after:absolute after:right-5 after:bottom-0 after:left-5 after:h-0.5",
            )
          }
        >
          {label}
        </NavLink>
      ))}
      <Button asChild className="min-h-20 border-y-0 border-r-0 px-6">
        <NavLink to="/new">
          <Plus aria-hidden="true" />
          Log a show
        </NavLink>
      </Button>
    </nav>
  );
}

function MobileNavigation() {
  return (
    <nav
      aria-label="Primary navigation"
      className="border-border bg-background fixed inset-x-0 bottom-0 z-40 border-t px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {navigation.slice(0, 2).map(({ label, to, icon: Icon, end }) => (
          <MobileNavigationItem
            key={to}
            label={label}
            to={to}
            icon={Icon}
            end={end}
          />
        ))}
        <li className="flex justify-center">
          <NavLink
            to="/new"
            className="bg-violet text-background focus-visible:ring-ring focus-visible:ring-offset-background grid min-h-12 min-w-12 place-items-center outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            aria-label="Log a show"
          >
            <Plus className="size-5" aria-hidden="true" />
          </NavLink>
        </li>
        {navigation.slice(2).map(({ label, to, icon: Icon }) => (
          <MobileNavigationItem key={to} label={label} to={to} icon={Icon} />
        ))}
      </ul>
    </nav>
  );
}

type MobileNavigationItemProps = {
  label: string;
  to: string;
  icon: typeof House;
  end?: boolean;
};

function MobileNavigationItem({
  label,
  to,
  icon: Icon,
  end,
}: MobileNavigationItemProps) {
  return (
    <li>
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
          cn(
            "text-muted-foreground focus-visible:ring-ring flex min-h-12 flex-col items-center justify-center gap-1 px-1 text-xs font-medium outline-none focus-visible:ring-2",
            isActive && "text-foreground",
          )
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={cn("size-4", isActive && "text-violet")}
              aria-hidden="true"
            />
            <span>{label}</span>
          </>
        )}
      </NavLink>
    </li>
  );
}

export function AppShell() {
  return (
    <div className="min-h-svh">
      <a
        href="#main-content"
        className="bg-foreground text-background fixed top-2 left-2 z-50 -translate-y-20 px-4 py-2 text-sm font-semibold focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="border-border bg-background/95 sticky top-0 z-30 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 md:h-20 md:pr-0 lg:pl-8">
          <Brand compact={false} />
          <DesktopNavigation />
          <span className="tracking-poster text-muted-foreground text-xs font-semibold uppercase md:hidden">
            Private archive
          </span>
        </div>
      </header>
      <main
        id="main-content"
        className="min-h-[calc(100svh-4rem)] pb-24 md:pb-0"
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <MobileNavigation />
    </div>
  );
}
