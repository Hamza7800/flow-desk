"use client";

import AddMembers from "@/app/(protected)/[slug]/(dashboard)/_components/teams/add-members";
import { RemoveMemberFromTeam } from "@/app/(protected)/[slug]/(dashboard)/_components/teams/remove-member-from-team";
import { Avatar } from "@/components/avatar";
import { useAuth } from "@/components/context/auth-context";
import { useOrganizationContext } from "@/components/context/organization-client-context";
import { ErrorState } from "@/components/error-state";
import { LoadingState } from "@/components/loading-state";
import PermissionGate from "@/components/permission-gate";
import { useTeamMembers } from "@/hooks/use-teams";
import { Card, Chip } from "@heroui/react";
import { Mail } from "lucide-react";
import { useParams } from "next/navigation";

const TeamMembers = () => {
  const { id, slug } = useParams<{ id: string; slug: string }>();
  const {
    data: teamMembers,
    isPending,
    isError,
    error,
    refetch,
  } = useTeamMembers(id);
  const { user } = useAuth();
  const { org } = useOrganizationContext();

  if (isPending) {
    return <LoadingState label="Loading Members" />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load members"
        message={error?.message}
        onRetry={() => refetch()}
        homeHref={`/${slug}`}
      />
    );
  }

  const teamUserIds = new Set(teamMembers?.map((m) => m.userId));

  const membersInTeam = org?.members.filter((member) =>
    teamUserIds.has(member.userId),
  );

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <main className="scrollbar-thin min-h-0 flex-1 overflow-y-auto pb-20">
        <div className="border-b border-[#1f1f1f] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
                Members
              </h1>
              <p className="mt-0.5 font-mono text-xs text-[#737373]">
                {membersInTeam?.length} member
                {membersInTeam?.length !== 1 ? "s" : ""} in team
              </p>
            </div>
            <PermissionGate permission="canManageTeamMembers">
              <AddMembers teamId={id} />
            </PermissionGate>
          </div>
        </div>

        <div className="space-y-6 p-4 sm:px-6">
          <Card
            className="overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#101010] p-0"
            variant="transparent"
          >
            <Card.Content className="p-0">
              <div className="divide-y divide-[#1a1a1a]">
                {membersInTeam?.map((member) => (
                  <div
                    key={member.id}
                    className="group grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 transition-colors hover:bg-[#151515]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar
                        name={member.user.name}
                        email={member.user.email}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#fafafa]">
                          {member.user.name}
                          {member.userId === user?.id && (
                            <span className="ml-1.5 font-mono text-[10px] font-normal text-[#737373]">
                              (you)
                            </span>
                          )}
                        </p>
                        <p className="flex items-center gap-1 truncate text-xs text-[#737373]">
                          <Mail size={10} />
                          {member.user.email}
                        </p>
                      </div>
                    </div>

                    <Chip
                      variant="secondary"
                      size="sm"
                      className="gap-1 font-mono text-xs"
                    >
                      {member.role}
                    </Chip>

                    <PermissionGate permission={"canInviteMembers"}>
                      <div className="ml-auto">
                        {member.role !== "owner" && (
                          <RemoveMemberFromTeam
                            userId={member.userId}
                            teamId={id}
                          />
                        )}
                      </div>
                    </PermissionGate>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default TeamMembers;
