import { cn } from "@/lib/utils";
import { Draggable, DroppableGroup } from "@/components/dnd-primitives";
import IssueView from "./issue-view";
import type { IssueContainer } from "@/components/context/issue-dnd-context";
import CreateIssueButton from "./create-issue-button";
import { Card } from "@heroui/react";
import { usePathname } from "next/navigation";

export const BoardView = ({ containers }: { containers: IssueContainer[] }) => (
  <div className="scrollbar-thin flex h-full min-h-0 w-full flex-1 gap-2.5 overflow-x-auto overflow-y-hidden px-3 py-2">
    {containers.map((container) => (
      <Card
        key={container.id}
        className="flex h-full min-h-0 w-full max-w-[340px] shrink-0 flex-col rounded-[8px] border border-[#1d1d1d] bg-[#0f0f0f] p-0"
      >
        <BoardColumnHeader container={container} />

        <DroppableGroup
          containerId={container.id}
          items={container.items}
          className="scrollbar-thin flex-1 space-y-2 overflow-x-hidden overflow-y-auto p-2"
        >
          {container.items.map((issue) => (
            <Draggable key={issue.id} id={issue.id}>
              <IssueView issue={issue} />
            </Draggable>
          ))}
        </DroppableGroup>
      </Card>
    ))}
  </div>
);

export const BoardColumnHeader = ({
  container,
}: {
  container: IssueContainer;
}) => {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-2 border-b border-[#1a1a1a] px-2.5 py-2">
      <span className={cn("text-sm", container.color)}>{container.icon}</span>
      <span className="text-[13px] font-medium text-[#ededed]">
        {container.label}
      </span>
      <span className="ml-auto rounded-[4px] border border-[#242424] bg-[#161616] px-1.5 py-0.5 font-mono text-[11px] text-[#8f8f8f]">
        {container.items.length}
      </span>
      {pathname.includes("my-issues") ? null : (
        <CreateIssueButton label={container.label} />
      )}
    </div>
  );
};
