import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { LinkButton } from "@/components/link-button";
import type { ComponentProps } from "react";
import SideBarTeams from "./side-bar-teams";
import { ArrowLeft, Box, Mail, Users } from "lucide-react";

const data = {
  navMain: [
    {
      title: "Administration",
      items: [
        {
          title: "Members",
          url: "members",
          icon: <Users size={14} className="text-[#8f8f8f]" />,
        },
        {
          title: "Invitations",
          url: "invitations",
          icon: <Mail size={14} className="text-[#8f8f8f]" />,
        },
        {
          title: "Workspace",
          url: "workspace",
          icon: <Box size={14} className="text-[#8f8f8f]" />,
        },
      ],
    },
  ],
};

export function AppSidebar({ slug, ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="p-2.5 pb-1.5">
        <LinkButton
          variant="outline"
          size="sm"
          fullWidth
          className="justify-start gap-2 border-[#242424] bg-[#111111] text-[13px] text-[#ededed] hover:bg-[#181818]"
          href={`/${slug}`}
        >
          <ArrowLeft size={13} className="text-[#8f8f8f]" />
          <span>Back to Workspace</span>
        </LinkButton>
      </SidebarHeader>
      <SidebarContent className="scrollbar-hide gap-0 px-1">
        {data.navMain.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="font-mono text-[10px] tracking-wider text-[#666666] uppercase">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <LinkButton
                      fullWidth
                      size="sm"
                      variant="ghost"
                      className="justify-start gap-2.5 text-[13px] text-[#c4c4c4] shadow-none hover:bg-[#181818] hover:text-[#fafafa]"
                      href={`/${slug}/settings/${item.url}`}
                    >
                      {item.icon} {item.title}
                    </LinkButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
        <SideBarTeams slug={slug} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
