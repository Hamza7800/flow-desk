import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Skeleton } from "@heroui/react";
import type { ComponentProps } from "react";

const WorkspaceLayoutSkeleton = () => {
  return (
    <SidebarProvider
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <SideBarPlaceHolder variant="inset" />
      <SidebarInset className="overflow-hidden border border-[#1f1f1f] bg-[#0c0c0c]">
        <div className="@container/main flex h-full min-h-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-[#1f1f1f] bg-[#0b0b0b] px-4 lg:px-6">
            <div className="flex items-center gap-3">
              <Skeleton className="h-6 w-6 rounded-[5px]" />
              <Skeleton className="h-4 w-28 rounded-[4px]" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-7 w-16 rounded-[6px]" />
              <Skeleton className="h-7 w-20 rounded-[6px]" />
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-[#1f1f1f] bg-[#0b0b0b] px-4 py-2">
            <Skeleton className="h-6 w-18 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>

          <div className="flex-1 space-y-4 overflow-hidden p-3">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="overflow-hidden rounded-[8px] border border-[#1d1d1d] bg-[#0f0f0f]"
              >
                <div className="flex items-center gap-2 border-b border-[#1a1a1a] bg-[#111111] px-4 py-2.5">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-3.5 w-24 rounded-[4px]" />
                  <Skeleton className="h-3.5 w-6 rounded-[4px]" />
                </div>
                <div className="divide-y divide-[#181818]">
                  {[0, 1, 2].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between gap-4 px-4 py-3"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <Skeleton className="h-4 w-4 shrink-0 rounded-[4px]" />
                        <Skeleton className="h-3.5 w-14 shrink-0 rounded-[4px]" />
                        <Skeleton className="h-3.5 w-56 max-w-full rounded-[4px]" />
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Skeleton className="hidden h-5 w-16 rounded-[4px] sm:block" />
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="hidden h-3.5 w-12 rounded-[4px] md:block" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default WorkspaceLayoutSkeleton;

const SideBarPlaceHolder = ({
  ...props
}: ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="p-2.5 pb-1.5">
        <Skeleton className="h-9 w-full rounded-[6px]" />
      </SidebarHeader>
      <SidebarContent className="scrollbar-thin gap-3 px-2.5 pt-2">
        <div className="space-y-1.5">
          <Skeleton className="h-8 w-full rounded-[6px]" />
          <Skeleton className="h-8 w-full rounded-[6px]" />
        </div>

        <div className="border-t border-[#1c1c1c]" />

        <div className="space-y-2.5">
          <Skeleton className="h-3 w-20 rounded-[4px]" />
          <div className="ml-2 space-y-2 border-l border-[#222222] pl-3">
            <Skeleton className="h-6 w-28 rounded-[5px]" />
            <div className="ml-2 space-y-1.5 border-l border-[#222222] pl-2.5">
              <Skeleton className="h-6 w-24 rounded-[5px]" />
              <Skeleton className="h-6 w-20 rounded-[5px]" />
            </div>
            <Skeleton className="h-6 w-24 rounded-[5px]" />
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
};
