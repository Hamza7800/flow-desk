"use client";

import { ConfirmModal } from "@/components/confirm-modal";
import { useCancelInvitation } from "@/hooks/use-invitations";
import { Button, Spinner } from "@heroui/react";
import { X } from "lucide-react";

const CancelInvitation = ({
  slug,
  inviteId,
}: {
  inviteId: string;
  slug: string;
}) => {
  const cancelMutation = useCancelInvitation(slug);
  return (
    <ConfirmModal
      title="Cancel Invitation"
      description="Are you sure you want to cancel this invitation?"
      confirmText="Cancel Invite"
      destructive
      isLoading={cancelMutation.isPending}
      onConfirm={(close) => {
        cancelMutation.mutate(inviteId, {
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
                  <X size={13} />
                  <span>Cancel</span>
                </div>
              )}
            </>
          )}
        </Button>
      }
    />
  );
};

export default CancelInvitation;
