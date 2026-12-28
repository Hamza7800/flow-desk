import { getUserListOrganizations } from "@/server-actions/organization";
import { auth } from "@/server/better-auth";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import OrganizationCard from "./_components/org-card";

export default async function UserOrganizations() {
  const result = await getUserListOrganizations();
  const organizations = result.success ? (result.data ?? []) : [];
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="relative flex min-h-screen flex-col bg-[#090909]">
      <div className="flex items-center justify-between border-b border-[#1f1f1f] px-6 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            width={24}
            height={24}
            alt="Flow Desk"
            src="/flow-logo.png"
            className="h-6 w-6 object-contain"
          />
          <span className="text-sm font-semibold tracking-[-0.02em] text-[#fafafa]">
            Flow Desk
          </span>
        </Link>

        {session?.user?.email && (
          <div className="text-right">
            <p className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
              Signed in as
            </p>
            <p className="text-xs font-medium text-[#c4c4c4]">
              {session.user.email}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-20">
        <div className="mb-7 text-center">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#737373] uppercase">
            Workspaces
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#fafafa]">
            Select a workspace
          </h1>
          <p className="mt-1 text-sm text-[#8f8f8f]">
            Choose an organization below to open its dashboard
          </p>
        </div>

        <div className="w-full max-w-[520px] overflow-hidden rounded-[12px] border border-[#222222] bg-[#101010]">
          {organizations.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[#737373]">
              No workspaces found. Create your first workspace below.
            </div>
          ) : (
            <div className="divide-y divide-[#1e1e1e]">
              {organizations.map((org, i) => (
                <OrganizationCard key={org.id} org={org} index={i} />
              ))}
            </div>
          )}

          <div className="border-t border-[#1e1e1e] bg-[#0c0c0c] px-5 py-3.5">
            <Link
              href="/create-new-org"
              className="flex items-center gap-2.5 text-sm font-medium text-[#a1a1a1] transition-colors hover:text-[#fafafa]"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-[#2a2a2a] bg-[#161616] transition-colors">
                <Plus size={12} />
              </div>
              Create new workspace
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
