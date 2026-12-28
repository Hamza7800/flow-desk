"use client";

import { SignInSchema, type SignInSchemaType } from "@/zod-schema/auth-schema";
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
import Image from "next/image";
import Link from "next/link";

const SignUser = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const form = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit, control } = form;

  const loginAction = async (values: SignInSchemaType) => {
    const parsedInput = SignInSchema.safeParse(values);
    if (!parsedInput.success) {
      throw new Error("Invalid Data");
    }

    const res = await authClient.signIn.email({
      email: parsedInput.data.email,
      password: parsedInput.data.password,
    });

    if (res.error) {
      throw new Error(res.error.message ?? "User Not Found");
    }
    return res.data;
  };

  const onSubmit = async (values: SignInSchemaType) => {
    setIsSubmitting(true);
    try {
      await loginAction(values);

      toast.success("Login Success");
      setIsSubmitting(false);
      router.push("/organizations");
    } catch (error: unknown) {
      setIsSubmitting(false);
      toast.danger(error instanceof Error ? error.message : "Sign in failed");
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);

    try {
      await loginAction({
        email: "alex@demo.com",
        password: "demo1234",
      });

      toast.success("Logged in as demo user");
      router.push("/organizations");
    } catch (error: unknown) {
      toast.danger(
        error instanceof Error ? error.message : "Demo login failed",
      );
    } finally {
      setIsSubmitting(false);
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
            Log in to Flow Desk
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Enter your credentials or launch the demo workspace
          </p>
        </div>

        <div className="rounded-[12px] border border-[#222222] bg-[#111111] p-6">
          <Form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(onSubmit)}
          >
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

            <div className="mt-1 flex flex-col gap-2.5">
              <Button
                isPending={isSubmitting}
                type="submit"
                fullWidth
                className="h-9 rounded-[6px] bg-[#ededed] text-[13px] font-medium text-[#090909] transition-colors hover:bg-white"
              >
                {({ isPending }) => (
                  <span className="flex items-center justify-center gap-2">
                    {isPending && <Spinner color="current" size="sm" />}
                    {isPending ? "Signing in..." : "Continue with Email"}
                  </span>
                )}
              </Button>
              <Button
                variant="outline"
                isPending={isSubmitting}
                onClick={handleDemoLogin}
                fullWidth
                className="h-9 rounded-[6px] border-[#262626] bg-[#141414] text-[13px] font-medium text-[#ededed] transition-colors hover:border-[#383838] hover:bg-[#1c1c1c]"
              >
                {({ isPending }) => (
                  <span className="flex items-center justify-center gap-2">
                    {isPending && <Spinner color="current" size="sm" />}
                    {isPending ? "Signing in..." : "Try Demo Account"}
                  </span>
                )}
              </Button>
            </div>
          </Form>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-sm text-[#8f8f8f]">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => router.push("/sign-up")}
              className="font-medium text-[#ededed] underline decoration-[#404040] underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Sign up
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

export default SignUser;
