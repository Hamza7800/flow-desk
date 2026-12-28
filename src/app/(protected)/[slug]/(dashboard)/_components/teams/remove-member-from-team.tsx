"use client";

import { ConfirmModal } from "@/components/confirm-modal";
import { useRemoveMemberFromTeam } from "@/hooks/use-teams";
import { Button, Spinner } from "@heroui/react";
import { X } from "lucide-react";

interface TeamRemoveProps {
  teamId: string;
  userId: string;
}

export function RemoveMemberFromTeam({ teamId, userId }: TeamRemoveProps) {
  const removeMutation = useRemoveMemberFromTeam(teamId);

  return (
    <ConfirmModal
      title="Remove Member"
      description="Are you sure you want to remove this member from the team?"
      confirmText="Remove"
      destructive
      isLoading={removeMutation.isPending}
      onConfirm={(close) => {
        removeMutation.mutate(
          { teamId, userId },
          {
            onSuccess: () => {
              close();
            },
          },
        );
      }}
      trigger={
        <Button
          size="sm"
          variant="outline"
          className="h-8 rounded-[6px] border-[#262626] bg-[#141414] px-3 text-xs font-medium text-[#c4c4c4] transition-colors hover:border-[#e5484d]/40 hover:bg-[#e5484d]/10 hover:text-[#ff6b6f]"
        >
          {({ isPending }) => (
            <>
              {isPending ? (
                <Spinner color="current" size="sm" />
              ) : (
                <div className="flex items-center gap-1.5">
                  <X size={13} />
                  <span>Remove</span>
                </div>
              )}
            </>
          )}
        </Button>
      }
    />
  );
}
