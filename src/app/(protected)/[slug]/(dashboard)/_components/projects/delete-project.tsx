import { ConfirmModal } from "@/components/confirm-modal";
import { useDeleteProject } from "@/hooks/use-projects";
import { Button } from "@heroui/react";

const DeleteProject = ({
  projectId,
  orgId,
  teamId,
}: {
  projectId: string;
  orgId: string;
  teamId: string;
}) => {
  const { mutate, isPending } = useDeleteProject(orgId, teamId);

  return (
    <ConfirmModal
      title="Delete Project Permanently"
      description="This action will delete your project."
      confirmText="Delete Project"
      destructive
      isLoading={isPending}
      onConfirm={(close) => {
        mutate(projectId, {
          onSuccess: () => {
            close();
          },
        });
      }}
      trigger={
        <Button
          fullWidth
          variant="outline"
          className="h-9 rounded-[6px] border border-[#e5484d]/30 bg-[#e5484d]/10 text-[13px] font-medium text-[#ff6b6f] transition-colors hover:border-[#e5484d]/50 hover:bg-[#e5484d]/18"
        >
          Delete Project
        </Button>
      }
    />
  );
};

export default DeleteProject;
