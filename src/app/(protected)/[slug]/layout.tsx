import OrganizationProvider from "@/components/context/organization-client-context";
import { LinkButton } from "@/components/link-button";
import WorkspaceLayoutSkeleton from "@/components/skeletons/workspace-layout-skeleton";
import { getOrganization } from "@/server-actions/organization";
import { Card } from "@heroui/react";
import { Suspense, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

const Content = async ({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) => {
  try {
    const [orgRes] = await Promise.all([
      getOrganization(slug),
      // getUserListOrganizations(),
      // getUserTeamsCurrentOrg(),
    ]);

    if (!orgRes.success) {
      throw Error(orgRes.message);
    }

    if (!orgRes.data) {
      throw new Error("Organization not found");
    }

    return (
      <OrganizationProvider
        slug={slug}
        initialData={{
          initialOrg: orgRes.data,
          // initialUserOrgs: userOrgsRes.data,
          // initialTeams: userTeamsRes.data,
        }}
      >
        {children}
      </OrganizationProvider>
    );
  } catch (error: any) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#090909] p-4">
        <Card className="mx-auto flex w-full max-w-md items-center justify-center rounded-[12px] border border-[#222222] bg-[#111111] p-7 text-center">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--danger)]/25 bg-[var(--danger)]/10 font-mono text-sm font-semibold text-[var(--danger)]">
            !
          </div>

          <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
            Workspace Not Found
          </h2>

          <p className="mt-1.5 text-sm text-[#8f8f8f]">{error?.message}</p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <LinkButton href="/">Home</LinkButton>
          </div>
        </Card>
      </div>
    );
  }
};

const WorkspaceMainLayout = async ({ children, params }: Props) => {
  const { slug } = await params;
  return (
    <Suspense fallback={<WorkspaceLayoutSkeleton />}>
      <Content slug={slug}>{children}</Content>
    </Suspense>
  );
};

export default WorkspaceMainLayout;
