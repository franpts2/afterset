import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { AppShell } from "@/app/components/app-shell";
import { RequireSession } from "@/app/components/require-session";
import { RouteLoading } from "@/app/components/route-loading";

const HomeRoute = lazy(() => import("@/app/routes/home-route"));
const ExploreRoute = lazy(() =>
  import("@/app/routes/secondary-routes").then(({ ExploreRoute }) => ({
    default: ExploreRoute,
  })),
);
const VaultRoute = lazy(() =>
  import("@/app/routes/secondary-routes").then(({ VaultRoute }) => ({
    default: VaultRoute,
  })),
);
const ProfileRoute = lazy(() =>
  import("@/app/routes/secondary-routes").then(({ ProfileRoute }) => ({
    default: ProfileRoute,
  })),
);
const NewEntryRoute = lazy(() =>
  import("@/app/routes/secondary-routes").then(({ NewEntryRoute }) => ({
    default: NewEntryRoute,
  })),
);
const NotFoundRoute = lazy(() =>
  import("@/app/routes/secondary-routes").then(({ NotFoundRoute }) => ({
    default: NotFoundRoute,
  })),
);

export function AppRouter() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomeRoute />} />
          <Route path="explore" element={<ExploreRoute />} />
          <Route element={<RequireSession />}>
            <Route path="vault" element={<VaultRoute />} />
            <Route path="profile" element={<ProfileRoute />} />
            <Route path="new" element={<NewEntryRoute />} />
          </Route>
          <Route path="*" element={<NotFoundRoute />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
