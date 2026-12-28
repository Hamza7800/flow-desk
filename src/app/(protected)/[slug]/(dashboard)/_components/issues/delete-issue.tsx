import { ConfirmModal } from "@/components/confirm-modal";
import { useDeleteIssue } from "@/hooks/use-issues";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";

const DeleteIssue = ({
  issueId,
  teamId,
  projectId,
}: {
  teamId: string;
  projectId: string;
  issueId: string;
}) => {
  const router = useRouter();
  const { mutate, isPending } = useDeleteIssue(teamId, projectId);

  return (
    <ConfirmModal
      title="Delete Issue Permanently"
      description="This action will delete your issue and all related data."
      confirmText="Delete Issue"
      destructive
      isLoading={isPending}
      onConfirm={(close) => {
        mutate(issueId, {
          onSuccess: () => {
            close();
            router.back();
          },
        });
      }}
      trigger={
        <Button
          fullWidth
          variant="outline"
          className="h-9 rounded-[6px] border border-[#e5484d]/30 bg-[#e5484d]/10 text-[13px] font-medium text-[#ff6b6f] transition-colors hover:border-[#e5484d]/50 hover:bg-[#e5484d]/18"
        >
          Delete Issue
        </Button>
      }
    />
  );
};

export default DeleteIssue;
