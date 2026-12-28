import { ConfirmModal } from "@/components/confirm-modal";
import { useRemoveTeam } from "@/hooks/use-teams";
import { Button } from "@heroui/react";

const DeleteTeams = ({ teamId, orgId }: { orgId: string; teamId: string }) => {
  const { mutate, isPending } = useRemoveTeam(orgId ?? "");

  return (
    <ConfirmModal
      title="Delete Team Permanently"
      description="This action will delete your team and all related data including members, and projects."
      confirmText="Delete Team"
      destructive
      isLoading={isPending}
      onConfirm={(close) => {
        mutate(teamId, {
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
          Delete Team
        </Button>
      }
    />
  );
};

export default DeleteTeams;
