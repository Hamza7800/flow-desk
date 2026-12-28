import OrganizationForm from "@/components/forms/organization-form";
import Link from "next/link";

const Content = () => {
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
            New Workspace
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#fafafa]">
            Create a new workspace
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Set a workspace name and URL slug for your team
          </p>
        </div>

        <div className="rounded-[12px] border border-[#222222] bg-[#111111] p-6">
          <OrganizationForm mode="create" />
        </div>

        <div className="mt-5 text-center">
          <Link
            href="/organizations"
            className="font-mono text-xs text-[#737373] transition-colors hover:text-[#ededed]"
          >
            ← Back to workspaces
          </Link>
        </div>
      </div>
    </div>
  );
};

export default async function CreateNewOrgPage() {
  return <Content />;
}
