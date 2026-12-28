"use client";
import type { ButtonProps } from "@heroui/react";
import type { VariantProps } from "tailwind-variants";

import { Button, buttonVariants } from "@heroui/react";
import { tv } from "tailwind-variants";
import { useRouter } from "next/navigation";

const myButtonVariants = tv({
  base: "text-sm font-medium tracking-[-0.01em] shadow-none transition-colors data-[pending=true]:opacity-40",
  defaultVariants: {
    radius: "md",
    variant: "primary",
  },
  extend: buttonVariants,
  variants: {
    radius: {
      full: "rounded-full",
      lg: "rounded-lg",
      md: "rounded-[6px]",
      sm: "rounded-[4px]",
    },
    size: {
      lg: "h-11 px-6 text-[15px]",
      md: "h-9 px-4 text-sm",
      sm: "h-8 px-3 text-[13px]",
      xl: "h-12 px-8 text-base",
    },
    variant: {
      primary:
        "bg-[#ededed] text-[#0a0a0a] hover:bg-white dark:bg-[#ededed] dark:text-[#0a0a0a] dark:hover:bg-white",
    },
  },
});

type MyButtonVariants = VariantProps<typeof myButtonVariants>;
export type MyButtonProps = Omit<ButtonProps, "className"> &
  MyButtonVariants & { className?: string; href: string };

export function LinkButton({
  className,
  href,
  radius,
  children,
  variant,
  ...props
}: MyButtonProps) {
  const router = useRouter();
  return (
    <Button
      onPress={() => {
        if (href) router.push(href);
      }}
      className={myButtonVariants({ className, radius, variant })}
      {...props}
    >
      {children}
    </Button>
  );
}
