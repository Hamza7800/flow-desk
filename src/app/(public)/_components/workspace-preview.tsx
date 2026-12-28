"use client";

import { useState } from "react";
import {
  Activity,
  AlertOctagon,
  AlignLeft,
  BarChart2,
  Check,
  ChevronsUpDown,
  FileText,
  Layers2Icon,
  LayoutGrid,
  List,
  Lock,
  Mail,
  SlidersHorizontal,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

type ViewMode = "board" | "list";
type GroupBy = "status" | "priority";
type IssueStatus = "backlog" | "planned" | "in-progress" | "completed";
type IssuePriority = "urgent" | "high" | "medium" | "low";

type PreviewLabel = {
  name: string;
  dotClass: string;
};

type PreviewIssue = {
  id: string;
  identifier: string;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  project: string;
  isPrivateProject?: boolean;
  labels: PreviewLabel[];
  assignee: {
    initials: string;
    name: string;
  };
  updatedAt: string;
  specExcerpt: string;
  latestActivity: string;
};

const DEFAULT_ISSUE: PreviewIssue = {
  id: "hor-14",
  identifier: "HOR-14",
  title: "Implement optimistic cache rollbacks for issue mutations",
  status: "in-progress",
  priority: "urgent",
  project: "Web App v2",
  labels: [
    { name: "Performance", dotClass: "bg-[var(--accent)]" },
    { name: "Feature", dotClass: "bg-[#ededed]" },
  ],
  assignee: {
    initials: "AR",
    name: "Alex Rivera",
  },
  updatedAt: "2m ago",
  specExcerpt:
    "Snapshot team, project, detail, and personal queries inside onMutate so Kanban drops update in 0ms and roll back cleanly on failure.",
  latestActivity: "Alex Rivera moved Planned → In Progress",
};

const PREVIEW_ISSUES: PreviewIssue[] = [
  DEFAULT_ISSUE,
  {
    id: "hor-18",
    identifier: "HOR-18",
    title: "Enforce private project visibility in Server Actions",
    status: "in-progress",
    priority: "high",
    project: "Auth Service",
    isPrivateProject: true,
    labels: [{ name: "Security", dotClass: "bg-[var(--warning)]" }],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
    },
    updatedAt: "14m ago",
    specExcerpt:
      "Allow private project access only for workspace admins, designated project leads, and explicit project_member records.",
    latestActivity: "Jordan Kim raised priority Medium → High",
  },
  {
    id: "hor-21",
    identifier: "HOR-21",
    title: "Add multi-sensor pointer, touch, and keyboard Kanban sorting",
    status: "planned",
    priority: "high",
    project: "Component Library",
    labels: [{ name: "Feature", dotClass: "bg-[#ededed]" }],
    assignee: {
      initials: "AR",
      name: "Alex Rivera",
    },
    updatedAt: "1h ago",
    specExcerpt:
      "Configure dnd-kit sensors with closestCorners collision detection and smooth cubic-bezier drag overlay transitions.",
    latestActivity: "Alex Rivera assigned issue to Alex Rivera",
  },
  {
    id: "hor-24",
    identifier: "HOR-24",
    title: "Integrate BlockNote inline dark-mode rich text descriptions",
    status: "completed",
    priority: "medium",
    project: "Design System",
    labels: [{ name: "Improvement", dotClass: "bg-[#a1a1a1]" }],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
    },
    updatedAt: "3h ago",
    specExcerpt:
      "Persist structured BlockNote JSON blocks seamlessly on inline save while keeping editor chrome transparent in dark mode.",
    latestActivity: "Jordan Kim moved In Progress → Completed",
  },
  {
    id: "hor-29",
    identifier: "HOR-29",
    title: "Wrap high-frequency Drizzle reads in Keyv memory LRU cache",
    status: "completed",
    priority: "urgent",
    project: "API Gateway",
    labels: [{ name: "Performance", dotClass: "bg-[var(--accent)]" }],
    assignee: {
      initials: "AR",
      name: "Alex Rivera",
    },
    updatedAt: "5h ago",
    specExcerpt:
      "Cache organization, team membership, and issue list queries with cache-manager and invalidate keys on write mutations.",
    latestActivity: "Alex Rivera moved In Progress → Completed",
  },
  {
    id: "hor-32",
    identifier: "HOR-32",
    title: "Normalize timezone offset on project target date pickers",
    status: "backlog",
    priority: "low",
    project: "Dashboard UI",
    labels: [{ name: "Bug", dotClass: "bg-[var(--warning)]" }],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
    },
    updatedAt: "1d ago",
    specExcerpt:
      "Ensure ISO date values stay consistent between client date selectors and LibSQL text columns across timezones.",
    latestActivity: "Jordan Kim created issue in Frontend",
  },
];

