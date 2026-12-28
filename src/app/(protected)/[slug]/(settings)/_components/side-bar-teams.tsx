"use client";
import { useOrganizationContext } from "@/components/context/organization-client-context";
import { LinkButton } from "@/components/link-button";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useOrgTeams } from "@/hooks/use-teams";
import { ErrorMessage, Skeleton } from "@heroui/react";
import { BoxIcon, Plus } from "lucide-react";

const SideBarTeams = ({ slug }: { slug?: string }) => {
  const { org } = useOrganizationContext();
  const { data: teams, isPending, isError } = useOrgTeams(org?.id ?? "");

  if (!org) return null;

  if (isPending) {
    return (
      <SidebarGroup>
        <SidebarGroupLabel className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
          Teams
        </SidebarGroupLabel>
        <SidebarGroupContent className="space-y-1.5 px-2 pt-1">
          <Skeleton className="h-7 w-full rounded-[6px]" />
          <Skeleton className="h-7 w-4/5 rounded-[6px]" />
          <Skeleton className="h-7 w-3/4 rounded-[6px]" />
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  if (isError) {
    return (
      <ErrorMessage className="px-4 py-2 text-xs text-[var(--danger)]">
        Failed to load teams
      </ErrorMessage>
    );
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
        Teams
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {!teams?.length ? (
            <ErrorMessage className="px-3 py-1.5 text-xs text-[#737373]">
              No teams
            </ErrorMessage>
          ) : (
            teams?.map((team) => (
              <SidebarMenuItem key={team.id}>
                <LinkButton
                  fullWidth
                  size="sm"
                  variant="ghost"
                  className="justify-start gap-2.5 text-[13px] text-[#c4c4c4] shadow-none hover:bg-[#181818] hover:text-[#fafafa]"
                  href={`/${slug}/settings/teams/${team.id}`}
                >
                  <BoxIcon size={13} className="text-[#8f8f8f]" /> {team.name}
                </LinkButton>
              </SidebarMenuItem>
            ))
          )}
        </SidebarMenu>

        <SidebarMenu className="mt-1">
          <SidebarMenuItem>
            <LinkButton
              fullWidth
              size="sm"
              variant="ghost"
              className="justify-start gap-2.5 text-[13px] text-[#8f8f8f] shadow-none hover:bg-[#181818] hover:text-[#fafafa]"
              href={`/${slug}/settings/new-team`}
            >
              <Plus size={13} />
              <span>Create Team</span>
            </LinkButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

export default SideBarTeams;
