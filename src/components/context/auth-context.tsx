"use client";
import { getAuthenticatedUser } from "@/server-actions/users";
import { authClient } from "@/server/better-auth/client";
import { Card } from "@heroui/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "better-auth";
import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { LinkButton } from "@/components/link-button";
import WorkspaceLayoutSkeleton from "@/components/skeletons/workspace-layout-skeleton";
import { appCache } from "@/lib/cache";

type AuthContextType = {
  logout: () => void;
  user: User | undefined;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: user,
    isPending,
    isError,
    refetch,
    error,
  } = useQuery({
    queryKey: ["auth", "session"],
    queryFn: async () => {
      const res = await getAuthenticatedUser();
      if (!res.success) {
        throw new Error(res.message);
      }
      return res.user;
    },
    retry: false,
  });

  const logout = async () => {
    await authClient.signOut();
    queryClient.resetQueries();
    await appCache.clear();
    router.replace("/sign-in");
  };

  if (isPending) {
    return <WorkspaceLayoutSkeleton />;
  }

  if (isError) {
    if (error.message.includes("Unauthorized")) {
      return (
        <div className="flex h-screen items-center justify-center bg-[#090909] p-4">
          <Card className="mx-auto flex w-full max-w-md items-center justify-center rounded-[12px] border border-[#222222] bg-[#111111] p-7 text-center">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--danger)]/25 bg-[var(--danger)]/10 font-mono text-sm font-semibold text-[var(--danger)]">
              !
            </div>

            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
              Unauthorized
            </h2>

            <p className="mt-1.5 text-sm text-[#8f8f8f]">
              Please log in to continue to your workspace.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2.5">
              <LinkButton variant="outline" href="" onClick={() => refetch()}>
                Try Again
              </LinkButton>

              <LinkButton href="/sign-in">Go to Login</LinkButton>
            </div>
          </Card>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090909] p-4">
        <div className="w-full max-w-md rounded-[12px] border border-[#222222] bg-[#111111] p-7 text-center">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--warning)]/25 bg-[var(--warning)]/10 font-mono text-sm font-semibold text-[var(--warning)]">
            !
          </div>

          <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
            Something went wrong
          </h2>

          <p className="mt-1.5 text-sm text-[#8f8f8f]">
            We couldn&apos;t verify your session. Please try again.
          </p>

          <div className="mt-6 flex justify-center gap-2.5">
            <LinkButton variant="outline" href="" onClick={() => refetch()}>
              Retry
            </LinkButton>

            <LinkButton href="/sign-in">Go to Login</LinkButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
