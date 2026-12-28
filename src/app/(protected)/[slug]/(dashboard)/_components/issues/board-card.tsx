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

const BoardCard = ({
  issue,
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

  return (
    <Card
      onClick={() =>
        router.push(`/${slug}/team/${issue.teamId}/issue/${issue.id}`)
      }
      className="gap-1.5 rounded-[6px] border border-[#222222] bg-[#141414] p-2.5 transition-colors hover:border-[#333333] hover:bg-[#181818]"
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-[#737373]">
          {issue.identifier}
        </p>
        <div className="flex items-center gap-1">
          {issue.priority === "high" && (
            <span className="rounded-[4px] border border-[#2c2c2c] bg-[#1c1c1c] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#c4c4c4]">
              HIGH
            </span>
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
        </div>
      </div>
      {/* Header with icon and priority */}

      <h3 className="text-[13px] leading-snug font-medium text-[#ededed]">
        {issue.title}
      </h3>

      <div className="flex">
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

        {/* {displayProperties.showProject && (
              <ProjectSelect
                teamId={issue.teamId ?? ""}
                orgId={issue.organizationId}
                onChange={(value) =>
                  updateIssue.mutate({
                    values: {
                      projectId: value,
                    },
                    teamId: issue.teamId ?? "",
                    issueId: issue.id,
                  })
                }
                value={issue.projectId ?? ""}
              />
            )} */}
      </div>

      <div className="flex gap-3 font-mono text-[11px] text-[#666666]">
        {displayProperties.showCreatedAt && (
          <div>
            <span>Created {format(new Date(issue.createdAt), "MMM d")}</span>
          </div>
        )}
        {displayProperties.showUpdatedAt && (
          <div>
            <span>Updated {format(new Date(issue.updatedAt), "MMM d")}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default BoardCard;
