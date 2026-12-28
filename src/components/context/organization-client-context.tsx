"use client";

import { useOrganization } from "@/hooks/use-organizations";
import type { OrgType } from "@/server-actions/organization";
import { Card } from "@heroui/react";
import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { LinkButton } from "../link-button";
import WorkspaceLayoutSkeleton from "../skeletons/workspace-layout-skeleton";

const OrganizationContext = createContext<{
  org: OrgType["data"] | undefined;
} | null>(null);

type InitialData = {
  initialOrg: OrgType["data"];
};

const OrganizationProvider = ({
  initialData,
  children,
  slug,
}: {
  slug: string;
  initialData: InitialData;
  children: ReactNode;
}) => {
  const router = useRouter();
  const {
    data: org,
    isPending,
    isError,
    error,
  } = useOrganization(slug, initialData.initialOrg);

  const value = useMemo(
    () => ({
      org,
    }),
    [org, router],
  );

  if (isPending) {
    return <WorkspaceLayoutSkeleton />;
  }

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#090909] p-4">
        <Card className="mx-auto flex w-full max-w-md items-center justify-center rounded-[12px] border border-[#222222] bg-[#111111] p-7 text-center">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--danger)]/25 bg-[var(--danger)]/10 font-mono text-sm font-semibold text-[var(--danger)]">
            !
          </div>

          <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
            Workspace Not Found
          </h2>

          <p className="mt-1.5 text-sm text-[#8f8f8f]">{error?.message}</p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <LinkButton href="/">Home</LinkButton>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <OrganizationContext.Provider value={value}>
      {children}
    </OrganizationContext.Provider>
  );
};

export default OrganizationProvider;

export const useOrganizationContext = () => {
  const ctx = useContext(OrganizationContext);
  if (!ctx)
    throw new Error("useOrganizationContext must be used within provider");
  return ctx;
};
