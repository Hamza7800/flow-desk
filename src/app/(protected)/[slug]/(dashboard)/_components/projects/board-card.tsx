import { useUpdateProjects } from "@/hooks/use-projects";
import type { Projects } from "@/lib/dnd-config/project-groups";
import { useProjectViewStore } from "@/store/project-view-store";
import { Card } from "@heroui/react";
import PrioritySelect from "../input-fields/priority-select";
import type { Priority, Status } from "@/lib/contants";
import StatusSelect from "../input-fields/status-select";
import AssigneeSelect from "../input-fields/assignee-select";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import ProjectMembersSelect from "../input-fields/project-members-select";
import PermissionGate from "@/components/permission-gate";

const BoardCard = ({
  project,
  isPlaceholder,
}: {
  project: Projects[number];
  isPlaceholder?: boolean;
}) => {
  const router = useRouter();
  const { slug, teamId } = useParams<{ teamId: string; slug: string }>();

  const { displayProperties, viewMode } = useProjectViewStore();

  const updateProject = useUpdateProjects(project.organizationId);

  return (
    <Card
      onClick={() =>
        router.push(`/${slug}/team/${teamId}/project/${project.id}/overview`)
      }
      className="gap-1.5 rounded-[6px] border border-[#222222] bg-[#141414] p-2.5 transition-colors hover:border-[#333333] hover:bg-[#181818]"
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-[#737373]">
          {project.identifier}
        </p>
        <div className="flex items-center gap-1">
          {project.priority === "high" && (
            <span className="rounded-[4px] border border-[#2c2c2c] bg-[#1c1c1c] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#c4c4c4]">
              HIGH
            </span>
          )}
          {displayProperties.showMembers && (
            <PermissionGate permission="canManageProjectMembers">
              <ProjectMembersSelect
                teamId={teamId}
                selection="multiple"
                value={project.members?.map((a) => a.userId) ?? []}
                onChange={(values) =>
                  updateProject.mutate({
                    values: {
                      members: values,
                    },
                    teamId: project.teamId ?? "",
                    projectId: project.id,
                  })
                }
              />
            </PermissionGate>
          )}
        </div>
      </div>
      {/* Header with icon and priority */}

      <h3 className="text-[13px] leading-snug font-medium text-[#ededed]">
        {project.name}
      </h3>

      <div className="flex">
        {displayProperties.showPriority && (
          <PrioritySelect
            onChange={(value) =>
              updateProject.mutate({
                values: {
                  priority: value as Priority,
                },
                teamId: project.teamId ?? "",
                projectId: project.id,
              })
            }
            value={project.priority ?? ""}
          />
        )}
        {displayProperties.showStatus && (
          <StatusSelect
            onChange={(value) =>
              updateProject.mutate({
                values: {
                  status: value as Status,
                },
                teamId: project.teamId ?? "",
                projectId: project.id,
              })
            }
            value={project.status ?? ""}
          />
        )}
        {/* {displayProperties.showLabels &&
          issue.labels?.map((l) => (
            <span
              key={l.label.id}
              className="rounded-full px-1.5 py-0.5 text-xs"
              style={{
                backgroundColor: l.label.color + "30",
                color: l.label.color,
              }}
            >
              {l.label.name}
            </span>
          ))} */}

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
            <span>Created {format(new Date(project.createdAt), "MMM d")}</span>
          </div>
        )}
        {displayProperties.showUpdatedAt && (
          <div>
            <span>Updated {format(new Date(project.updatedAt), "MMM d")}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default BoardCard;
