"use client";

import { useUserInvitations } from "@/hooks/use-invitations";
import { Card, Chip } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import AcceptInvitation from "@/app/(protected)/[slug]/(dashboard)/_components/invitations/accept-invitation";
import RejectInvitation from "@/app/(protected)/[slug]/(dashboard)/_components/invitations/reject-invitation";
import { LoadingState } from "@/components/loading-state";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";
import { Avatar } from "@/components/avatar";
import { Mail, MailCheckIcon, Mails } from "lucide-react";

const Page = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    data: invitations,
    isPending,
    isError,
    error,
    refetch,
  } = useUserInvitations(slug);
  const router = useRouter();

  if (isPending) {
    return <LoadingState label="Loading Invitations" />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load invitations"
        message={error?.message}
        onRetry={() => refetch()}
        homeHref={`/${slug}`}
      />
    );
  }

  if (!isPending && !invitations?.length) {
    return (
      <EmptyState
        icon={MailCheckIcon}
        title="No Invitations"
        description="You don't have any invitations right now."
        action={{
          label: "Home",
          onClick: () => router.push(`/${slug}/`),
        }}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-[#1f1f1f] px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
              Invitations
            </h1>
            <p className="mt-0.5 font-mono text-xs text-[#737373]">
              {invitations?.length} invite
              {invitations?.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-4 sm:px-6">
        <Card className="overflow-hidden rounded-[10px] border border-[#1f1f1f] bg-[#101010] p-0">
          <Card.Header className="border-b border-[#1a1a1a] px-4 py-3">
            <div className="flex items-center gap-2">
              <Mails size={14} className="text-[#8f8f8f]" />
              <Card.Title className="text-sm font-medium text-[#ededed]">
                Pending Invitations
              </Card.Title>
              <Chip
                variant="secondary"
                size="sm"
                className="ml-auto font-mono text-xs"
              >
                {invitations?.length}
              </Chip>
            </div>
          </Card.Header>

          <Card.Content className="p-0">
            <div className="grid grid-cols-[1fr_auto_1fr] gap-4 border-b border-[#1a1a1a] bg-[#0c0c0c] px-4 py-2 font-mono text-[10px] font-medium tracking-wider text-[#666666] uppercase">
              <span>Member</span>
              <span>Role</span>
              <span></span>
            </div>

            <div className="divide-y divide-[#1a1a1a]">
              {invitations?.map((invite) => (
                <div
                  key={invite.id}
                  className="group grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 transition-colors hover:bg-[#151515]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={""} email={invite.email} />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate text-xs text-[#c4c4c4]">
                        <Mail size={11} className="text-[#737373]" />
                        {invite.email}
                      </p>
                    </div>
                  </div>

                  <Chip
                    variant="secondary"
                    size="sm"
                    className="gap-1 font-mono text-xs"
                  >
                    {invite.role}
                  </Chip>

                  <div className="ml-auto">
                    <div className="flex space-x-2">
                      <RejectInvitation slug={slug} inviteId={invite.id} />
                      <AcceptInvitation slug={slug} inviteId={invite.id} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
};

export default Page;
