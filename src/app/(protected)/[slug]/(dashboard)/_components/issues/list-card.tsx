import { useUpdateIssue } from "@/hooks/use-issues";
import type { IssuesType } from "@/server-actions/issues";
import { useIssueViewStore } from "@/store/issue-view-store";
import PrioritySelect from "../input-fields/priority-select";
import StatusSelect from "../input-fields/status-select";
import AssigneeSelect from "../input-fields/assignee-select";
import type { Priority, Status } from "@/lib/contants";
import { Card } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import LabelsSelect from "../input-fields/labels-selects";
import { issue } from "@/server/db/schema";

const ListCard = ({
  issue,
  isPlaceholder,
}: {
  issue: NonNullable<IssuesType["data"]>[number];
  isPlaceholder?: boolean;
}) => {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const { displayProperties, viewMode } = useIssueViewStore();
  const updateIssue = useUpdateIssue({
    teamId: issue.teamId,
    projectId: issue.projectId,
    orgId: issue.organizationId,
  });

  if (isPlaceholder) {
    return (
      <Card className="group max-h-12 min-h-12 w-fit flex-row items-center rounded-[6px] border border-[#2a2a2a] bg-[#141414] px-3">
        {displayProperties.showPriority && (
          <PrioritySelect
            onChange={(value) =>
              updateIssue.mutate({
                values: {
                  priority: value as Priority,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
            value={issue.priority ?? ""}
          />
        )}

        <span className="shrink-0 font-mono text-xs text-[#8f8f8f]">
          {issue.identifier}
        </span>

        {displayProperties.showStatus && (
          <StatusSelect
            onChange={(value) =>
              updateIssue.mutate({
                values: {
                  status: value as Status,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
            value={issue.status ?? ""}
          />
        )}

        <span className="min-w-0 flex-1 truncate text-sm">{issue.title}</span>
      </Card>
    );
  }
  return (
    <Card
      onClick={() =>
        router.push(`/${slug}/team/${issue.teamId}/issue/${issue.id}`)
      }
      className="group max-h-12 min-h-12 flex-row items-center rounded-none border-b border-[#191919] bg-[#0c0c0c] px-3 transition-colors hover:bg-[#141414]"
    >
      <div className="grid grid-cols-[40px_64px_40px_1fr] items-center gap-2">
        {displayProperties.showPriority && (
          <PrioritySelect
            onChange={(value) =>
              updateIssue.mutate({
                values: {
                  priority: value as Priority,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
            value={issue.priority ?? ""}
          />
        )}

        <span className="shrink-0 truncate font-mono text-xs text-[#737373]">
          {issue.identifier}
        </span>

        {displayProperties.showStatus && (
          <StatusSelect
            onChange={(value) =>
              updateIssue.mutate({
                values: {
                  status: value as Status,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
            value={issue.status ?? ""}
          />
        )}

        <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#ededed]">
          {issue.title}
        </span>
      </div>

      <div className="ml-auto flex items-center justify-end gap-3">
        {displayProperties.showLabels && (
          <LabelsSelect
            value={issue.labels?.map((a) => a.labelId) ?? []}
            onChange={(values) =>
              updateIssue.mutate({
                values: {
                  labelIds: values,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
          />
        )}

        {displayProperties.showAssignee && (
          <AssigneeSelect
            value={issue.assignees?.map((a) => a.userId) ?? []}
            onChange={(values) =>
              updateIssue.mutate({
                values: {
                  assigneeIds: values,
                },
                teamId: issue.teamId ?? "",
                issueId: issue.id,
              })
            }
          />
        )}

        {displayProperties.showCreatedAt && (
          <div className="hidden font-mono text-xs text-[#737373] md:block">
            <span>{format(new Date(issue.createdAt), "MMM d")}</span>
          </div>
        )}

        {displayProperties.showUpdatedAt && (
          <div className="hidden font-mono text-xs text-[#737373] md:block">
            <span>{format(new Date(issue.updatedAt), "MMM d")}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ListCard;
