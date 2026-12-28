import { Chip } from "@heroui/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { DisplayControls } from "../_components/issues/issues-display-controls";
import { SiteHeader } from "@/components/site-header";

const MyIssuesLayout = async ({
  params,
  children,
}: {
  params: Promise<{ slug: string }>;
  children: ReactNode;
}) => {
  const { slug } = await params;
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <SiteHeader heading="My Issues">
        <div className="pr-2">
          <DisplayControls />
        </div>
      </SiteHeader>
      <div className="shrink-0 border-b border-[#1f1f1f] bg-[#0b0b0b] px-4 py-2">
        <div className="flex items-center gap-2">
          <Link href={`/${slug}/my-issues/assigned`}>
            <Chip size="sm" className="cursor-pointer">
              Assigned
            </Chip>
          </Link>
          <Link href={`/${slug}/my-issues/created`}>
            <Chip size="sm" className="cursor-pointer">
              Created
            </Chip>
          </Link>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden pt-2">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MyIssuesLayout;
