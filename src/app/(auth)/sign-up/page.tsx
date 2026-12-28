"use client";

import { SignUpSchema, type SignUpSchemaType } from "@/zod-schema/auth-schema";
import { authClient } from "@/server/better-auth/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
  toast,
} from "@heroui/react";
import Link from "next/link";
import Image from "next/image";

const SignUpUser = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const form = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { handleSubmit, control } = form;

  const sigUpAction = async (values: SignUpSchemaType) => {
    const parsedInput = SignUpSchema.safeParse(values);
    if (!parsedInput.success) {
      throw new Error("Invalid Data");
    }

    const res = await authClient.signUp.email({
      name: parsedInput.data.name,
      email: parsedInput.data.email,
      password: parsedInput.data.password,
    });

    if (res.error) {
      throw new Error(res.error.message ?? "Unable to create account");
    }
    return res.data;
  };

  const onSubmit = async (values: SignUpSchemaType) => {
    setIsSubmitting(true);
    try {
      await sigUpAction(values);

      toast.success("Account created");
      setIsSubmitting(false);
      router.push("/onboarding");
    } catch (error: unknown) {
      setIsSubmitting(false);
      toast.danger(
        error instanceof Error ? error.message : "Unable to create account",
      );
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090909] p-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative w-full max-w-sm">
        <div className="mb-7 flex flex-col items-center text-center">
          <Link
            href="/"
            className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#222222] bg-[#111111] transition-colors hover:border-[#333333]"
          >
            <Image
              width={26}
              height={26}
              alt="Flow Desk"
              src="/flow-logo.png"
              className="h-6 w-6 object-contain"
            />
          </Link>
          <h1 className="text-xl font-semibold tracking-[-0.03em] text-[#fafafa]">
            Create your Flow Desk account
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Set up your profile to start collaborating
          </p>
        </div>

        <div className="rounded-[12px] border border-[#222222] bg-[#111111] p-6">
          <Form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(onSubmit)}
          >
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState }) => (
                <TextField {...field} isInvalid={fieldState.invalid}>
                  <Label className="mb-1.5 block text-xs font-medium text-[#a1a1a1]">
                    Full Name
                  </Label>
                  <Input variant="secondary" placeholder="Alex Rivera" />
                  <FieldError className="mt-1 text-xs text-[var(--danger)]">
                    {fieldState.error?.message}
                  </FieldError>
                </TextField>
              )}
            />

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
                  <Input variant="secondary" placeholder="name@company.com" />
                  <FieldError className="mt-1 text-xs text-[var(--danger)]">
                    {fieldState.error?.message}
                  </FieldError>
                </TextField>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  type="password"
                  isInvalid={fieldState.invalid}
                >
                  <Label className="mb-1.5 block text-xs font-medium text-[#a1a1a1]">
                    Password
                  </Label>
                  <Input variant="secondary" placeholder="••••••••" />
                  <FieldError className="mt-1 text-xs text-[var(--danger)]">
                    {fieldState.error?.message}
                  </FieldError>
                </TextField>
              )}
            />

            <div className="mt-1">
              <Button
                isPending={isSubmitting}
                type="submit"
                fullWidth
                className="h-9 rounded-[6px] bg-[#ededed] text-[13px] font-medium text-[#090909] transition-colors hover:bg-white"
              >
                {({ isPending }) => (
                  <span className="flex items-center justify-center gap-2">
                    {isPending && <Spinner color="current" size="sm" />}
                    {isPending ? "Creating account..." : "Create Account"}
                  </span>
                )}
              </Button>
            </div>
          </Form>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-sm text-[#8f8f8f]">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => router.push("/sign-in")}
              className="font-medium text-[#ededed] underline decoration-[#404040] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Log in
            </button>
          </p>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="font-mono text-xs text-[#666666] transition-colors hover:text-[#a1a1a1]"
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpUser;
