"use client";

import { useState } from "react";
import {
  Activity,
  AlertOctagon,
  AlignLeft,
  BarChart2,
  CheckCircle2,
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
  badgeClass: string;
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
    avatarClass: string;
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
    {
      name: "Performance",
      dotClass: "bg-violet-400",
      badgeClass: "border-violet-500/25 bg-violet-500/10 text-violet-300",
    },
    {
      name: "Feature",
      dotClass: "bg-indigo-400",
      badgeClass: "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
    },
  ],
  assignee: {
    initials: "AR",
    name: "Alex Rivera",
    avatarClass: "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/30",
  },
  updatedAt: "2m ago",
  specExcerpt:
    "Snapshot team, project, detail, and personal queries inside onMutate so Kanban drops update in 0ms and roll back cleanly on failure.",
  latestActivity: "Alex Rivera changed status from Planned to In Progress",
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
    labels: [
      {
        name: "Security",
        dotClass: "bg-orange-400",
        badgeClass: "border-orange-500/25 bg-orange-500/10 text-orange-300",
      },
    ],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
      avatarClass: "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/30",
    },
    updatedAt: "14m ago",
    specExcerpt:
      "Allow private project access only for workspace admins, designated project leads, and explicit project_member records.",
    latestActivity: "Jordan Kim raised priority from Medium to High",
  },
  {
    id: "hor-21",
    identifier: "HOR-21",
    title: "Add multi-sensor pointer, touch, and keyboard Kanban sorting",
    status: "planned",
    priority: "high",
    project: "Component Library",
    labels: [
      {
        name: "Feature",
        dotClass: "bg-indigo-400",
        badgeClass: "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
      },
    ],
    assignee: {
      initials: "AR",
      name: "Alex Rivera",
      avatarClass: "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/30",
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
    labels: [
      {
        name: "Improvement",
        dotClass: "bg-amber-400",
        badgeClass: "border-amber-500/25 bg-amber-500/10 text-amber-300",
      },
    ],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
      avatarClass: "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/30",
    },
    updatedAt: "3h ago",
    specExcerpt:
      "Persist structured BlockNote JSON blocks seamlessly on inline save while keeping editor chrome transparent in dark mode.",
    latestActivity: "Jordan Kim changed status from In Progress to Completed",
  },
  {
    id: "hor-29",
    identifier: "HOR-29",
    title: "Wrap high-frequency Drizzle reads in Keyv memory LRU cache",
    status: "completed",
    priority: "urgent",
    project: "API Gateway",
    labels: [
      {
        name: "Performance",
        dotClass: "bg-violet-400",
        badgeClass: "border-violet-500/25 bg-violet-500/10 text-violet-300",
      },
    ],
    assignee: {
      initials: "AR",
      name: "Alex Rivera",
      avatarClass: "bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/30",
    },
    updatedAt: "5h ago",
    specExcerpt:
      "Cache organization, team membership, and issue list queries with cache-manager and invalidate keys on write mutations.",
    latestActivity: "Alex Rivera changed status from In Progress to Completed",
  },
  {
    id: "hor-32",
    identifier: "HOR-32",
    title: "Normalize timezone offset on project target date pickers",
    status: "backlog",
    priority: "low",
    project: "Dashboard UI",
    labels: [
      {
        name: "Bug",
        dotClass: "bg-red-400",
        badgeClass: "border-red-500/25 bg-red-500/10 text-red-300",
      },
    ],
    assignee: {
      initials: "JK",
      name: "Jordan Kim",
      avatarClass: "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/30",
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
    accentClass: "border-dashed border-zinc-500 text-zinc-400",
  },
  {
    key: "planned",
    label: "Planned",
    glyph: "○",
    accentClass: "border-zinc-300 text-zinc-300",
  },
  {
    key: "in-progress",
    label: "In Progress",
    glyph: "◑",
    accentClass: "border-amber-400 text-amber-400",
  },
  {
    key: "completed",
    label: "Completed",
    glyph: "✓",
    accentClass: "border-sky-500 bg-sky-500/20 text-sky-400",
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
    iconClass: "text-rose-400",
  },
  {
    key: "high",
    label: "High",
    icon: BarChart2,
    iconClass: "text-orange-400",
  },
  {
    key: "medium",
    label: "Medium",
    icon: TrendingUp,
    iconClass: "text-amber-400",
  },
  {
    key: "low",
    label: "Low",
    icon: AlignLeft,
    iconClass: "text-sky-400",
  },
];

const PRIORITY_META: Record<
  IssuePriority,
  { label: string; icon: LucideIcon; className: string }
> = {
  urgent: {
    label: "Urgent",
    icon: AlertOctagon,
    className: "text-rose-400",
  },
  high: {
    label: "High",
    icon: BarChart2,
    className: "text-orange-400",
  },
  medium: {
    label: "Medium",
    icon: TrendingUp,
    className: "text-amber-400",
  },
  low: {
    label: "Low",
    icon: AlignLeft,
    className: "text-sky-400",
  },
};

