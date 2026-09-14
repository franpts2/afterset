import { Skeleton } from "@/components/ui/skeleton";

export function RouteLoading() {
  return (
    <div
      className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-10 lg:py-14"
      role="status"
      aria-label="Loading page"
    >
      <span className="sr-only">Loading</span>
      <div className="space-y-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-16 max-w-2xl" />
        <Skeleton className="h-5 max-w-xl" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
