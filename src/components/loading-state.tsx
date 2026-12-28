import { Skeleton } from "@heroui/react";

type LoadingVariant = "list" | "form" | "settings" | "board";

export const LoadingState = ({
  variant = "list",
}: {
  label?: string;
  variant?: LoadingVariant;
}) => {
  if (variant === "form") {
    return (
      <div className="w-full space-y-5 p-2">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-24 rounded-[4px]" />
          <Skeleton className="h-9 w-full rounded-[6px]" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-20 rounded-[4px]" />
          <Skeleton className="h-9 w-full rounded-[6px]" />
        </div>
        <div className="flex justify-end pt-1">
          <Skeleton className="h-9 w-28 rounded-[6px]" />
        </div>
      </div>
    );
  }

  if (variant === "settings") {
    return (
      <div className="flex h-full min-h-0 flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-lg flex-1 space-y-4 px-2 py-4">
          <div className="space-y-2 px-2">
            <Skeleton className="h-3 w-20 rounded-[4px]" />
            <Skeleton className="h-6 w-40 rounded-[6px]" />
          </div>
          <div className="space-y-4 rounded-[10px] border border-[#1f1f1f] bg-[#111111] p-4">
            <Skeleton className="h-3.5 w-24 rounded-[4px]" />
            <Skeleton className="h-9 w-full rounded-[6px]" />
            <div className="flex justify-end">
              <Skeleton className="h-8 w-24 rounded-[6px]" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-[10px] border border-[#1f1f1f] bg-[#111111] p-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-24 rounded-[4px]" />
              <Skeleton className="h-3 w-44 rounded-[4px]" />
            </div>
            <Skeleton className="h-4 w-4 rounded-[4px]" />
          </div>
          <div className="flex items-center justify-between rounded-[10px] border border-[#1f1f1f] bg-[#111111] p-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-28 rounded-[4px]" />
              <Skeleton className="h-3 w-48 rounded-[4px]" />
            </div>
            <Skeleton className="h-8 w-20 rounded-[6px]" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "board") {
    return (
      <div className="flex h-full min-h-0 w-full flex-1 gap-2.5 overflow-hidden px-3 py-2">
        {[0, 1, 2, 3].map((col) => (
          <div
            key={col}
            className="flex h-full w-full max-w-[340px] shrink-0 flex-col rounded-[8px] border border-[#1d1d1d] bg-[#0f0f0f]"
          >
            <div className="flex items-center justify-between border-b border-[#1a1a1a] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-3.5 w-20 rounded-[4px]" />
              </div>
              <Skeleton className="h-5 w-6 rounded-[4px]" />
            </div>
            <div className="space-y-2 p-2">
              {[0, 1, 2].map((card) => (
                <div
                  key={card}
                  className="space-y-2.5 rounded-[6px] border border-[#202020] bg-[#141414] p-2.5"
                >
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-14 rounded-[4px]" />
                    <Skeleton className="h-5 w-5 rounded-full" />
                  </div>
                  <Skeleton className="h-3.5 w-4/5 rounded-[4px]" />
                  <div className="flex gap-1.5">
                    <Skeleton className="h-5 w-14 rounded-[4px]" />
                    <Skeleton className="h-5 w-16 rounded-[4px]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#1f1f1f] px-6 py-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-28 rounded-[4px]" />
          <Skeleton className="h-3 w-40 rounded-[4px]" />
        </div>
        <Skeleton className="h-8 w-20 rounded-[6px]" />
      </div>

      <div className="p-4 sm:px-6">
        <div className="divide-y divide-[#1a1a1a] overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#101010]">
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between gap-4 px-4 py-3.5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-36 max-w-full rounded-[4px]" />
                  <Skeleton className="h-3 w-48 max-w-full rounded-[4px]" />
                </div>
              </div>
              <Skeleton className="h-5 w-16 shrink-0 rounded-full" />
              <Skeleton className="hidden h-7 w-16 shrink-0 rounded-[6px] sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
