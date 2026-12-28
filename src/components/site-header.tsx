import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { ReactNode } from "react";

export function SiteHeader({
  heading,
  children,
}: {
  children?: ReactNode;
  heading: string;
}) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b border-[#1f1f1f] bg-[#0b0b0b] transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1 text-[#a1a1a1] hover:text-[#fafafa]" />
        <Separator
          orientation="vertical"
          className="mx-2 bg-[#222222] data-[orientation=vertical]:h-4"
        />
        <h1 className="text-sm font-semibold tracking-[-0.015em] text-[#fafafa]">
          {heading}
        </h1>
      </div>
      <div className="shrink-0">{children}</div>
    </header>
  );
}
