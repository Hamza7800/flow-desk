"use client";
import TeamForm from "@/app/(protected)/[slug]/(dashboard)/_components/teams/form";
import { Card } from "@heroui/react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useTeam } from "@/hooks/use-teams";
import { LoadingState } from "@/components/loading-state";
import { EmptyState } from "@/components/empty-state";
import { ArrowRight, UserSquare } from "lucide-react";
import DeleteTeams from "@/app/(protected)/[slug]/(settings)/settings/_components/delete-teams";

const TeamInfoPage = () => {
  const { slug, id } = useParams<{ slug: string; id: string }>();
  const { data, isPending } = useTeam(id);
  const router = useRouter();

  if (isPending) {
    return <LoadingState variant="settings" label="Loading Team" />;
  }

  if (!data && !isPending) {
    return (
      <EmptyState
        icon={UserSquare}
        title="No Team Found"
        description="The team you're looking for doesn't exist."
        action={{
          label: "Home",
          onClick: () => router.push(`/${slug}/`),
        }}
      />
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <main className="scrollbar-thin mx-auto min-h-0 w-full max-w-lg flex-1 overflow-y-auto pb-20">
        <div className="px-4 py-4">
          <p className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
            Team Settings
          </p>
          <h1 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
            {data?.name}
          </h1>
        </div>

        <div className="space-y-4 px-2">
          <Card className="rounded-[10px] border border-[#222222] bg-[#111111] p-4">
            <Card.Content className="p-0">
              <TeamForm defaultValue={data?.name} mode="edit" teamId={id} />
            </Card.Content>
          </Card>

          <Link className="block" href={`/${slug}/settings/teams/${id}/members`}>
            <Card className="w-full flex-row items-center justify-between rounded-[10px] border border-[#222222] bg-[#111111] transition-colors hover:border-[#333333] hover:bg-[#161616]">
              <Card.Header>
                <Card.Title className="text-sm font-medium text-[#fafafa]">
                  Members
                </Card.Title>
                <Card.Description className="text-xs text-[#8f8f8f]">
                  View and manage team members
                </Card.Description>
              </Card.Header>
              <Card.Footer>
                <ArrowRight size={15} className="text-[#8f8f8f]" />
              </Card.Footer>
            </Card>
          </Link>

          <Card className="rounded-[10px] border border-[#222222] bg-[#111111] p-2">
            <Card.Content className="p-0">
              <DeleteTeamCard
                teamId={data?.id ?? ""}
                orgId={data?.organizationId ?? ""}
              />
            </Card.Content>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default TeamInfoPage;

const DeleteTeamCard = ({
  teamId,
  orgId,
}: {
  orgId: string;
  teamId: string;
}) => {
  return (
    <Card className="w-full flex-row justify-between">
      <Card.Header>
        <Card.Title>Delete Team</Card.Title>
        <Card.Description>Delete your team permanently</Card.Description>
      </Card.Header>
      <Card.Footer>
        <DeleteTeams teamId={teamId ?? ""} orgId={orgId ?? ""} />
      </Card.Footer>
    </Card>
  );
};