const STATUS_COLUMNS: {
  key: IssueStatus;
  label: string;
  glyph: string;
  accentClass: string;
}[] = [
  {
    key: "backlog",
    label: "Backlog",
    glyph: "⋯",
    accentClass: "border-dashed border-[#525252] text-[#737373]",
  },
  {
    key: "planned",
    label: "Planned",
    glyph: "○",
    accentClass: "border-[#a1a1a1] text-[#a1a1a1]",
  },
  {
    key: "in-progress",
    label: "In Progress",
    glyph: "◑",
    accentClass: "border-[var(--warning)] text-[var(--warning)]",
  },
  {
    key: "completed",
    label: "Completed",
    glyph: "✓",
    accentClass: "border-[#ededed] bg-[#ededed] text-[#090909]",
  },
];

const PRIORITY_COLUMNS: {
  key: IssuePriority;
  label: string;
  icon: LucideIcon;
  iconClass: string;
}[] = [
  {
    key: "urgent",
    label: "Urgent",
    icon: AlertOctagon,
    iconClass: "text-[var(--accent)]",
  },
  {
    key: "high",
    label: "High",
    icon: BarChart2,
    iconClass: "text-[#ededed]",
  },
  {
    key: "medium",
    label: "Medium",
    icon: TrendingUp,
    iconClass: "text-[#a1a1a1]",
  },
  {
    key: "low",
    label: "Low",
    icon: AlignLeft,
    iconClass: "text-[#737373]",
  },
];

const PRIORITY_META: Record<
  IssuePriority,
  { label: string; icon: LucideIcon; className: string }
> = {
  urgent: {
    label: "Urgent",
    icon: AlertOctagon,
    className: "text-[var(--accent)]",
  },
  high: {
    label: "High",
    icon: BarChart2,
    className: "text-[#ededed]",
  },
  medium: {
    label: "Medium",
    icon: TrendingUp,
    className: "text-[#a1a1a1]",
  },
  low: {
    label: "Low",
    icon: AlignLeft,
    className: "text-[#737373]",
  },
};

const STATUS_META: Record<
  IssueStatus,
  { label: string; dotClass: string; textClass: string }
> = {
  backlog: {
    label: "Backlog",
    dotClass: "border border-dashed border-[#666666]",
    textClass: "text-[#8f8f8f]",
  },
  planned: {
    label: "Planned",
    dotClass: "border border-[#a1a1a1]",
    textClass: "text-[#c4c4c4]",
  },
  "in-progress": {
    label: "In Progress",
    dotClass: "bg-[var(--warning)]",
    textClass: "text-[#ededed]",
  },
  completed: {
    label: "Completed",
    dotClass: "bg-[#ededed]",
    textClass: "text-[#ededed]",
  },
};

