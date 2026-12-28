"use client";

import { LinkButton } from "@/components/link-button";
import { useUserTeams } from "@/hooks/use-teams";
import { Skeleton, ErrorMessage, Accordion } from "@heroui/react";
import { BoxIcon, Layers2Icon, ChevronDown, UserSquare2 } from "lucide-react";
import { useParams } from "next/navigation";

const items = [
  { title: "Projects", url: "projects", icon: <BoxIcon size={13} /> },
  { title: "Issues", url: "issues", icon: <Layers2Icon size={13} /> },
];

export const UserTeamsDropdown = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: teams, isPending, isError } = useUserTeams();

  if (isPending) {
    return (
      <div className="space-y-2.5 px-3 py-2">
        <Skeleton className="h-3 w-20 rounded-[4px]" />
        <div className="ml-2 space-y-2 border-l border-[#222222] pl-3">
          <Skeleton className="h-6 w-28 rounded-[5px]" />
          <div className="ml-2 space-y-1.5 border-l border-[#222222] pl-2.5">
            <Skeleton className="h-6 w-24 rounded-[5px]" />
            <Skeleton className="h-6 w-20 rounded-[5px]" />
          </div>
          <Skeleton className="h-6 w-24 rounded-[5px]" />
        </div>
      </div>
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
    <Accordion defaultExpandedKeys={["teams"]} className="py-0">
      <Accordion.Item id={"teams"}>
        <Accordion.Heading>
          <Accordion.Trigger className="rounded-[6px] font-mono text-[11px] font-medium tracking-wider text-[#737373] uppercase hover:text-[#c4c4c4]">
            <span>Your Teams</span>
            <Accordion.Indicator>
              <ChevronDown className="h-3.5 w-3.5" />
            </Accordion.Indicator>
          </Accordion.Trigger>
        </Accordion.Heading>

        <Accordion.Panel className="">
          <div className="ml-5 border-l border-[#222222] pl-2.5">
            {!teams?.length ? (
              <p className="px-3 py-2 text-xs text-[#737373]">No teams</p>
            ) : (
              teams?.map((team) => (
                <Accordion
                  key={team.id}
                  defaultExpandedKeys={[team.id]}
                  className="py-0"
                >
                  <Accordion.Item id={team.id}>
                    <Accordion.Heading>
                      <Accordion.Trigger className="rounded-[6px] py-1.5 text-[13px] font-medium text-[#d4d4d4] hover:text-[#fafafa]">
                        <div className="flex items-center gap-2">
                          <UserSquare2 size={14} className="text-[#8f8f8f]" />
                          <span>{team.name}</span>
                        </div>
                        <Accordion.Indicator>
                          <ChevronDown className="h-3.5 w-3.5 text-[#666666]" />
                        </Accordion.Indicator>
                      </Accordion.Trigger>
                    </Accordion.Heading>

                    <Accordion.Panel className="mt-1">
                      <div className="ml-3.5 space-y-0.5 border-l border-[#222222] pl-1.5">
                        {items.map((item) => (
                          <LinkButton
                            key={item.title}
                            href={`/${slug}/team/${team.id}/${item.title.toLowerCase()}/all`}
                            fullWidth
                            size="sm"
                            variant="ghost"
                            className="justify-start gap-2 text-left text-[13px] text-[#a1a1a1] shadow-none hover:bg-[#191919] hover:text-[#fafafa]"
                          >
                            {item.icon} {item.title}
                          </LinkButton>
                        ))}
                      </div>
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              ))
            )}
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
};
