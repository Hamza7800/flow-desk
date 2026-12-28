import { useUpdateProjects } from "@/hooks/use-projects";
import { useProjectViewStore } from "@/store/project-view-store";
import { Card } from "@heroui/react";
import { useParams, useRouter } from "next/navigation";
import PrioritySelect from "../input-fields/priority-select";
import StatusSelect from "../input-fields/status-select";
import type { Projects } from "@/lib/dnd-config/project-groups";
import type { Priority, Status } from "@/lib/contants";
import ProjectMembersSelect from "../input-fields/project-members-select";
import PermissionGate from "@/components/permission-gate";
import { format } from "date-fns";

const ListCard = ({
  project,
  isPlaceholder,
}: {
  project: Projects[number];
  isPlaceholder?: boolean;
}) => {
  const router = useRouter();
  const { slug, teamId } = useParams<{ slug: string; teamId: string }>();
  const { displayProperties, viewMode } = useProjectViewStore();
  const updateProject = useUpdateProjects(project.organizationId);

  if (isPlaceholder) {
    return (
      <Card className="group max-h-12 min-h-12 w-fit flex-row items-center rounded-[6px] border border-[#2a2a2a] bg-[#141414] px-3">
        <div className="grid grid-cols-2 gap-6">
          <span className="shrink-0 truncate text-[13px] font-medium text-[#ededed]">
            {project.name}
          </span>
        </div>
      </Card>
    );
  }
  return (
    <Card
      onClick={() =>
        router.push(`/${slug}/team/${teamId}/project/${project.id}/overview`)
      }
      className="group max-h-12 min-h-12 flex-row items-center rounded-none border-b border-[#191919] bg-[#0c0c0c] px-3 transition-colors hover:bg-[#141414]"
    >
      <div className="grid grid-cols-2 gap-6">
        <span className="shrink-0 truncate text-[13px] font-medium text-[#ededed]">
          {project.name}
        </span>
      </div>

      <div className="ml-auto flex items-center justify-end gap-3">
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

        {displayProperties.showCreatedAt && (
          <div>
            <span className="font-mono text-xs text-[#737373]">
              {format(new Date(project.createdAt), "MMM d")}
            </span>
          </div>
        )}

        {displayProperties.showUpdatedAt && (
          <div>
            <span className="font-mono text-xs text-[#737373]">
              {format(new Date(project.updatedAt), "MMM d")}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ListCard;
