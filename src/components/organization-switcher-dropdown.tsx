"use client";

import {
  Check,
  ChevronsUpDown,
  LogOut,
  Plus,
  Settings,
  UserSquare2,
  UsersRoundIcon,
} from "lucide-react";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import { Button, Skeleton } from "@heroui/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useOrganizationsList,
  useSetOrgActive,
} from "@/hooks/use-organizations";
import { useOrganizationContext } from "./context/organization-client-context";
import { useAuth } from "./context/auth-context";
import { useCurrentMemberRole } from "@/hooks/use-member-role";
import { useParams, useRouter } from "next/navigation";

export function OrganizationSwitcherDropdown() {
  const action = useSetOrgActive();
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const { org: activeOrg } = useOrganizationContext();
  const { user, logout } = useAuth();
  const { data: memberRole } = useCurrentMemberRole();
  const { data: organizations, isPending } = useOrganizationsList();

  const isAllowed = memberRole === "admin" || memberRole === "owner";

  if (isPending) return <Skeleton className="h-9 w-full rounded-[6px]" />;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-9 w-full justify-start gap-2 rounded-[6px] border-[#242424] bg-[#111111] px-2.5 text-left transition-colors hover:border-[#333333] hover:bg-[#171717] hover:text-[#fafafa]"
            >
              <div className="flex aspect-square size-5 shrink-0 items-center justify-center rounded-[4px] border border-[#2c2c2c] bg-[#1a1a1a] font-mono text-[11px] font-semibold text-[#ededed]">
                {activeOrg?.name?.[0]?.toUpperCase()}
              </div>
              <span className="flex-1 truncate text-[13px] font-medium text-[#ededed]">
                {activeOrg?.name}
              </span>
              <ChevronsUpDown size={13} className="shrink-0 text-[#737373]" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-[250px] rounded-[8px] border-[#242424] bg-[#111111] p-1.5 text-[#ededed] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)]"
            align="start"
            side="bottom"
          >
            <DropdownMenuLabel className="px-2 py-1.5 font-mono text-[11px] font-normal text-[#737373]">
              {user?.email}
            </DropdownMenuLabel>

            {organizations?.map((org) => (
              <DropdownMenuItem
                key={org.id}
                className="mb-0.5 gap-2 rounded-[5px] px-2 py-1.5 focus:bg-[#1a1a1a] focus:text-[#fafafa]"
                onSelect={() => {
                  if (org.id === activeOrg?.id) return;
                  action.mutate({ id: org.id, slug: org.slug });
                }}
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border border-[#2c2c2c] bg-[#1a1a1a] font-mono text-[10px] font-semibold text-[#ededed]">
                  {org.name[0]?.toUpperCase()}
                </div>
                <span className="flex-1 truncate text-[13px]">{org.name}</span>
                {activeOrg?.id === org.id && (
                  <Check size={13} className="text-[var(--accent)]" />
                )}
              </DropdownMenuItem>
            ))}

            <DropdownMenuItem
              className="gap-2 rounded-[5px] px-2 py-1.5 text-[#a1a1a1] focus:bg-[#1a1a1a] focus:text-[#fafafa]"
              onSelect={() => router.push("/create-new-org")}
            >
              <Plus size={13} />
              <span className="text-[13px]">New workspace</span>
            </DropdownMenuItem>

            {isAllowed && (
              <>
                <DropdownMenuSeparator className="my-1 bg-[#1f1f1f]" />
                <DropdownMenuLabel className="px-2 py-1 font-mono text-[10px] font-medium tracking-wider text-[#666666] uppercase">
                  Workspace
                </DropdownMenuLabel>

                <DropdownMenuItem
                  className="gap-2 rounded-[5px] px-2 py-1.5 text-[#c4c4c4] focus:bg-[#1a1a1a] focus:text-[#fafafa]"
                  onSelect={() => router.push(`/${slug}/members`)}
                >
                  <UsersRoundIcon size={13} />
                  <span className="text-[13px]">Members</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="gap-2 rounded-[5px] px-2 py-1.5 text-[#c4c4c4] focus:bg-[#1a1a1a] focus:text-[#fafafa]"
                  onSelect={() => router.push(`/${slug}/teams`)}
                >
                  <UserSquare2 size={13} />
                  <span className="text-[13px]">Teams</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="gap-2 rounded-[5px] px-2 py-1.5 text-[#c4c4c4] focus:bg-[#1a1a1a] focus:text-[#fafafa]"
                  onSelect={() => router.push(`/${slug}/settings`)}
                >
                  <Settings size={13} />
                  <span className="text-[13px]">Settings</span>
                </DropdownMenuItem>
              </>
            )}

            <DropdownMenuSeparator className="my-1 bg-[#1f1f1f]" />

            <DropdownMenuItem
              className="gap-2 rounded-[5px] px-2 py-1.5 text-[var(--danger)] focus:bg-[#1a1a1a] focus:text-[var(--danger)]"
              onSelect={logout}
            >
              <LogOut size={13} />
              <span className="text-[13px]">Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
