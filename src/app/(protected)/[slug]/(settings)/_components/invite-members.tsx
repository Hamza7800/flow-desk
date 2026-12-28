"use client";

import { useSendInvitation } from "@/hooks/use-invitations";
import { type InviteType, inviteSchema } from "@/zod-schema/invite-schema";
import { Envelope } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  Spinner,
  TextField,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

type Props = {
  slug: string;
  orgId: string;
  teamId?: string;
  isOpen: boolean;
  setOpen: (val: boolean) => void;
  onOpenChange: (val: boolean) => void;
  heading: string;
};

const InviteMembers = ({
  orgId,
  slug,
  teamId,
  isOpen,
  setOpen,
  onOpenChange,
  heading,
}: Props) => {
  const inviteMutation = useSendInvitation(orgId, slug, teamId);

  const form = useForm<InviteType>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      email: "",
    },
  });

  const { handleSubmit, control } = form;

  const onSubmit = async (values: InviteType) => {
    inviteMutation.mutate(values, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => onOpenChange(open)}>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="z-[999] rounded-[12px] border border-[#242424] bg-[#111111] sm:max-w-md">
            <Form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Icon className="rounded-[8px] border border-[#262626] bg-[#171717] text-[#ededed]">
                  <Envelope className="size-4" />
                </Modal.Icon>
                <Modal.Heading className="tracking-[-0.02em] text-[#fafafa]">
                  {heading}
                </Modal.Heading>
              </Modal.Header>
              <Modal.Body className="px-1 py-3">
                <Controller
                  control={control}
                  name="email"
                  render={({ field, fieldState }) => (
                    <TextField
                      {...field}
                      type="email"
                      isInvalid={fieldState.invalid}
                    >
                      <Label className="mb-1.5 block text-xs font-medium text-[#a1a1a1]">
                        Email Address
                      </Label>
                      <Input
                        variant="secondary"
                        placeholder="name@company.com"
                      />
                      <FieldError className="mt-1 text-xs text-[var(--danger)]">
                        {fieldState.error?.message}
                      </FieldError>
                    </TextField>
                  )}
                />
              </Modal.Body>
              <Modal.Footer className="gap-2">
                <Button
                  onPress={() => setOpen(false)}
                  variant="outline"
                  className="h-9 rounded-[6px] border-[#262626] bg-[#141414] px-3.5 text-[13px] font-medium text-[#c4c4c4] transition-colors hover:border-[#383838] hover:bg-[#1c1c1c] hover:text-[#fafafa]"
                >
                  Cancel
                </Button>
                <Button
                  isPending={inviteMutation.isPending}
                  type="submit"
                  className="h-9 rounded-[6px] bg-[#ededed] px-4 text-[13px] font-medium text-[#090909] transition-colors hover:bg-white"
                >
                  {({ isPending }) => (
                    <>
                      {isPending ? <Spinner color="current" size="sm" /> : null}
                      Invite Member
                    </>
                  )}
                </Button>
              </Modal.Footer>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default InviteMembers;
