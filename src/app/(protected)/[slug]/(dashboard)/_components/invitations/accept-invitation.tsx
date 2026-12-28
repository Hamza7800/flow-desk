import { ConfirmModal } from "@/components/confirm-modal";
import { useAcceptInvitation } from "@/hooks/use-invitations";
import { Button, Spinner } from "@heroui/react";
import { Check } from "lucide-react";

const AcceptInvitation = ({
  slug,
  inviteId,
}: {
  inviteId: string;
  slug: string;
}) => {
  const acceptMutation = useAcceptInvitation(slug);

  return (
    <ConfirmModal
      title="Accept Invitation"
      description="Are you sure you want to accept this invitation?"
      confirmText="Accept"
      isLoading={acceptMutation.isPending}
      onConfirm={(close) => {
        acceptMutation.mutate(inviteId, {
          onSuccess: () => {
            close();
          },
        });
      }}
      trigger={
        <Button
          size="sm"
          className="h-8 rounded-[6px] bg-[#ededed] px-3 text-xs font-medium text-[#090909] transition-colors hover:bg-white"
        >
          {({ isPending }) => (
            <>
              {isPending ? (
                <Spinner color="current" size="sm" />
              ) : (
                <div className="flex items-center gap-1.5">
                  <Check size={13} />
                  <span>Accept</span>
                </div>
              )}
            </>
          )}
        </Button>
      }
    />
  );
};

export default AcceptInvitation;