const STATUS_META: Record<
  IssueStatus,
  { label: string; dotClass: string; textClass: string }
> = {
  backlog: {
    label: "Backlog",
    dotClass: "border border-dashed border-zinc-400",
    textClass: "text-zinc-400",
  },
  planned: {
    label: "Planned",
    dotClass: "border border-zinc-300",
    textClass: "text-zinc-300",
  },
  "in-progress": {
    label: "In Progress",
    dotClass: "border border-amber-400 bg-amber-400/30",
    textClass: "text-amber-300",
  },
  completed: {
    label: "Completed",
    dotClass: "bg-sky-400",
    textClass: "text-sky-300",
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
              className={`inline-flex h-4 w-4 items-center justify-center rounded-full border text-[10px] leading-none ${col.accentClass}`}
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
            headerBadge: <Icon className={`h-3.5 w-3.5 ${col.iconClass}`} />,
            items: PREVIEW_ISSUES.filter((issue) => issue.priority === col.key),
          };
        });

  const SelectedPriorityIcon = PRIORITY_META[selectedIssue.priority].icon;

  return (
    <div className="relative mx-auto mt-14 max-w-6xl">
      {/* Subtle outer glow matching Flow Desk brand crimson */}
      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-b from-rose-500/20 via-white/[0.04] to-transparent blur-xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e14] shadow-2xl shadow-black/70">
        {/* Window Top Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0a0c11] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="ml-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
              flowdesk.app/horizon-labs/team/frontend/issues
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Interactive Preview
            </span>
          </div>
        </div>

        {/* Main Workspace Split */}
        <div className="grid lg:grid-cols-[220px_1fr]">
          {/* App Sidebar Replica */}
          <aside className="hidden border-r border-white/[0.06] bg-[#0a0c10] p-3 text-left lg:flex lg:flex-col lg:justify-between">
            <div className="space-y-4">
              {/* Organization Switcher */}
              <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-rose-500 to-red-600 text-[11px] font-bold text-white">
                    HL
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-100">
                      Horizon Labs
                    </p>
                    <p className="text-[10px] text-zinc-500">Owner · 3 teams</p>
                  </div>
                </div>
                <ChevronsUpDown className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Personal Navigation */}
              <div className="space-y-1">
                <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-zinc-400">
                  <span className="flex items-center gap-2">
                    <Layers2Icon className="h-3.5 w-3.5 text-zinc-500" />
                    My Issues
                  </span>
                  <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-zinc-400">
                    4
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-zinc-400">
                  <span className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-zinc-500" />
                    Invitations
                  </span>
                  <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] text-rose-300">
                    2
                  </span>
                </div>
              </div>

              {/* User Teams */}
              <div>
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Your Teams
                </p>
                <div className="space-y-1">
                  <div className="rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-white">
                    <div className="flex items-center justify-between">
                      <span>Frontend</span>
                      <span className="text-[10px] text-rose-400">Active</span>
                    </div>
                    <div className="mt-1.5 space-y-1 border-l border-white/10 pl-2.5 text-[11px] font-normal text-zinc-400">
                      <p className="text-zinc-100">Issues (6)</p>
                      <p>Projects (4)</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-zinc-400">
                    <span>Backend</span>
                    <span className="text-[10px] text-zinc-600">3 proj</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-zinc-400">
                    <span>Mobile</span>
                    <span className="text-[10px] text-zinc-600">3 proj</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <Users className="h-3.5 w-3.5 text-rose-400" />
                <span>RBAC Guard Active</span>
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-zinc-500">
                Private projects &amp; team data scoped per member role.
              </p>
            </div>
          </aside>

          {/* Main Board / List Canvas */}
          <div className="flex flex-col text-left">
            {/* Toolbar Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0e1117] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="rounded bg-rose-500/15 px-2 py-0.5 text-xs font-semibold text-rose-300">
                  FE
                </span>
                <span className="text-sm font-semibold text-white">
                  Frontend Issues
                </span>
                <span className="text-xs text-zinc-500">
                  · {PREVIEW_ISSUES.length} tracked
                </span>
              </div>

              {/* Interactive Controls mirroring IssueDisplayControls */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Group By Toggle */}
                <div className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#141720] p-0.5 text-xs">
                  <span className=" hidden items-center gap-1 px-2 text-[11px] text-zinc-500 sm:inline-flex">
                    <SlidersHorizontal className="h-3 w-3" />
                    Group:
                  </span>
                  <button
                    type="button"
                    onClick={() => setGroupBy("status")}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      groupBy === "status"
                        ? "bg-white/10 text-white shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Status
                  </button>
                  <button
                    type="button"
                    onClick={() => setGroupBy("priority")}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      groupBy === "priority"
                        ? "bg-white/10 text-white shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Priority
                  </button>
                </div>

                {/* Labels Visibility Toggle */}
                <button
                  type="button"
                  onClick={() => setShowLabels((prev) => !prev)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                    showLabels
                      ? "border-rose-500/30 bg-rose-500/10 text-rose-200"
                      : "border-white/[0.08] bg-[#141720] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Labels: {showLabels ? "On" : "Off"}
                </button>

                {/* View Mode Toggle */}
                <div className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#141720] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("board")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      viewMode === "board"
                        ? "bg-rose-500 text-white shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <LayoutGrid className="h-3 w-3" />
                    Board
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      viewMode === "list"
                        ? "bg-rose-500 text-white shadow-sm"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <List className="h-3 w-3" />
                    List
                  </button>
                </div>
              </div>
            </div>

            {/* Dynamic Board or List Render */}
            {viewMode === "board" ? (
              <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
                {groups.map((group) => (
                  <div
                    key={group.id}
                    className="flex flex-col rounded-xl border border-white/[0.05] bg-[#11131a] p-2.5"
                  >
                    <div className="mb-2.5 flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        {group.headerBadge}
                        <span className="text-xs font-semibold text-zinc-200">
                          {group.label}
                        </span>
                      </div>
                      <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-zinc-400">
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
                            className={`group flex flex-col gap-2 rounded-lg border p-2.5 text-left transition ${
                              isSelected
                                ? "border-rose-500/50 bg-[#191c26] shadow-lg shadow-rose-950/20"
                                : "border-white/[0.06] bg-[#161821] hover:border-white/15 hover:bg-[#191c26]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-zinc-500">
                                {issue.identifier}
                              </span>
                              <span
                                title={issue.assignee.name}
                                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${issue.assignee.avatarClass}`}
                              >
                                {issue.assignee.initials}
                              </span>
                            </div>

                            <p className="line-clamp-2 text-xs leading-snug font-medium text-zinc-100">
                              {issue.title}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              <span className="inline-flex items-center gap-1 rounded border border-white/[0.06] bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-zinc-400">
                                <PriorityIcon
                                  className={`h-2.5 w-2.5 ${PRIORITY_META[issue.priority].className}`}
                                />
                                {PRIORITY_META[issue.priority].label}
                              </span>

                              {issue.isPrivateProject && (
                                <span className="inline-flex items-center gap-1 rounded border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-300">
                                  <Lock className="h-2.5 w-2.5" />
                                  Private
                                </span>
                              )}

                              {showLabels &&
                                issue.labels.map((lbl) => (
                                  <span
                                    key={lbl.name}
                                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] ${lbl.badgeClass}`}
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
            ) : (
              <div className="divide-y divide-white/[0.05] p-3">
                {groups.map((group) => (
                  <div key={group.id} className="py-2 first:pt-0 last:pb-0">
                    <div className="mb-1.5 flex items-center gap-2 px-2 py-1">
                      {group.headerBadge}
                      <span className="text-xs font-semibold text-zinc-300">
                        {group.label}
                      </span>
                      <span className="text-[11px] text-zinc-500">
                        ({group.items.length})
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
                            className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition ${
                              isSelected
                                ? "border-rose-500/40 bg-[#181b24]"
                                : "border-transparent bg-white/[0.015] hover:border-white/10 hover:bg-[#161922]"
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              <PriorityIcon
                                className={`h-3.5 w-3.5 shrink-0 ${PRIORITY_META[issue.priority].className}`}
                              />
                              <span className="shrink-0 font-mono text-xs text-zinc-500">
                                {issue.identifier}
                              </span>
                              <span className="truncate text-xs font-medium text-zinc-100">
                                {issue.title}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              {showLabels &&
                                issue.labels.map((lbl) => (
                                  <span
                                    key={lbl.name}
                                    className={`hidden items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] sm:inline-flex ${lbl.badgeClass}`}
                                  >
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${lbl.dotClass}`}
                                    />
                                    {lbl.name}
                                  </span>
                                ))}
                              <span className="rounded border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[10px] text-zinc-400">
                                {issue.project}
                              </span>
                              <span className="text-[11px] text-zinc-500">
                                {issue.updatedAt}
                              </span>
                              <span
                                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${issue.assignee.avatarClass}`}
                              >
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

            {/* Selected Issue Detail & Activity Inspector Footer */}
            <div className="border-t border-white/[0.07] bg-[#0a0c11] px-4 py-3">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-200">
                      <FileText className="h-3 w-3 text-rose-400" />
                      {selectedIssue.identifier}
                    </span>
                    <span className="text-xs font-semibold text-white">
                      {selectedIssue.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] ${STATUS_META[selectedIssue.status].textClass}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${STATUS_META[selectedIssue.status].dotClass}`}
                      />
                      {STATUS_META[selectedIssue.status].label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                      <SelectedPriorityIcon
                        className={`h-3 w-3 ${PRIORITY_META[selectedIssue.priority].className}`}
                      />
                      {PRIORITY_META[selectedIssue.priority].label}
                    </span>
                  </div>
                  <p className="truncate text-xs text-zinc-400">
                    <span className="text-zinc-500">BlockNote Spec:</span>{" "}
                    {selectedIssue.specExcerpt}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[11px] text-zinc-300">
                  <Activity className="h-3.5 w-3.5 text-rose-400" />
                  <span>{selectedIssue.latestActivity}</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
