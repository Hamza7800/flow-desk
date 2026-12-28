"use client";

import { ConfirmModal } from "@/components/confirm-modal";
import { useOrganizationDelete } from "@/hooks/use-organizations";
import { Button } from "@heroui/react";
import { useParams } from "next/navigation";

const DeleteWorkspace = () => {
  const { slug } = useParams<{ slug: string }>();
  const { mutate, isPending } = useOrganizationDelete();
  return (
    <ConfirmModal
      title="Delete Workspace Permanently"
      description="This action will delete your workspace and all related data including members, teams, and projects."
      confirmText="Delete Workspace"
      destructive
      isLoading={isPending}
      onConfirm={(close) => {
        mutate(slug, {
          onSuccess: () => {
            close();
          },
        });
      }}
      trigger={
        <Button
          variant="outline"
          className="h-9 rounded-[6px] border border-[#e5484d]/30 bg-[#e5484d]/10 px-3.5 text-[13px] font-medium text-[#ff6b6f] transition-colors hover:border-[#e5484d]/50 hover:bg-[#e5484d]/18"
        >
          Delete Workspace
        </Button>
      }
    />
  );
};
export default DeleteWorkspace;
