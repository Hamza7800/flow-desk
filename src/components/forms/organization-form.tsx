"use client";

import { useEffect } from "react";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";
import { authClient } from "@/server/better-auth/client";
import { Controller, useForm } from "react-hook-form";
import {
  organizationSchema,
  type OrganizationSchemaType,
} from "@/zod-schema/organization-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useCreateOrganization,
  useUpdateOrganization,
} from "@/hooks/use-organizations";
import { LoadingState } from "../loading-state";
import { cn } from "@/lib/utils";

type Props = {
  mode: "edit" | "create";
  initialData?: Partial<OrganizationSchemaType>;
  organizationId?: string;
};

const OrganizationForm = ({ mode, initialData, organizationId }: Props) => {
  const createMutation = useCreateOrganization();
  const updateMutation = useUpdateOrganization();
  const { data: session } = authClient.useSession();

  const { handleSubmit, control, setValue, reset } =
    useForm<OrganizationSchemaType>({
      resolver: zodResolver(organizationSchema),
      defaultValues: initialData ?? {
        name: "",
        slug: "",
      },
    });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const generateSlug = (name: string) => {
    return name
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const onSubmit = async (values: OrganizationSchemaType) => {
    if (mode === "create") {
      createMutation.mutate(values);
    } else {
      updateMutation.mutate({ id: organizationId!, values });
    }
  };

  if (!session) {
    return <LoadingState variant="form" />;
  }

  const isPending = updateMutation.isPending || createMutation.isPending;

  return (
    <div className="w-full">
      <Form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="name"
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              onChange={(value) => {
                field.onChange(value);
                if (mode === "create") {
                  setValue("slug", generateSlug(value), {
                    shouldValidate: true,
                  });
                }
              }}
              isInvalid={fieldState.invalid}
              className={cn(
                "relative",
                mode === "edit"
                  ? "flex-row items-center justify-between gap-4"
                  : "flex-col gap-1.5",
              )}
            >
              <Label className="text-xs font-medium text-[#a1a1a1]">
                Workspace Name
              </Label>
              <Input
                variant="secondary"
                className={cn(mode === "create" && "w-full")}
                placeholder="Acme Engineering"
              />
              <FieldError className="mt-1 text-xs text-[var(--danger)]">
                {fieldState.error?.message}
              </FieldError>
            </TextField>
          )}
        />
        <Controller
          control={control}
          name="slug"
          render={({ field, fieldState }) => (
            <TextField
              className={cn(
                "relative",
                mode === "edit"
                  ? "flex-row items-center justify-between gap-4"
                  : "flex-col gap-1.5",
              )}
              {...field}
              isInvalid={fieldState.invalid}
            >
              <Label className="text-xs font-medium text-[#a1a1a1]">
                Workspace Slug
              </Label>
              <Input
                className={cn("font-mono text-xs", mode === "create" && "w-full")}
                variant="secondary"
                placeholder="acme-engineering"
              />
              <FieldError className="mt-1 text-xs text-[var(--danger)]">
                {fieldState.error?.message}
              </FieldError>
            </TextField>
          )}
        />
        <Button
          isPending={isPending}
          type="submit"
          fullWidth={mode === "create"}
          className={cn(
            "h-9 rounded-[6px] bg-[#ededed] px-4 text-[13px] font-medium text-[#090909] transition-colors hover:bg-white",
            mode === "edit" && "ml-auto",
          )}
        >
          {({ isPending: pending }) => (
            <>
              {pending ? <Spinner color="current" size="sm" /> : null}
              {mode === "create" ? "Create Workspace" : "Save Changes"}
            </>
          )}
        </Button>
      </Form>
    </div>
  );
};

export default OrganizationForm;
