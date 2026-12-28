"use client";

import { useSetOrgActive } from "@/hooks/use-organizations";
import { Card, Spinner } from "@heroui/react";
import { ArrowRight } from "lucide-react";

const OrganizationCard = ({
  org,
}: {
  org: {
    id: string;
    name: string;
    slug: string;
    createdAt: Date;
    logo?: string | null;
    metadata?: unknown;
    members?: unknown[];
  };
  index?: number;
}) => {
  const action = useSetOrgActive();
  const isLoading = action.isPending;

  const initials = org.name
    .split(" ")
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card
      onClick={() => action.mutate({ id: org.id, slug: org.slug })}
      className="group relative flex w-full cursor-pointer flex-row items-center gap-3.5 rounded-none bg-transparent px-5 py-3.5 text-left transition-colors hover:bg-[#161616] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#2a2a2a] bg-[#171717] font-mono text-xs font-semibold text-[#ededed] transition-colors group-hover:border-[#3a3a3a] group-hover:bg-[#1e1e1e]">
        {isLoading ? (
          <Spinner size="sm" />
        ) : org.logo ? (
          <img
            src={org.logo}
            alt={org.name}
            className="h-full w-full rounded-[8px] object-cover"
          />
        ) : (
          initials
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-[#fafafa]">
          {org.name}
        </p>
        <p className="mt-0.5 truncate font-mono text-xs text-[#737373]">
          /{org.slug}
        </p>
      </div>

      <ArrowRight
        size={15}
        className="shrink-0 -translate-x-1 text-[#525252] opacity-0 transition-all group-hover:translate-x-0 group-hover:text-[#ededed] group-hover:opacity-100"
      />
    </Card>
  );
};

export default OrganizationCard;
