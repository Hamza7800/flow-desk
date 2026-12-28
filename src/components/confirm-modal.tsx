import { AlertDialog, Button, Spinner, useOverlayState } from "@heroui/react";
import { type ReactNode } from "react";

const animationStyles = {
  backdrop: [
    "data-[entering]:duration-500",
    "data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)]",
    "data-[exiting]:duration-200",
    "data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
  ].join(" "),
  container: [
    "data-[entering]:animate-in",
    "data-[entering]:fade-in-0",
    "data-[entering]:slide-in-from-bottom-4",
    "data-[entering]:duration-500",
    "data-[entering]:ease-[cubic-bezier(0.25,1,0.5,1)]",
    "data-[exiting]:animate-out",
    "data-[exiting]:fade-out-0",
    "data-[exiting]:slide-out-to-bottom-2",
    "data-[exiting]:duration-200",
    "data-[exiting]:ease-[cubic-bezier(0.5,0,0.75,0)]",
  ].join(" "),
};

type ConfirmModalProps = {
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  destructive?: boolean;
  onConfirm: (close: () => void) => void;
  trigger?: ReactNode;
};

export const ConfirmModal = ({
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  destructive = false,
  onConfirm,
  trigger,
}: ConfirmModalProps) => {
  const state = useOverlayState();

  return (
    <>
      <AlertDialog isOpen={state.isOpen} onOpenChange={state.setOpen}>
        {trigger ? (
          <div onClick={() => state.open()}>{trigger}</div>
        ) : (
          <Button
            variant="outline"
            className="h-8 rounded-[6px] border-[#262626] bg-[#141414] text-xs font-medium text-[#ededed] hover:bg-[#1c1c1c]"
            onPress={() => state.open()}
          >
            Open
          </Button>
        )}
        <AlertDialog.Backdrop className={animationStyles.backdrop}>
          <AlertDialog.Container className={animationStyles.container}>
            <AlertDialog.Dialog className="rounded-[12px] border border-[#242424] bg-[#111111] sm:max-w-[420px]">
              <AlertDialog.CloseTrigger />

              <AlertDialog.Header>
                <AlertDialog.Heading className="tracking-[-0.02em] text-[#fafafa]">
                  {title}
                </AlertDialog.Heading>
              </AlertDialog.Header>

              <AlertDialog.Body>
                <p className="text-sm text-[#a1a1a1]">{description}</p>
              </AlertDialog.Body>

              <AlertDialog.Footer className="gap-2">
                <Button
                  slot="close"
                  variant="outline"
                  isPending={isLoading}
                  className="h-9 rounded-[6px] border-[#262626] bg-[#141414] px-3.5 text-[13px] font-medium text-[#c4c4c4] transition-colors hover:border-[#383838] hover:bg-[#1c1c1c] hover:text-[#fafafa]"
                >
                  {cancelText}
                </Button>

                <Button
                  isPending={isLoading}
                  onPress={() => onConfirm(state.close)}
                  className={
                    destructive
                      ? "h-9 rounded-[6px] bg-[#e5484d] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#ee5b60]"
                      : "h-9 rounded-[6px] bg-[#ededed] px-4 text-[13px] font-medium text-[#090909] transition-colors hover:bg-white"
                  }
                >
                  {({ isPending }) => (
                    <>
                      {isPending ? <Spinner color="current" size="sm" /> : null}
                      {confirmText}
                    </>
                  )}
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
};
