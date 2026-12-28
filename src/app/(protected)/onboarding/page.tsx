import OrganizationForm from "@/components/forms/organization-form";
import { getUserListOrganizations } from "@/server-actions/organization";
import { auth } from "@/server/better-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const Content = async () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#090909] px-4">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-7 text-center">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#737373] uppercase">
            Onboarding
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#fafafa]">
            Create your workspace
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Workspaces keep your projects, teams, and issues organized
          </p>
        </div>

        <div className="rounded-[12px] border border-[#222222] bg-[#111111] p-6">
          <OrganizationForm mode="create" />
          <p className="mt-6 border-t border-[#1e1e1e] pt-4 text-center text-xs text-[#737373]">
            You can create more workspaces or invite teammates after setup.
          </p>
        </div>
      </div>
    </div>
  );
};

export default async function OnboardingPage() {
  const orgsRes = await getUserListOrganizations();
  if (orgsRes.success && orgsRes.data && orgsRes.data.length > 0) {
    await auth.api.setActiveOrganization({
      body: {
        organizationId: orgsRes.data[0]?.id,
        organizationSlug: orgsRes.data[0]?.slug,
      },
      headers: await headers(),
    });
    redirect(`/${orgsRes.data[0]?.slug}`);
  }

  return <Content />;
}
