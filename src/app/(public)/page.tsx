import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  FileText,
  Layers2Icon,
  LayoutGrid,
  Lock,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { WorkspacePreview } from "./_components/workspace-preview";

const PILLARS = [
  {
    value: "0ms Perceived Lag",
    label: "Optimistic multi-query mutations with automatic snapshot rollback",
  },
  {
    value: "In-Memory LRU",
    label: "Keyv & cache-manager acceleration on high-frequency Server Actions",
  },
  {
    value: "3-Tier RBAC",
    label: "Owner, Admin & Member guards across teams and private projects",
  },
  {
    value: "Board + List",
    label: "Multi-sensor dnd-kit boards with Zustand-persisted display controls",
  },
];

const RBAC_ROLES = [
  {
    role: "Owner",
    badgeClass: "border-rose-500/30 bg-rose-500/15 text-rose-300",
    summary:
      "Full workspace governance across organization lifecycle, teams, billing, and data deletion.",
    permissions: [
      "Update or delete organization workspaces",
      "Create, update, and delete teams & manage members",
      "View all team data and private projects org-wide",
      "Full create, archive, and delete rights on projects & issues",
    ],
  },
  {
    role: "Admin",
    badgeClass: "border-amber-500/30 bg-amber-500/15 text-amber-300",
    summary:
      "Operational control over teams, member invitations, project archiving, and cross-team visibility.",
    permissions: [
      "Invite members, assign roles, and manage pending invites",
      "Create and update teams and manage team rosters",
      "View cross-team issues and private projects across the org",
      "Create, update, and archive projects, labels, and cycles",
    ],
  },
  {
    role: "Member",
    badgeClass: "border-sky-500/30 bg-sky-500/15 text-sky-300",
    summary:
      "Focused execution scoped strictly to assigned teams and authorized private or public projects.",
    permissions: [
      "Access issues and projects within assigned teams only",
      "View private projects only when assigned as lead or member",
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
      "Spin up isolated slugged workspaces (like /horizon-labs), divide engineering and design into dedicated teams, and invite collaborators by email with pre-scoped roles.",
  },
  {
    step: "02",
    title: "Scope projects & rich block specs",
    description:
      "Assign project leads, set target timelines, lock sensitive initiatives as Private, and author structured issue descriptions inline with BlockNote.",
  },
  {
    step: "03",
    title: "Triage, drag, and ship without latency",
    description:
      "Focus on personal deliverables in My Issues, drag cards across status or priority columns, and let Flow Desk record every transition in the activity log.",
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
    <div className="relative flex h-full flex-col overflow-x-hidden overflow-y-auto scroll-smooth bg-[#080a0f] text-zinc-100 selection:bg-rose-500/30 selection:text-white">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.028]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-rose-600/12 blur-[130px]" />

      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#080a0f]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              width={36}
              height={36}
              alt="Flow Desk Logo"
              src="/flow-logo.png"
              className="h-9 w-9 object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-white">
              Flow Desk
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a
              href="#features"
              className="transition-colors hover:text-white"
            >
              Features
            </a>
            <a href="#speed" className="transition-colors hover:text-white">
              Performance
            </a>
            <a href="#rbac" className="transition-colors hover:text-white">
              Permissions
            </a>
            <a
              href="#workflow"
              className="transition-colors hover:text-white"
            >
              Workflow
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <LinkButton variant="ghost" size="sm" href="/sign-in">
              Sign In
            </LinkButton>
            <LinkButton variant="danger" size="sm" href="/sign-up">
              Get Started
            </LinkButton>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3.5 py-1 text-xs font-medium text-rose-300">
              <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              <span>
                Multi-tenant project workspaces &amp; zero-latency issue
                tracking
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Project management{" "}
              <span className="bg-gradient-to-r from-rose-400 via-red-400 to-orange-300 bg-clip-text text-transparent">
                engineered to feel instant.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Organize multi-team workspaces, drag issues across Kanban boards
              and high-density lists, write rich BlockNote specs, and enforce
              role-based access control without waiting on spinners.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <LinkButton
                variant="danger"
                size="lg"
                href="/sign-up"
                className="w-full sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  Create Workspace
                  <ArrowRight className="h-4 w-4" />
                </span>
              </LinkButton>
              <LinkButton
                variant="outline"
                size="lg"
                href="/sign-in"
                className="w-full sm:w-auto"
              >
                Try Demo Login
              </LinkButton>
            </div>

            <p className="mt-3.5 text-xs text-zinc-500">
              Want to explore right away? Use the one-click{" "}
              <Link
                href="/sign-in"
                className="text-zinc-300 underline decoration-white/20 underline-offset-4 transition hover:text-rose-300"
              >
                Demo Login
              </Link>{" "}
              on the sign-in screen.
            </p>
          </div>

          <WorkspacePreview />
        </section>

        <section className="border-y border-white/[0.06] bg-white/[0.015]">
          <div className="mx-auto grid max-w-7xl divide-y divide-white/[0.06] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
            {PILLARS.map((pillar) => (
              <div key={pillar.value} className="px-4 py-7 sm:px-6">
                <p className="text-lg font-semibold tracking-tight text-white">
                  {pillar.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {pillar.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-rose-400 uppercase">
              Workspace Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything your teams need. Nothing that slows them down.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Inspired by Linear and Jira, Flow Desk pairs clean information
              density with strict multi-tenant boundaries.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7 lg:col-span-7">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10">
                  <LayoutGrid className="h-5 w-5 text-rose-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Dual Board &amp; List Views with Multi-Sensor Drag &amp; Drop
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Switch seamlessly between Kanban boards and high-density lists
                  for both issues and projects. Group dynamically by{" "}
                  <span className="text-zinc-200">Status</span> or{" "}
                  <span className="text-zinc-200">Priority</span>, drag items
                  across columns via pointer, touch, or keyboard, and persist
                  visible card properties per user with Zustand.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                {[
                  { label: "Backlog", dot: "border border-dashed border-zinc-400" },
                  { label: "Planned", dot: "border border-zinc-300" },
                  {
                    label: "In Progress",
                    dot: "border border-amber-400 bg-amber-400/30",
                  },
                  { label: "Completed", dot: "bg-sky-400" },
                  { label: "Canceled", dot: "bg-zinc-500" },
                ].map((st) => (
                  <span
                    key={st.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-xs text-zinc-300"
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${st.dot}`} />
                    {st.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7 lg:col-span-5">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10">
                  <Building2 className="h-5 w-5 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Multi-Tenant Workspaces &amp; Teams
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Maintain completely isolated organization slugs, switch active
                  workspaces in one click, segment members into dedicated teams,
                  and manage pending email invitations with accept, reject, and
                  cancel flows.
                </p>
              </div>

              <div className="mt-6 space-y-2 border-t border-white/[0.06] pt-5 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="font-medium text-zinc-200">
                    /horizon-labs
                  </span>
                  <span className="rounded bg-rose-500/15 px-2 py-0.5 text-[11px] text-rose-300">
                    Owner
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <span className="font-medium text-zinc-200">
                    /craft-studio
                  </span>
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] text-amber-300">
                    Admin
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7 lg:col-span-5">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10">
                  <FileText className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  BlockNote Specs &amp; Inline Editing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Write structured block-based specs directly inside issues and
                  projects. Update titles, multi-assignees, color-coded
                  organization labels, project leads, and target dates inline
                  with Zod schema validation.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5">
                {[
                  {
                    name: "Bug",
                    cls: "border-red-500/25 bg-red-500/10 text-red-300",
                  },
                  {
                    name: "Feature",
                    cls: "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
                  },
                  {
                    name: "Performance",
                    cls: "border-violet-500/25 bg-violet-500/10 text-violet-300",
                  },
                  {
                    name: "Security",
                    cls: "border-orange-500/25 bg-orange-500/10 text-orange-300",
                  },
                  {
                    name: "Documentation",
                    cls: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
                  },
                ].map((tag) => (
                  <span
                    key={tag.name}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${tag.cls}`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7 lg:col-span-7">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10">
                  <Activity className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Personal Triage &amp; Automated Activity Audit Logs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Cut through workspace noise with dedicated{" "}
                  <span className="text-zinc-200">My Issues</span> views split
                  into Assigned and Created tabs. Every status transition,
                  priority shift, and assignee update is automatically recorded
                  on the issue timeline with actor attribution.
                </p>
              </div>

              <div className="mt-6 grid gap-2.5 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-zinc-300">
                  <Layers2Icon className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>Assigned &amp; Created personal views</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-zinc-300">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Auto-prefixed IDs (HOR-14, WEB-2)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="speed"
          className="scroll-mt-20 border-y border-white/[0.06] bg-[#0b0d13] py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Zap className="h-3.5 w-3.5" />
                <span>Low-Latency Architecture</span>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built from the database up to eliminate UI lag.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Project tools lose momentum when every status change blocks on a
                round-trip. Flow Desk coordinates client caches, server-side
                memory stores, and indexed LibSQL queries so interactions stay
                fluid.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-white/[0.07] bg-[#10131c] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      1. Multi-Cache Optimistic Updates &amp; Rollbacks
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      TanStack Query mutations snapshot and patch detail, team,
                      project, assigned, and created issue lists simultaneously
                      in <code className="text-zinc-200">onMutate</code>,
                      restoring prior state automatically if a Server Action
                      rejects.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#10131c] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      2. Server-Side In-Memory LRU Caching
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      High-frequency Drizzle queries and team-membership
                      verifications are wrapped in{" "}
                      <code className="text-zinc-200">cache-manager</code> and{" "}
                      <code className="text-zinc-200">KeyvCacheableMemory</code>{" "}
                      with targeted key eviction whenever issues, projects, or
                      rosters change.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#10131c] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                    <SlidersHorizontal className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      3. Persisted Local View Ergonomics
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                      Board vs. list mode, grouping dimensions, and visible
                      metadata toggles persist locally through Zustand
                      middleware so workspaces render your preferred layout
                      immediately.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="rbac"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-400 uppercase">
                <Shield className="h-3.5 w-3.5" />
                <span>Role-Based Access Control</span>
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Granular permissions enforced on server and UI.
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Powered by Better Auth Access Control, every mutation checks
                role statements on the server while{" "}
                <code className="text-zinc-200">PermissionGate</code> adapts the
                interface cleanly.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
              <Lock className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Private projects stay hidden from non-members automatically
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {RBAC_ROLES.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${item.badgeClass}`}
                    >
                      {item.role}
                    </span>
                    <Users className="h-4 w-4 text-zinc-500" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-5">
                    {item.permissions.map((perm) => (
                      <li
                        key={perm}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                        <span>{perm}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="workflow"
          className="scroll-mt-20 border-t border-white/[0.06] bg-white/[0.01] py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-wider text-rose-400 uppercase">
                How It Works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From workspace creation to shipped release
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-white/[0.07] bg-[#0e1017] p-7"
                >
                  <span className="font-mono text-xs font-semibold text-rose-400">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 rounded-2xl border border-white/[0.06] bg-[#0c0e14] p-6 text-center">
              <p className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Crafted with a modern TypeScript stack
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-rose-500/20 bg-gradient-to-b from-[#131620] to-[#0c0e14] px-6 py-16 text-center sm:px-12">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-rose-500/15 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to bring clarity to your team&apos;s workflow?
              </h2>
              <p className="mt-4 text-base text-zinc-400">
                Create a new organization workspace in seconds, or jump straight
                into a pre-populated multi-team workspace using the demo account
                on Sign In.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <LinkButton
                  variant="danger"
                  size="lg"
                  href="/sign-up"
                  className="w-full sm:w-auto"
                >
                  <span className="inline-flex items-center gap-2">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </LinkButton>
                <LinkButton
                  variant="outline"
                  size="lg"
                  href="/sign-in"
                  className="w-full sm:w-auto"
                >
                  Sign In / Demo Account
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] bg-[#07090d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Image
              width={24}
              height={24}
              alt="Flow Desk"
              src="/flow-logo.png"
              className="h-6 w-6 object-contain"
            />
            <span className="font-medium text-zinc-300">Flow Desk</span>
            <span>·</span>
            <span>Fast multi-tenant project &amp; issue tracking</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#features" className="transition hover:text-zinc-300">
              Features
            </a>
            <a href="#speed" className="transition hover:text-zinc-300">
              Performance
            </a>
            <a href="#rbac" className="transition hover:text-zinc-300">
              RBAC
            </a>
            <Link href="/sign-in" className="transition hover:text-zinc-300">
              Sign In
            </Link>
            <Link href="/sign-up" className="transition hover:text-zinc-300">
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
