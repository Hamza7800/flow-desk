import type { IssueType } from "@/server-actions/issues";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowRight,
  CircleDot,
  UserPlus,
  AlertCircle,
  Clock,
  MessageSquare,
} from "lucide-react";
import { useOrganizationContext } from "@/components/context/organization-client-context";

type SingleActivity = NonNullable<IssueType["data"]>["activities"][number];
export const IssueActivities = ({
  activities,
}: {
  activities: NonNullable<IssueType["data"]>["activities"];
}) => {
  const { org } = useOrganizationContext();

  const resolveUserNames = (idsString: string | null | undefined) => {
    if (!idsString) return "";

    return idsString
      .split(",")
      .map((id) => {
        const member = org?.members.find((m) => m.userId === id.trim());
        return member?.user.name || "Unknown User";
      })
      .join(", ");
  };

  return (
    <div className="flex flex-col gap-y-4 py-4">
      {activities.map((activity, index) => {
        const actor = org?.members.find((m) => m.userId === activity.actorId);

        return (
          <div key={activity.id} className="relative flex gap-x-3">
            {index !== activities.length - 1 && (
              <div className="absolute top-7 left-[11px] h-full w-[1px] bg-[#222222]" />
            )}

            <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#262626] bg-[#141414]">
              <ActivityIcon type={activity.type as SingleActivity["type"]} />
            </div>

            <div className="flex flex-1 flex-col gap-y-1">
              <div className="flex items-center gap-x-2 text-xs">
                <span className="font-medium text-[#ededed]">
                  {actor?.user.name || "System"}
                </span>

                <span className="text-[#8f8f8f]">
                  {activity.type === "assignee_change" ? (
                    <>
                      {activity.newValue
                        ? `assigned this to `
                        : `removed all assignees`}
                      <span className="font-medium text-[#d4d4d4]">
                        {resolveUserNames(activity.newValue)}
                      </span>
                    </>
                  ) : (
                    renderDescription(activity as SingleActivity)
                  )}
                </span>

                <span className="ml-auto flex items-center gap-1 font-mono text-[11px] text-[#666666]">
                  <Clock className="h-3 w-3" />
                  {formatDistanceToNow(new Date(activity.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>

              {activity.type !== "assignee_change" &&
                (activity.oldValue || activity.newValue) && (
                  <div className="flex items-center gap-x-2 font-mono text-[11px]">
                    {activity.oldValue && (
                      <span className="rounded-[4px] border border-[#222222] bg-[#121212] px-1.5 py-0.5 text-[#737373] line-through decoration-[#525252]">
                        {activity.oldValue}
                      </span>
                    )}
                    {activity.oldValue && activity.newValue && (
                      <ArrowRight className="h-3 w-3 text-[#666666]" />
                    )}
                    {activity.newValue && (
                      <span className="rounded-[4px] border border-[#2a2a2a] bg-[#181818] px-1.5 py-0.5 font-medium text-[#ededed] uppercase">
                        {activity.newValue}
                      </span>
                    )}
                  </div>
                )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// 4. Helper types fixed by using SingleActivity["type"]
const ActivityIcon = ({ type }: { type: SingleActivity["type"] }) => {
  switch (type) {
    case "status_change":
      return <CircleDot className="h-3 w-3 text-[#ededed]" />;
    case "priority_change":
      return <AlertCircle className="h-3 w-3 text-[var(--accent)]" />;
    case "assignee_change":
      return <UserPlus className="h-3 w-3 text-[#a1a1a1]" />;
    case "comment_added":
      return <MessageSquare className="h-3 w-3 text-[#d4d4d4]" />;
    default:
      return <CircleDot className="h-3 w-3 text-[#737373]" />;
  }
};

const renderDescription = (activity: SingleActivity) => {
  switch (activity.type) {
    case "status_change":
      return "changed status";
    case "priority_change":
      return "updated priority";
    case "comment_added":
      return "commented";
    case "assignee_change":
      return activity.newValue ? "assigned the issue" : "unassigned the issue";
    default:
      return "updated this issue";
  }
};
