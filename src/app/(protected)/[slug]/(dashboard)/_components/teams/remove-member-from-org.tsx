"use client";

import { ConfirmModal } from "@/components/confirm-modal";
import { useRemoveMember } from "@/hooks/use-organizations";
import { Button, Spinner } from "@heroui/react";
import { X } from "lucide-react";

interface Props {
  userId: string;
  isCurrentUser: boolean;
}

export function RemoveMemberFromOrg({ userId, isCurrentUser }: Props) {
  const removeMutation = useRemoveMember(isCurrentUser ? "leave" : "remove");

  return (
    <ConfirmModal
      title="Remove Member"
      description="Are you sure you want to remove this member?"
      confirmText="Remove"
      destructive
      isLoading={removeMutation.isPending}
      onConfirm={(close) => {
        removeMutation.mutate(
          { userId },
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
