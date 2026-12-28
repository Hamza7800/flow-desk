import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  Check,
  Database,
  FileText,
  Layers2Icon,
  LayoutGrid,
  Lock,
  Shield,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import { WorkspacePreview } from "./_components/workspace-preview";

const PILLARS = [
  {
    metric: "0ms Perceived Lag",
    detail: "Optimistic multi-query mutations with automatic snapshot rollback",
  },
  {
    metric: "In-Memory LRU",
    detail: "Keyv & cache-manager acceleration on high-frequency Server Actions",
  },
  {
    metric: "3-Tier RBAC",
    detail: "Owner, Admin & Member guards across teams and private projects",
  },
  {
    metric: "Board + List",
    detail: "Multi-sensor dnd-kit boards with Zustand-persisted display state",
  },
];

const RBAC_ROLES = [
  {
    role: "Owner",
    tag: "FULL GOVERNANCE",
    summary:
      "Complete workspace authority over organization lifecycle, team structure, and destructive actions.",
    permissions: [
      "Update or delete organization workspaces",
      "Create, update, and delete teams & manage rosters",
      "View all team data and private projects org-wide",
      "Full create, archive, and delete rights on projects & issues",
    ],
  },
  {
    role: "Admin",
    tag: "OPERATIONS",
    summary:
      "Day-to-day administration across member invitations, team management, and project archiving.",
    permissions: [
      "Invite collaborators, assign roles, and revoke pending invites",
      "Create and update teams and manage team members",
      "View cross-team issues and private projects across the org",
      "Create, update, and archive projects, labels, and cycles",
    ],
  },
  {
    role: "Member",
    tag: "SCOPED EXECUTION",
    summary:
      "Focused execution strictly scoped to assigned teams and authorized public or private projects.",
    permissions: [
      "Access issues and projects within assigned teams only",
      "View private projects only when designated lead or member",
      "Create and update issues, comments, labels, and cycles",
      "Triage personal workload via Assigned & Created views",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Structure organizations & teams",
    description:
      "Provision isolated slugged workspaces (/horizon-labs), organize engineering and design into dedicated teams, and invite members with scoped roles.",
  },
  {
    step: "02",
    title: "Scope projects & block specs",
    description:
      "Assign project leads, set target timelines, restrict sensitive initiatives as Private, and author structured issue specs inline with BlockNote.",
  },
  {
    step: "03",
    title: "Triage, drag, and ship",
    description:
      "Work from My Issues, drag tasks across status or priority lanes, and track every transition automatically in the issue activity timeline.",
  },
];

const TECH_STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript 5.8",
  "Turso / LibSQL",
  "Drizzle ORM",
  "Better Auth",
  "TanStack Query v5",
  "Zustand",
  "Tailwind CSS v4",
  "HeroUI v3",
  "BlockNote",
  "dnd-kit",
  "Docker",
];

