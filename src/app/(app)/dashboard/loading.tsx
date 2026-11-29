import { Skeleton } from "../../../components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div
      className="flex h-dvh flex-col overflow-hidden bg-canvas"
      aria-busy="true"
      aria-label="Loading your workspace"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <Skeleton className="h-6 w-28 rounded-md" />
        <Skeleton className="size-9 rounded-full" />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-72 shrink-0 space-y-3 border-r border-border bg-sidebar p-3 lg:block xl:w-80">
          <Skeleton className="h-10 w-full rounded-md" />
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-16 w-full rounded-lg" />
        </div>
        <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
          <Skeleton className="mx-auto h-10 w-full max-w-3xl rounded-md" />
          <Skeleton className="mx-auto h-40 w-full max-w-3xl rounded-xl" />
        </div>
      </div>
    </div>
  );
}
