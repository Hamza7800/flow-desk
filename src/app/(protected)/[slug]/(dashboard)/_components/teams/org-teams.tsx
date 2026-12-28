"use client";

import { useOrganizationContext } from "@/components/context/organization-client-context";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import { useCurrentMemberRole } from "@/hooks/use-member-role";
import { useOrgTeams } from "@/hooks/use-teams";
import type { TeamsType } from "@/server-actions/teams";
import { Card } from "@heroui/react";
import { ArrowRight, Box } from "lucide-react";
import { useRouter } from "next/navigation";

const OrgTeams = ({ initialData }: { initialData: TeamsType["data"] }) => {
  const { org } = useOrganizationContext();
  const { data: userRole, isPending } = useCurrentMemberRole();

  const {
    data: teams,
    isError,
    error,
    refetch,
  } = useOrgTeams(org?.id ?? "", initialData);
  const router = useRouter();

  if (isError) {
    return (
      <ErrorState
        title="Failed to load teams"
        message={error?.message}
        onRetry={() => refetch()}
        homeHref={`/${org?.slug}`}
      />
    );
  }

  if (isPending) {
    return <LoadingState variant="list" />;
  }

  if (userRole === "member") {
    return (
      <ErrorState
        title="Access Denied"
        message={"You don't have permission to view this page"}
        // onRetry={() => refetch()}
        homeHref={`/${org?.slug}`}
      />
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <main className="scrollbar-thin min-h-0 flex-1 overflow-y-auto pb-20">
        <div className="border-b border-[#1f1f1f] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
                Teams
              </h1>
              <p className="mt-0.5 font-mono text-xs text-[#737373]">
                {teams?.length} team
                {teams?.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:px-6">
          <div className="divide-y divide-[#1a1a1a] overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#101010]">
            {teams?.map((team) => (
              <Card
                variant="transparent"
                onClick={() =>
                  router.push(`/${org?.slug}/settings/teams/${team.id}`)
                }
                key={team.id}
                className="group cursor-pointer items-center gap-4 rounded-none px-4 py-3.5 transition-colors hover:bg-[#161616]"
              >
                <div className="flex w-full items-center justify-between">
                  <p className="flex items-center gap-2.5 truncate text-sm font-medium text-[#ededed]">
                    <Box size={15} className="text-[#8f8f8f]" /> {team?.name}
                  </p>
                  <ArrowRight
                    size={15}
                    className="text-[#666666] transition-colors group-hover:text-[#ededed]"
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrgTeams;