export default function LandingPage() {
  return (
    <div className="relative flex h-full flex-col overflow-x-hidden overflow-y-auto scroll-smooth bg-[#090909] text-[#ededed] selection:bg-[var(--accent)]/30 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-[#090909]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                width={28}
                height={28}
                alt="Flow Desk Logo"
                src="/flow-logo.png"
                className="h-7 w-7 object-contain"
              />
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#fafafa]">
                Flow Desk
              </span>
            </Link>

            <nav className="hidden items-center gap-1 text-sm text-[#a1a1a1] md:flex">
              <a
                href="#features"
                className="rounded-full px-3 py-1.5 transition-colors hover:text-[#fafafa]"
              >
                Features
              </a>
              <a
                href="#performance"
                className="rounded-full px-3 py-1.5 transition-colors hover:text-[#fafafa]"
              >
                Performance
              </a>
              <a
                href="#permissions"
                className="rounded-full px-3 py-1.5 transition-colors hover:text-[#fafafa]"
              >
                Permissions
              </a>
              <a
                href="#workflow"
                className="rounded-full px-3 py-1.5 transition-colors hover:text-[#fafafa]"
              >
                Workflow
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/sign-in"
              className="inline-flex h-8 items-center justify-center rounded-[6px] border border-[#262626] bg-[#111111] px-3 text-[13px] font-medium text-[#ededed] transition-colors hover:border-[#383838] hover:bg-[#181818]"
            >
              Log In
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex h-8 items-center justify-center rounded-[6px] bg-[#ededed] px-3 text-[13px] font-medium text-[#090909] transition-colors hover:bg-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main className="relative flex-1">
        <section className="relative border-b border-[#1f1f1f]">
          <div className="mx-auto max-w-6xl border-x border-[#1f1f1f] px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-full max-w-4xl -translate-x-1/2 opacity-22 blur-[115px]"
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, var(--accent), transparent 55%), radial-gradient(circle at 68% 22%, oklch(0.75 0.14 65), transparent 50%)",
              }}
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 hidden font-mono text-xs text-[#333333] select-none xl:block"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 hidden font-mono text-xs text-[#333333] select-none xl:block"
            >
              +
            </span>

            <div className="relative mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#8f8f8f] uppercase">
                Multi-Tenant Project &amp; Issue Tracking
              </p>

              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#fafafa] sm:text-5xl lg:text-[56px] lg:leading-[1.04]">
                Project management engineered to feel instant.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1a1] sm:text-[17px]">
                Organize multi-team workspaces, drag issues across Kanban boards
                and high-density lists, write structured BlockNote specs, and
                enforce role-based access control without waiting on round-trips.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/sign-up"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#ededed] px-6 text-[15px] font-medium text-[#090909] transition-colors hover:bg-white sm:w-auto"
                >
                  <span>Start Workspace</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/sign-in"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#262626] bg-[#111111] px-6 text-[15px] font-medium text-[#ededed] transition-colors hover:border-[#3a3a3a] hover:bg-[#171717] sm:w-auto"
                >
                  Try Demo Login
                </Link>
              </div>

              <p className="mt-4 text-xs text-[#737373]">
                Explore pre-seeded organizations immediately with one-click{" "}
                <Link
                  href="/sign-in"
                  className="text-[#ededed] underline decoration-[#404040] underline-offset-4 transition-colors hover:decoration-[#ededed]"
                >
                  Demo Login
                </Link>
                .
              </p>
            </div>

            <WorkspacePreview />
          </div>
        </section>

        <section className="border-b border-[#1f1f1f]">
          <div className="mx-auto grid max-w-6xl gap-px border-x border-[#1f1f1f] bg-[#1f1f1f] sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => (
              <div key={pillar.metric} className="bg-[#090909] p-6 sm:p-7">
                <p className="text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
                  {pillar.metric}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#8f8f8f]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-14 border-b border-[#1f1f1f]">
          <div className="mx-auto max-w-6xl border-x border-[#1f1f1f]">
            <div className="border-b border-[#1f1f1f] px-6 py-14 sm:px-10 sm:py-16">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#8f8f8f] uppercase">
                Capabilities
              </p>
              <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-[-0.035em] text-[#fafafa] sm:text-[32px] sm:leading-[1.2]">
                Everything your teams need. Nothing that slows them down.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1a1a1] sm:text-base">
                Inspired by Linear and Jira, Flow Desk combines high-density
                issue views with strict organization and team isolation.
              </p>
            </div>

            <div className="grid gap-px bg-[#1f1f1f] lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#0b0b0b] p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#8f8f8f]">
                    <LayoutGrid className="h-4 w-4 text-[#ededed]" />
                    <span>VIEWS &amp; DRAG-AND-DROP</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa] sm:text-xl">
                    Dual Kanban boards and high-density list views
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1a1]">
                    Toggle seamlessly between Board and List layouts for both
                    issues and projects. Group dynamically by Status or
                    Priority, sort across lanes via pointer, touch, or keyboard,
                    and persist display properties per user with Zustand.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-[#1c1c1c] pt-5">
                  {[
                    {
                      label: "Backlog",
                      dot: "border border-dashed border-[#666666]",
                    },
                    { label: "Planned", dot: "border border-[#a1a1a1]" },
                    { label: "In Progress", dot: "bg-[var(--warning)]" },
                    { label: "Completed", dot: "bg-[#ededed]" },
                    { label: "Canceled", dot: "bg-[#525252]" },
                  ].map((st) => (
                    <span
                      key={st.label}
                      className="inline-flex items-center gap-2 rounded-[6px] border border-[#222222] bg-[#121212] px-2.5 py-1 text-xs text-[#c4c4c4]"
                    >
                      <span className={`h-2 w-2 rounded-full ${st.dot}`} />
                      {st.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0b0b0b] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#8f8f8f]">
                    <Building2 className="h-4 w-4 text-[#ededed]" />
                    <span>MULTI-TENANCY</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa] sm:text-xl">
                    Isolated workspaces &amp; team hierarchies
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1a1]">
                    Operate multiple organization slugs, switch active
                    workspaces instantaneously, group members into dedicated
                    teams, and manage pending email invitations with accept,
                    reject, and revoke flows.
                  </p>
                </div>

                <div className="mt-8 space-y-2 border-t border-[#1c1c1c] pt-5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-[6px] border border-[#222222] bg-[#121212] px-3 py-2">
                    <span className="text-[#ededed]">/horizon-labs</span>
                    <span className="text-[#8f8f8f]">owner</span>
                  </div>
                  <div className="flex items-center justify-between rounded-[6px] border border-[#222222] bg-[#121212] px-3 py-2">
                    <span className="text-[#ededed]">/craft-studio</span>
                    <span className="text-[#8f8f8f]">admin</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0b0b0b] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#8f8f8f]">
                    <FileText className="h-4 w-4 text-[#ededed]" />
                    <span>BLOCKNOTE EDITOR</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa] sm:text-xl">
                    Structured block specs &amp; inline editing
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1a1]">
                    Author rich block descriptions directly inside issues and
                    projects. Edit titles, multi-assignees, workspace labels,
                    project leads, and target dates inline with Zod validation.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-1.5 border-t border-[#1c1c1c] pt-5">
                  {[
                    "Bug",
                    "Feature",
                    "Performance",
                    "Security",
                    "Documentation",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[5px] border border-[#242424] bg-[#131313] px-2.5 py-1 text-[11px] font-medium text-[#b5b5b5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0b0b0b] p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#8f8f8f]">
                    <Activity className="h-4 w-4 text-[#ededed]" />
                    <span>TRIAGE &amp; AUDIT</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa] sm:text-xl">
                    Personal triage &amp; automated activity timelines
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1a1]">
                    Focus on personal deliverables with dedicated My Issues
                    views split into Assigned and Created tabs. Every status
                    change, priority update, and assignee shift is recorded
                    automatically with actor attribution.
                  </p>
                </div>

                <div className="mt-8 grid gap-2 border-t border-[#1c1c1c] pt-5 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 rounded-[6px] border border-[#222222] bg-[#121212] px-3 py-2 text-xs text-[#c4c4c4]">
                    <Layers2Icon className="h-3.5 w-3.5 shrink-0 text-[#8f8f8f]" />
                    <span>Assigned &amp; Created views</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-[6px] border border-[#222222] bg-[#121212] px-3 py-2 font-mono text-xs text-[#c4c4c4]">
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#8f8f8f]" />
                    <span>HOR-14 · WEB-2 IDs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="performance"
          className="scroll-mt-14 border-b border-[#1f1f1f]"
        >
          <div className="mx-auto grid max-w-6xl gap-px border-x border-[#1f1f1f] bg-[#1f1f1f] lg:grid-cols-12">
            <div className="flex flex-col justify-center bg-[#090909] p-6 sm:p-10 lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#8f8f8f] uppercase">
                Performance Architecture
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#fafafa] sm:text-[32px] sm:leading-[1.2]">
                Built from the database up to eliminate UI lag.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1a1] sm:text-base">
                Project tools lose momentum when every status change blocks on a
                network round-trip. Flow Desk coordinates client caches,
                in-memory server stores, and indexed LibSQL queries so every
                action responds immediately.
              </p>
            </div>

            <div className="grid gap-px bg-[#1f1f1f] lg:col-span-7">
              <div className="bg-[#0c0c0c] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#fafafa]">
                      01. Multi-cache optimistic updates &amp; rollbacks
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1a1]">
                      TanStack Query mutations snapshot and patch detail, team,
                      project, assigned, and created issue caches simultaneously
                      inside{" "}
                      <code className="rounded bg-[#171717] px-1.5 py-0.5 font-mono text-xs text-[#ededed]">
                        onMutate
                      </code>
                      , restoring prior state automatically on failure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0c0c0c] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <Database className="mt-0.5 h-4 w-4 shrink-0 text-[#ededed]" />
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#fafafa]">
                      02. Server-side in-memory LRU caching
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1a1]">
                      Frequent Drizzle queries and team-membership checks run
                      through{" "}
                      <code className="rounded bg-[#171717] px-1.5 py-0.5 font-mono text-xs text-[#ededed]">
                        cache-manager
                      </code>{" "}
                      and{" "}
                      <code className="rounded bg-[#171717] px-1.5 py-0.5 font-mono text-xs text-[#ededed]">
                        KeyvCacheableMemory
                      </code>{" "}
                      with targeted invalidation on writes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0c0c0c] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[#ededed]" />
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#fafafa]">
                      03. Persisted local view state
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1a1]">
                      Board vs. list mode, grouping axes, and card property
                      toggles persist locally via Zustand middleware so every
                      workspace opens in your exact layout.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="permissions"
          className="scroll-mt-14 border-b border-[#1f1f1f]"
        >
          <div className="mx-auto max-w-6xl border-x border-[#1f1f1f]">
            <div className="flex flex-col justify-between gap-6 border-b border-[#1f1f1f] px-6 py-14 sm:px-10 sm:py-16 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-[#8f8f8f] uppercase">
                  <Shield className="h-3.5 w-3.5 text-[#ededed]" />
                  <span>Access Control</span>
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#fafafa] sm:text-[32px] sm:leading-[1.2]">
                  Granular permissions enforced on server and UI.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a1a1] sm:text-base">
                  Built on Better Auth Access Control, every mutation verifies
                  role statements on the server while{" "}
                  <code className="rounded bg-[#171717] px-1.5 py-0.5 font-mono text-xs text-[#ededed]">
                    PermissionGate
                  </code>{" "}
                  keeps client controls aligned.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-[6px] border border-[#242424] bg-[#111111] px-3.5 py-2 text-xs text-[#c4c4c4] lg:self-auto">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#8f8f8f]" />
                <span>Private projects stay hidden from non-members</span>
              </div>
            </div>

            <div className="grid gap-px bg-[#1f1f1f] md:grid-cols-3">
              {RBAC_ROLES.map((item) => (
                <div
                  key={item.role}
                  className="flex flex-col justify-between bg-[#0b0b0b] p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold tracking-[-0.02em] text-[#fafafa]">
                        {item.role}
                      </span>
                      <span className="rounded-[4px] border border-[#242424] bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#8f8f8f]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#a1a1a1]">
                      {item.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#1c1c1c] pt-5">
                      {item.permissions.map((perm) => (
                        <li
                          key={perm}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#c4c4c4]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ededed]" />
                          <span>{perm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="workflow"
          className="scroll-mt-14 border-b border-[#1f1f1f]"
        >
          <div className="mx-auto max-w-6xl border-x border-[#1f1f1f]">
            <div className="border-b border-[#1f1f1f] px-6 py-14 sm:px-10 sm:py-16">
              <p className="font-mono text-xs font-medium tracking-[0.08em] text-[#8f8f8f] uppercase">
                Workflow
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#fafafa] sm:text-[32px] sm:leading-[1.2]">
                From workspace creation to shipped release.
              </h2>
            </div>

            <div className="grid gap-px border-b border-[#1f1f1f] bg-[#1f1f1f] md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="bg-[#0b0b0b] p-6 sm:p-8">
                  <span className="font-mono text-xs font-medium text-[#737373]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-[#fafafa] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1a1]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#090909] px-6 py-8 sm:px-10">
              <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#737373] uppercase">
                Engineered With
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[5px] border border-[#222222] bg-[#111111] px-2.5 py-1 font-mono text-xs text-[#b5b5b5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#1f1f1f]">
          <div className="mx-auto max-w-6xl border-x border-[#1f1f1f] px-6 py-20 text-center sm:px-10 sm:py-24">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-[-0.04em] text-[#fafafa] sm:text-4xl">
              Ready to streamline your team&apos;s workflow?
            </h2>
            <p className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-[#a1a1a1] sm:text-base">
              Create a new organization workspace in seconds, or explore a
              populated multi-team workspace right now using the demo account.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#ededed] px-6 text-[15px] font-medium text-[#090909] transition-colors hover:bg-white sm:w-auto"
              >
                <span>Create Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#262626] bg-[#111111] px-6 text-[15px] font-medium text-[#ededed] transition-colors hover:border-[#3a3a3a] hover:bg-[#171717] sm:w-auto"
              >
                Sign In / Demo Account
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#090909]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-x border-[#1f1f1f] px-4 py-8 text-xs text-[#737373] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              width={20}
              height={20}
              alt="Flow Desk"
              src="/flow-logo.png"
              className="h-5 w-5 object-contain"
            />
            <span className="font-medium text-[#ededed]">Flow Desk</span>
            <span className="text-[#404040]">/</span>
            <span>Multi-tenant project &amp; issue tracking</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#features"
              className="transition-colors hover:text-[#ededed]"
            >
              Features
            </a>
            <a
              href="#performance"
              className="transition-colors hover:text-[#ededed]"
            >
              Performance
            </a>
            <a
              href="#permissions"
              className="transition-colors hover:text-[#ededed]"
            >
              Permissions
            </a>
            <Link
              href="/sign-in"
              className="transition-colors hover:text-[#ededed]"
            >
              Log In
            </Link>
            <Link
              href="/sign-up"
              className="transition-colors hover:text-[#ededed]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
