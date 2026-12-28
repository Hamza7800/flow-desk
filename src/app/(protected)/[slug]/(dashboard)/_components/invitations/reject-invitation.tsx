"use client";

import { ConfirmModal } from "@/components/confirm-modal";
import { useRejectInvitation } from "@/hooks/use-invitations";
import { Button, CloseIcon, Spinner } from "@heroui/react";

const RejectInvitation = ({
  slug,
  inviteId,
}: {
  inviteId: string;
  slug: string;
}) => {
  const rejectMutation = useRejectInvitation(slug);
  return (
    <ConfirmModal
      title="Reject Invitation"
      description="Are you sure you want to reject this invitation?"
      confirmText="Reject"
      destructive
      isLoading={rejectMutation.isPending}
      onConfirm={(close) => {
        rejectMutation.mutate(inviteId, {
          onSuccess: () => {
            close();
          },
        });
      }}
      trigger={
        <Button
          size="sm"
          variant="outline"
          className="h-8 rounded-[6px] border-[#262626] bg-[#141414] px-3 text-xs font-medium text-[#c4c4c4] transition-colors hover:border-[#383838] hover:bg-[#1c1c1c] hover:text-[#fafafa]"
        >
          {({ isPending }) => (
            <>
              {isPending ? (
                <Spinner color="current" size="sm" />
              ) : (
                <div className="flex items-center gap-1.5">
                  <CloseIcon />
                  <span>Reject</span>
                </div>
              )}
            </>
          )}
        </Button>
      }
    />
  );
};

export default RejectInvitation;
