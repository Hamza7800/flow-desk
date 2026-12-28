"use client";
import {
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  type Priority,
  type Status,
} from "@/lib/contants";
import { useIssueViewStore } from "@/store/issue-view-store";
import { Button } from "@heroui/react";
import { PlusIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { CreateIssueModal } from "./create-issue";

const CreateIssueButton = ({ label }: { label: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { teamId, projectId } = useParams<{
    teamId: string;
    projectId?: string;
  }>();
  const { groupBy } = useIssueViewStore();

  const getDefaultValue = () => {
    const baseDefaults = {
      priority: "low" as Priority,
      status: "backlog" as Status,
    };

    switch (groupBy) {
      case "priority": {
        const foundPriority = PRIORITY_OPTIONS.find((p) => p.label === label)
          ?.key as Priority;

        return {
          ...baseDefaults,
          priority: foundPriority ?? baseDefaults.priority,
        };
      }
      case "status": {
        const foundStatus = STATUS_OPTIONS.find((s) => s.label === label)
          ?.key as Status;
        return {
          ...baseDefaults,
          status: foundStatus ?? baseDefaults.status,
        };
      }
      default:
        return baseDefaults;
    }
  };

  const isHeaderButton = !label;

  return (
    <>
      {isHeaderButton ? (
        <Button
          size="sm"
          className="h-8 gap-1.5 rounded-[6px] bg-[#ededed] px-3 text-xs font-medium text-[#090909] transition-colors hover:bg-white"
          onPress={() => setIsOpen(true)}
        >
          <PlusIcon size={14} />
          <span>New Issue</span>
        </Button>
      ) : (
        <Button
          variant="ghost"
          isIconOnly
          className="h-6 w-6 min-w-6 rounded-[5px] border border-[#242424] bg-[#141414] p-0 text-[#8f8f8f] transition-colors hover:border-[#363636] hover:bg-[#1c1c1c] hover:text-[#fafafa]"
          onPress={() => setIsOpen(true)}
        >
          <PlusIcon size={13} />
        </Button>
      )}
      <CreateIssueModal
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        defaultValues={{
          ...getDefaultValue(),
          projectId,
        }}
        teamId={teamId}
      />
    </>
  );
};

export default CreateIssueButton;
