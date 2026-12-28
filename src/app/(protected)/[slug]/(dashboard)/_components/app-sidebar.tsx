import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { OrganizationSwitcher } from "@/components/organization-switcher";
import { LinkButton } from "@/components/link-button";
import type { ComponentProps } from "react";
import UserTeams from "./teams/user-teams";
import { Layers2Icon, Mail } from "lucide-react";

export function AppSidebar({ slug, ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="p-2.5 pb-1.5">
        <OrganizationSwitcher />
      </SidebarHeader>
      <SidebarContent className="scrollbar-thin gap-1 px-1.5 pt-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <LinkButton
              variant="ghost"
              size="sm"
              className="justify-start gap-2.5 pl-3 text-left text-[13px] text-[#c4c4c4] shadow-none hover:bg-[#181818] hover:text-[#fafafa]"
              fullWidth
              href={`/${slug}/my-issues/assigned`}
            >
              <Layers2Icon size={14} className="text-[#8f8f8f]" />
              <span>My Issues</span>
            </LinkButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <LinkButton
              variant="ghost"
              size="sm"
              className="justify-start gap-2.5 pl-3 text-left text-[13px] text-[#c4c4c4] shadow-none hover:bg-[#181818] hover:text-[#fafafa]"
              fullWidth
              href={`/${slug}/invitations`}
            >
              <Mail size={14} className="text-[#8f8f8f]" />
              <span>Invitations</span>
            </LinkButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="my-1 border-t border-[#1c1c1c]" />

        <UserTeams />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