export function WorkspacePreview() {
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [groupBy, setGroupBy] = useState<GroupBy>("status");
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_ISSUE.id);

  const selectedIssue =
    PREVIEW_ISSUES.find((item) => item.id === selectedId) ?? DEFAULT_ISSUE;

  const groups =
    groupBy === "status"
      ? STATUS_COLUMNS.map((col) => ({
          id: col.key,
          label: col.label,
          headerBadge: (
            <span
              className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] leading-none font-bold ${col.accentClass}`}
            >
              {col.glyph}
            </span>
          ),
          items: PREVIEW_ISSUES.filter((issue) => issue.status === col.key),
        }))
      : PRIORITY_COLUMNS.map((col) => {
          const Icon = col.icon;
          return {
            id: col.key,
            label: col.label,
            headerBadge: (
              <Icon className={`h-3.5 w-3.5 shrink-0 ${col.iconClass}`} />
            ),
            items: PREVIEW_ISSUES.filter((issue) => issue.priority === col.key),
          };
        });

  const SelectedPriorityIcon = PRIORITY_META[selectedIssue.priority].icon;

  return (
    <div className="relative mx-auto mt-10 w-full max-w-6xl min-w-0 sm:mt-14">
      <div className="relative overflow-hidden rounded-[12px] border border-[#222222] bg-[#0a0a0a] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between gap-2 border-b border-[#1f1f1f] bg-[#0c0c0c] px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2a2a2a] sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2a2a2a] sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2a2a2a] sm:h-2.5 sm:w-2.5" />
            <span className="ml-1 min-w-0 truncate rounded-[6px] border border-[#1f1f1f] bg-[#111111] px-2 py-0.5 font-mono text-[10px] text-[#8f8f8f] sm:ml-2 sm:px-2.5 sm:text-[11px]">
              <span className="sm:hidden">
                flowdesk.app/horizon-labs/issues
              </span>
              <span className="hidden sm:inline">
                flowdesk.app/horizon-labs/team/frontend/issues
              </span>
            </span>
          </div>

          <div className="flex shrink-0 items-center font-mono text-[10px] sm:text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#262626] bg-[#141414] px-2.5 py-0.5 text-[#a1a1a1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="sm:hidden">LIVE</span>
              <span className="hidden sm:inline">INTERACTIVE</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-[#1f1f1f] bg-[#0a0a0a] px-3 py-2 text-left sm:px-4 lg:hidden">
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-[4px] border border-[#2a2a2a] bg-[#171717] font-mono text-[10px] font-semibold text-[#ededed]">
              HL
            </div>
            <span className="text-xs font-medium text-[#ededed]">
              Horizon Labs
            </span>
            <span className="hidden rounded-[4px] border border-[#262626] bg-[#141414] px-1.5 py-0.5 font-mono text-[10px] text-[#8f8f8f] min-[400px]:inline-block">
              owner
            </span>
          </div>

          <div className="scrollbar-none flex min-w-0 items-center gap-1.5 overflow-x-auto text-[11px]">
            <span className="shrink-0 rounded-[5px] border border-[#262626] bg-[#161616] px-2 py-0.5 font-medium text-[#ededed]">
              Frontend (6)
            </span>
            <span className="shrink-0 rounded-[5px] px-2 py-0.5 text-[#8f8f8f]">
              My Issues (4)
            </span>
            <span className="hidden shrink-0 rounded-[5px] px-2 py-0.5 text-[#737373] sm:inline-block">
              Backend
            </span>
            <span className="hidden shrink-0 rounded-[5px] px-2 py-0.5 text-[#737373] md:inline-block">
              Mobile
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden border-r border-[#1f1f1f] bg-[#0a0a0a] p-3 text-left lg:flex lg:flex-col lg:justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-[6px] border border-[#242424] bg-[#111111] px-2.5 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border border-[#2e2e2e] bg-[#1a1a1a] font-mono text-[11px] font-semibold text-[#ededed]">
                    HL
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#ededed]">
                      Horizon Labs
                    </p>
                    <p className="font-mono text-[10px] text-[#737373]">
                      owner · 3 teams
                    </p>
                  </div>
                </div>
                <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-[#666666]" />
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-xs text-[#a1a1a1]">
                  <span className="flex items-center gap-2">
                    <Layers2Icon className="h-3.5 w-3.5 text-[#666666]" />
                    My Issues
                  </span>
                  <span className="font-mono text-[10px] text-[#737373]">
                    4
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-xs text-[#a1a1a1]">
                  <span className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#666666]" />
                    Invitations
                  </span>
                  <span className="rounded-[4px] border border-[#262626] bg-[#161616] px-1.5 py-0.5 font-mono text-[10px] text-[#ededed]">
                    2
                  </span>
                </div>
              </div>

              <div>
                <p className="mb-1.5 px-2.5 font-mono text-[10px] font-medium tracking-wider text-[#666666] uppercase">
                  Teams
                </p>
                <div className="space-y-1">
                  <div className="rounded-[6px] border border-[#222222] bg-[#121212] px-2.5 py-2 text-xs font-medium text-[#ededed]">
                    <div className="flex items-center justify-between">
                      <span>Frontend</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    </div>
                    <div className="mt-1.5 space-y-1 border-l border-[#262626] pl-2.5 text-[11px] font-normal text-[#737373]">
                      <p className="text-[#ededed]">Issues (6)</p>
                      <p>Projects (4)</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-xs text-[#8f8f8f]">
                    <span>Backend</span>
                    <span className="font-mono text-[10px] text-[#525252]">
                      3
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-[6px] px-2.5 py-1.5 text-xs text-[#8f8f8f]">
                    <span>Mobile</span>
                    <span className="font-mono text-[10px] text-[#525252]">
                      3
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-[6px] border border-[#1f1f1f] bg-[#0e0e0e] p-2.5">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#c4c4c4]">
                <Users className="h-3.5 w-3.5 shrink-0 text-[#8f8f8f]" />
                <span>RBAC Enforced</span>
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-[#737373]">
                Private projects &amp; team data scoped per role.
              </p>
            </div>
          </aside>

          <div className="flex min-w-0 flex-col bg-[#0a0a0a] text-left">
            <div className="flex flex-col gap-2.5 border-b border-[#1f1f1f] bg-[#0d0d0d] px-3 py-2.5 sm:px-4 sm:py-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 rounded-[4px] border border-[#2a2a2a] bg-[#171717] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#c4c4c4] sm:px-2 sm:text-[11px]">
                    FE
                  </span>
                  <span className="truncate text-xs font-medium tracking-[-0.01em] text-[#ededed] sm:text-sm">
                    Frontend Issues
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[#666666] sm:text-xs">
                    /{PREVIEW_ISSUES.length}
                  </span>
                </div>

                <div className="inline-flex shrink-0 items-center rounded-[6px] border border-[#242424] bg-[#121212] p-0.5 md:hidden">
                  <button
                    type="button"
                    onClick={() => setViewMode("board")}
                    className={`inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-[11px] font-medium transition ${
                      viewMode === "board"
                        ? "bg-[#ededed] text-[#090909]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    <LayoutGrid className="h-3 w-3" />
                    Board
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`inline-flex items-center gap-1 rounded-[4px] px-2 py-1 text-[11px] font-medium transition ${
                      viewMode === "list"
                        ? "bg-[#ededed] text-[#090909]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    <List className="h-3 w-3" />
                    List
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
                <div className="inline-flex items-center rounded-[6px] border border-[#242424] bg-[#121212] p-0.5 text-xs">
                  <span className="inline-flex items-center gap-1 px-2 font-mono text-[10px] text-[#737373] sm:text-[11px]">
                    <SlidersHorizontal className="h-3 w-3" />
                    <span className="hidden min-[400px]:inline">GROUP</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setGroupBy("status")}
                    className={`rounded-[4px] px-2 py-1 text-[11px] font-medium transition sm:px-2.5 ${
                      groupBy === "status"
                        ? "bg-[#242424] text-[#fafafa]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    Status
                  </button>
                  <button
                    type="button"
                    onClick={() => setGroupBy("priority")}
                    className={`rounded-[4px] px-2 py-1 text-[11px] font-medium transition sm:px-2.5 ${
                      groupBy === "priority"
                        ? "bg-[#242424] text-[#fafafa]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    Priority
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowLabels((prev) => !prev)}
                  className={`rounded-[6px] border px-2.5 py-1 text-[11px] font-medium transition ${
                    showLabels
                      ? "border-[#333333] bg-[#1a1a1a] text-[#ededed]"
                      : "border-[#222222] bg-[#111111] text-[#737373] hover:text-[#c4c4c4]"
                  }`}
                >
                  Labels: {showLabels ? "On" : "Off"}
                </button>

                <div className="hidden items-center rounded-[6px] border border-[#242424] bg-[#121212] p-0.5 md:inline-flex">
                  <button
                    type="button"
                    onClick={() => setViewMode("board")}
                    className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-medium transition ${
                      viewMode === "board"
                        ? "bg-[#ededed] text-[#090909]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    <LayoutGrid className="h-3 w-3" />
                    Board
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-medium transition ${
                      viewMode === "list"
                        ? "bg-[#ededed] text-[#090909]"
                        : "text-[#8f8f8f] hover:text-[#ededed]"
                    }`}
                  >
                    <List className="h-3 w-3" />
                    List
                  </button>
                </div>
              </div>
            </div>

            {viewMode === "board" ? (
              <div className="min-w-0">
                <div className="flex items-center justify-between px-3 pt-2.5 font-mono text-[10px] text-[#666666] sm:hidden">
                  <span>SELECT CARD TO INSPECT</span>
                  <span>SWIPE →</span>
                </div>

                <div className="scrollbar-thin flex snap-x snap-mandatory gap-3 overflow-x-auto p-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:p-3.5 xl:grid-cols-4 xl:p-4">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className="flex w-[76vw] max-w-[260px] shrink-0 snap-start flex-col rounded-[8px] border border-[#1d1d1d] bg-[#0e0e0e] p-2.5 sm:w-auto sm:max-w-none sm:shrink"
                    >
                      <div className="mb-2.5 flex items-center justify-between px-1">
                        <div className="flex min-w-0 items-center gap-2">
                          {group.headerBadge}
                          <span className="truncate text-xs font-medium text-[#d4d4d4]">
                            {group.label}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-[4px] border border-[#242424] bg-[#151515] px-1.5 py-0.5 font-mono text-[10px] text-[#8f8f8f]">
                          {group.items.length}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col gap-2">
                        {group.items.map((issue) => {
                          const PriorityIcon =
                            PRIORITY_META[issue.priority].icon;
                          const isSelected = issue.id === selectedIssue.id;
                          return (
                            <button
                              key={issue.id}
                              type="button"
                              onClick={() => setSelectedId(issue.id)}
                              className={`group flex flex-col gap-2 rounded-[6px] border p-2.5 text-left transition ${
                                isSelected
                                  ? "border-[var(--accent)]/60 bg-[#181818]"
                                  : "border-[#222222] bg-[#131313] hover:border-[#333333] hover:bg-[#171717]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] text-[#737373]">
                                  {issue.identifier}
                                </span>
                                <span
                                  title={issue.assignee.name}
                                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2c2c2c] bg-[#1c1c1c] font-mono text-[9px] font-medium text-[#d4d4d4]"
                                >
                                  {issue.assignee.initials}
                                </span>
                              </div>

                              <p className="line-clamp-2 text-xs leading-snug font-medium text-[#ededed]">
                                {issue.title}
                              </p>

                              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#242424] bg-[#181818] px-1.5 py-0.5 text-[10px] text-[#a1a1a1]">
                                  <PriorityIcon
                                    className={`h-2.5 w-2.5 ${PRIORITY_META[issue.priority].className}`}
                                  />
                                  {PRIORITY_META[issue.priority].label}
                                </span>

                                {issue.isPrivateProject && (
                                  <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#2a2a2a] bg-[#181818] px-1.5 py-0.5 text-[10px] text-[#c4c4c4]">
                                    <Lock className="h-2.5 w-2.5 text-[#8f8f8f]" />
                                    Private
                                  </span>
                                )}

                                {showLabels &&
                                  issue.labels.map((lbl) => (
                                    <span
                                      key={lbl.name}
                                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#242424] bg-[#161616] px-1.5 py-0.5 text-[10px] text-[#a1a1a1]"
                                    >
                                      <span
                                        className={`h-1.5 w-1.5 rounded-full ${lbl.dotClass}`}
                                      />
                                      {lbl.name}
                                    </span>
                                  ))}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="min-w-0 divide-y divide-[#1a1a1a] p-2.5 sm:p-3">
                {groups.map((group) => (
                  <div
                    key={group.id}
                    className="min-w-0 py-2 first:pt-0 last:pb-0"
                  >
                    <div className="mb-1.5 flex items-center gap-2 px-2 py-1">
                      {group.headerBadge}
                      <span className="text-xs font-medium text-[#d4d4d4]">
                        {group.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#666666]">
                        {group.items.length}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {group.items.map((issue) => {
                        const PriorityIcon =
                          PRIORITY_META[issue.priority].icon;
                        const isSelected = issue.id === selectedIssue.id;
                        return (
                          <button
                            key={issue.id}
                            type="button"
                            onClick={() => setSelectedId(issue.id)}
                            className={`flex w-full min-w-0 flex-col gap-1.5 rounded-[6px] border px-2.5 py-2 text-left transition sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-3 ${
                              isSelected
                                ? "border-[var(--accent)]/50 bg-[#161616]"
                                : "border-transparent bg-[#0f0f0f] hover:border-[#242424] hover:bg-[#141414]"
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:justify-start sm:gap-2.5">
                              <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
                                <PriorityIcon
                                  className={`h-3.5 w-3.5 shrink-0 ${PRIORITY_META[issue.priority].className}`}
                                />
                                <span className="shrink-0 font-mono text-[11px] text-[#737373] sm:text-xs">
                                  {issue.identifier}
                                </span>
                                <span className="truncate text-xs font-medium text-[#ededed]">
                                  {issue.title}
                                </span>
                              </div>

                              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2c2c2c] bg-[#1c1c1c] font-mono text-[9px] font-medium text-[#d4d4d4] sm:hidden">
                                {issue.assignee.initials}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 pl-5 sm:shrink-0 sm:flex-nowrap sm:gap-2 sm:pl-0">
                              {showLabels &&
                                issue.labels.map((lbl) => (
                                  <span
                                    key={lbl.name}
                                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#242424] bg-[#161616] px-1.5 py-0.5 text-[10px] text-[#a1a1a1] sm:hidden md:inline-flex"
                                  >
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${lbl.dotClass}`}
                                    />
                                    {lbl.name}
                                  </span>
                                ))}
                              <span className="rounded-[4px] border border-[#222222] bg-[#141414] px-2 py-0.5 text-[10px] text-[#8f8f8f]">
                                {issue.project}
                              </span>
                              <span className="font-mono text-[10px] text-[#666666] sm:text-[11px]">
                                {issue.updatedAt}
                              </span>
                              <span className="hidden h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#2c2c2c] bg-[#1c1c1c] font-mono text-[9px] font-medium text-[#d4d4d4] sm:inline-flex">
                                {issue.assignee.initials}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="min-w-0 border-t border-[#1f1f1f] bg-[#0c0c0c] px-3 py-3 sm:px-4">
              <div className="flex min-w-0 flex-col justify-between gap-2.5 xl:flex-row xl:items-center xl:gap-4">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] border border-[#262626] bg-[#161616] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#ededed]">
                      <FileText className="h-3 w-3 text-[#8f8f8f]" />
                      {selectedIssue.identifier}
                    </span>
                    <span className="min-w-0 text-xs font-medium text-[#ededed]">
                      {selectedIssue.title}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 text-[11px] ${STATUS_META[selectedIssue.status].textClass}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${STATUS_META[selectedIssue.status].dotClass}`}
                      />
                      {STATUS_META[selectedIssue.status].label}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-[#8f8f8f]">
                      <SelectedPriorityIcon
                        className={`h-3 w-3 ${PRIORITY_META[selectedIssue.priority].className}`}
                      />
                      {PRIORITY_META[selectedIssue.priority].label}
                    </span>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#8f8f8f] sm:line-clamp-1">
                    <span className="font-mono text-[11px] text-[#666666]">
                      SPEC
                    </span>{" "}
                    {selectedIssue.specExcerpt}
                  </p>
                </div>

                <div className="flex min-w-0 items-center gap-2 self-start rounded-[6px] border border-[#222222] bg-[#121212] px-2.5 py-1.5 text-[11px] text-[#c4c4c4] sm:px-3 xl:shrink-0 xl:self-auto">
                  <Activity className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span className="min-w-0 break-words">
                    {selectedIssue.latestActivity}
                  </span>
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#8f8f8f]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
