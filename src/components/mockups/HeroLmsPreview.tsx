"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  FolderKanban,
  GraduationCap,
  Layers,
  Lock,
  Play,
  Radio,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { cn } from "cn";
import type { HeroPreviewTabId } from "@/data/platform-views";

interface HeroLmsPreviewProps {
  activeTab: HeroPreviewTabId;
}

const SIDEBAR_ITEMS = [
  { id: "platform", label: "Overview", icon: Layers },
  { id: "student", label: "Courses", icon: BookOpen },
  { id: "instructor", label: "Curriculum", icon: FolderKanban },
  { id: "administration", label: "Governance", icon: ShieldCheck },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
] as const;

export function HeroLmsPreview({ activeTab }: HeroLmsPreviewProps) {
  return (
    <div className="product-frame-shadow relative mx-auto w-full overflow-hidden rounded-[16px] border border-border bg-surface-warm sm:rounded-[26px]">
      {/* Browser / Application Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#E3E6DC]" />
          <span className="size-2.5 rounded-full bg-[#E3E6DC]" />
          <span className="size-2.5 rounded-full bg-[#E3E6DC]" />
          <div className="ml-2 hidden items-center gap-2 rounded-full border border-border bg-surface-warm px-3 py-1 text-[0.72rem] text-ink-muted sm:flex">
            <Lock className="size-3 text-ink-subtle" strokeWidth={1.7} />
            <span className="font-medium text-ink">yourbrand-lms.app</span>
            <span className="text-ink-subtle">/</span>
            <span>{activeTab}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-full border border-border bg-surface-warm px-3 py-1 text-[0.72rem] text-ink-muted md:flex">
            <Search className="size-3" strokeWidth={1.7} />
            <span>Search courses, cohorts, exams...</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-green px-2.5 py-1 text-[0.7rem] font-medium text-ink">
            <span className="size-1.5 rounded-full bg-[#5C8D14]" />
            Interactive Preview
          </span>
        </div>
      </div>

      {/* Main Application Shell */}
      <div className="grid grid-cols-1 bg-surface-warm lg:min-h-[490px] lg:grid-cols-[220px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-border bg-surface p-4 lg:flex">
          <div className="flex flex-col gap-5">
            {/* Workspace Selector */}
            <div className="flex items-center justify-between rounded-xl border border-border bg-surface-warm px-3 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-ink text-xs font-semibold text-lime">
                  YB
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-ink leading-tight">
                    Northstar Academy
                  </span>
                  <span className="text-[0.68rem] text-ink-muted">
                    Autumn Cohort
                  </span>
                </div>
              </div>
              <ChevronRight className="size-3.5 text-ink-subtle" />
            </div>

            {/* Sidebar Nav */}
            <nav aria-label="LMS Preview Sidebar" className="flex flex-col gap-1">
              <span className="px-2.5 pb-1 text-[0.65rem] font-semibold tracking-[0.12em] text-ink-subtle uppercase">
                Workspace
              </span>
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeTab;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] font-medium transition-colors",
                      isActive
                        ? "bg-canvas text-ink"
                        : "text-ink-muted"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4",
                        isActive ? "text-ink" : "text-ink-subtle"
                      )}
                      strokeWidth={1.7}
                    />
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="ml-auto size-1.5 rounded-full bg-ink" />
                    )}
                  </div>
                );
              })}

              <span className="mt-4 px-2.5 pb-1 text-[0.65rem] font-semibold tracking-[0.12em] text-ink-subtle uppercase">
                Tools
              </span>
              <div className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] text-ink-muted">
                <Video className="size-4 text-ink-subtle" strokeWidth={1.7} />
                <span>Live Classrooms</span>
                <span className="ml-auto rounded-full bg-lime px-1.5 py-0.5 text-[0.62rem] font-semibold text-ink">
                  Live
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] text-ink-muted">
                <Award className="size-4 text-ink-subtle" strokeWidth={1.7} />
                <span>Certificates</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] text-ink-muted">
                <Settings className="size-4 text-ink-subtle" strokeWidth={1.7} />
                <span>Settings & SSO</span>
              </div>
            </nav>
          </div>

          {/* Sidebar Bottom Summary */}
          <div className="rounded-xl border border-border bg-canvas/70 p-3">
            <div className="flex items-center justify-between text-[0.72rem] font-medium text-ink">
              <span>Term Progress</span>
              <span>74%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
              <div className="h-full w-[74%] rounded-full bg-ink" />
            </div>
            <p className="mt-2 text-[0.68rem] text-ink-muted">
              14 of 19 weekly milestones completed
            </p>
          </div>
        </aside>

        {/* Main Animated View Area */}
        <div className="relative overflow-hidden p-3 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="h-full"
            >
              {activeTab === "platform" && <PlatformOverviewView />}
              {activeTab === "student" && <StudentExperienceView />}
              {activeTab === "instructor" && <InstructorStudioView />}
              {activeTab === "administration" && <AdminGovernanceView />}
              {activeTab === "analytics" && <AnalyticsOverviewView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function PlatformOverviewView() {
  const courses = [
    {
      title: "Applied Product Engineering",
      track: "Cohort 08 · Live + Recorded",
      progress: 82,
      lessons: "18 / 22 lessons",
      bg: "bg-soft-green",
      accent: "#9ED934",
      next: "Next live studio · Thu 6:00 PM",
    },
    {
      title: "Data Systems & Analytics",
      track: "Self-Paced · Accredited",
      progress: 64,
      lessons: "11 / 17 lessons",
      bg: "bg-lavender/70",
      accent: "#B48CF2",
      next: "Module 4 Quiz due in 2 days",
    },
    {
      title: "Design Systems Architecture",
      track: "Workshop Track · Capstone",
      progress: 48,
      lessons: "6 / 12 lessons",
      bg: "bg-cyan/80",
      accent: "#6BC2CE",
      next: "Peer rubric review open",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[0.72rem] font-medium text-ink-muted">
            Monday · Active Learning Hub
          </p>
          <h3 className="font-heading text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
            Good afternoon — 3 active tracks in progress
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink">
            <Radio className="size-3.5 text-[#5C8D14]" strokeWidth={2} />
            Live Seminar in 25m
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-white">
            <Play className="size-3 fill-current" />
            Resume Lesson
          </span>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Active Courses", value: "06", meta: "2 live cohorts" },
          { label: "Completion Rate", value: "74%", meta: "+8% this week" },
          { label: "Assessments Passed", value: "14 / 15", meta: "Avg. 89 score" },
          { label: "Certificates", value: "03", meta: "Verified credentials" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-surface p-3.5"
          >
            <p className="text-[0.7rem] font-medium text-ink-muted">{stat.label}</p>
            <p className="mt-1 font-heading text-xl font-medium tracking-[-0.03em] text-ink">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[0.68rem] text-ink-subtle">{stat.meta}</p>
          </div>
        ))}
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.title}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
          >
            {/* Custom Architectural Thumbnail */}
            <div className={cn("relative h-24 overflow-hidden p-3.5", course.bg)}>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-surface/90 px-2.5 py-0.5 text-[0.65rem] font-medium text-ink">
                  {course.track}
                </span>
                <span className="flex size-7 items-center justify-center rounded-full bg-surface/90 text-ink">
                  <GraduationCap className="size-3.5" strokeWidth={1.7} />
                </span>
              </div>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 size-24 opacity-45"
                viewBox="0 0 100 100"
                fill="none"
              >
                <circle cx="62" cy="62" r="36" fill={course.accent} />
                <rect x="14" y="54" width="38" height="38" rx="12" fill="#FFFFFF" />
              </svg>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
              <div>
                <h4 className="font-heading text-sm font-medium tracking-[-0.015em] text-ink">
                  {course.title}
                </h4>
                <p className="mt-1 text-[0.72rem] text-ink-muted">{course.next}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[0.7rem]">
                  <span className="text-ink-muted">{course.lessons}</span>
                  <span className="font-semibold text-ink">{course.progress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-ink"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudentExperienceView() {
  const chapters = [
    { title: "01. Designing Multi-Cohort Curricula", duration: "12:40", done: true },
    { title: "02. Adaptive Video & Chapter Markers", duration: "18:15", done: true },
    { title: "03. Live Classroom Breakout Workflows", duration: "24:05", active: true },
    { title: "04. Rubric-Based Capstone Submission", duration: "15:30", done: false },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_1fr]">
      {/* Focused Video Player Card */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="relative flex min-h-[224px] flex-col justify-between gap-4 bg-charcoal p-4 text-white sm:aspect-[16/9] sm:min-h-0 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.68rem] font-medium text-white/90">
              Module 03 · Lesson 03
            </span>
            <span className="rounded-full bg-lime px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
              1080p Adaptive HLS
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex size-11 items-center justify-center rounded-full bg-lime text-ink shadow-md sm:size-12">
              <Play className="ml-0.5 size-5 fill-current" />
            </div>
            <p className="font-heading text-sm font-medium text-white">
              Live Classroom Breakout Workflows
            </p>
            <p className="text-[0.72rem] text-white/60">
              Instructor: Dr. R. Deshmukh · Synchronized slide notes enabled
            </p>
          </div>

          {/* Scrubber Bar */}
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[58%] rounded-full bg-lime" />
            </div>
            <div className="flex items-center justify-between text-[0.68rem] text-white/65">
              <span>13:54 / 24:05</span>
              <span>1.25x · Captions ON</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4">
          <div>
            <p className="text-xs font-semibold text-ink">Key Takeaway Note</p>
            <p className="text-[0.74rem] text-ink-muted">
              Timestamped bookmarks sync automatically to your study notebook.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-surface-warm px-3 py-1 text-[0.72rem] font-medium text-ink">
            Download Slides
          </span>
        </div>
      </div>

      {/* Syllabus & Submission Panel */}
      <div className="flex flex-col gap-3.5">
        <div className="rounded-2xl border border-border bg-surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-ink">Module Syllabus</span>
            <span className="text-[0.7rem] text-ink-muted">2 of 4 complete</span>
          </div>
          <div className="flex flex-col gap-2">
            {chapters.map((chapter) => (
              <div
                key={chapter.title}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs",
                  chapter.active
                    ? "border border-ink/15 bg-soft-green/70 font-medium text-ink"
                    : "bg-surface-warm text-ink-muted"
                )}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <CheckCircle2
                    className={cn(
                      "size-3.5 shrink-0",
                      chapter.done
                        ? "text-[#4D7B0F]"
                        : chapter.active
                          ? "text-ink"
                          : "text-ink-subtle"
                    )}
                    strokeWidth={1.8}
                  />
                  <span className="truncate">{chapter.title}</span>
                </div>
                <span className="shrink-0 text-[0.68rem] text-ink-subtle">
                  {chapter.duration}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-lavender/45 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <FileCheck2 className="size-3.5" strokeWidth={1.8} />
              Assignment Checkpoint
            </span>
            <span className="rounded-full bg-surface px-2 py-0.5 text-[0.68rem] font-medium text-ink">
              Due Friday
            </span>
          </div>
          <p className="mt-1.5 text-[0.74rem] leading-relaxed text-ink-muted">
            Submit your system architecture diagram for rubric evaluation by cohort mentors.
          </p>
        </div>
      </div>
    </div>
  );
}

function InstructorStudioView() {
  const queue = [
    { student: "Neha Kulkarni", task: "Module 4 Architecture Brief", status: "Ready to grade", rubric: "4 criteria" },
    { student: "Daniel Okafor", task: "Live Lab Capstone PR", status: "Ready to grade", rubric: "5 criteria" },
    { student: "Priya Nair", task: "Assessment Retake Review", status: "Flagged question", rubric: "Auto + Manual" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_1fr]">
      {/* Curriculum Authoring Canvas */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-ink-subtle uppercase">
              Curriculum Builder
            </p>
            <h4 className="font-heading text-sm font-medium text-ink">
              Cohort 08 · Full-Stack Systems Track
            </h4>
          </div>
          <span className="rounded-full bg-lime px-2.5 py-1 text-[0.68rem] font-semibold text-ink">
            Published
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {[
            { type: "Video", title: "Week 03 · Relational Data Modeling", meta: "28m · Captioned", tone: "bg-cyan/70" },
            { type: "Live", title: "Workshop · Schema Review Clinic", meta: "Thu 6:00 PM · 84 RSVPs", tone: "bg-soft-green" },
            { type: "Quiz", title: "Timed Checkpoint · 20 Questions", meta: "Randomized pool · 35m", tone: "bg-lavender/70" },
            { type: "Project", title: "Graded Rubric Assignment", meta: "Peer + Faculty review", tone: "bg-surface-warm" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-warm px-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={cn("shrink-0 rounded-md px-2 py-0.5 text-[0.65rem] font-semibold text-ink", item.tone)}>
                  {item.type}
                </span>
                <span className="truncate text-xs font-medium text-ink">{item.title}</span>
              </div>
              <span className="hidden shrink-0 text-[0.68rem] text-ink-muted sm:inline">
                {item.meta}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Faculty Grading Queue */}
      <div className="flex flex-col gap-3.5">
        <div className="rounded-2xl border border-border bg-surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-ink">Rubric Grading Queue</span>
            <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
              12 pending
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {queue.map((row) => (
              <div
                key={row.student}
                className="flex items-center justify-between rounded-xl border border-border bg-surface-warm p-3"
              >
                <div>
                  <p className="text-xs font-semibold text-ink">{row.student}</p>
                  <p className="text-[0.7rem] text-ink-muted">{row.task}</p>
                </div>
                <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[0.66rem] font-medium text-ink">
                  {row.rubric}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-border bg-canvas px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Calendar className="size-4 text-ink" strokeWidth={1.7} />
            <div>
              <p className="text-xs font-semibold text-ink">Attendance Auto-Sync</p>
              <p className="text-[0.7rem] text-ink-muted">Connected to LiveKit Classroom</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-ink">Active</span>
        </div>
      </div>
    </div>
  );
}

function AdminGovernanceView() {
  const tenants = [
    { name: "Main Campus Academy", domain: "learn.northstar.edu", roles: "4 roles", billing: "Annual Plan", status: "Active" },
    { name: "Executive Education Portal", domain: "exec.northstar.edu", roles: "3 roles", billing: "B2B Seats", status: "Active" },
    { name: "Partner Certification Hub", domain: "partners.northstar.edu", roles: "2 roles", billing: "Voucher Pool", status: "SSO Ready" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "SAML 2.0 & OIDC SSO", value: "Verified", tone: "bg-soft-green" },
          { icon: Users, title: "Role Permission Policies", value: "18 Granular Scopes", tone: "bg-lavender/65" },
          { icon: Sparkles, title: "White-Label Portals", value: "3 Branded Domains", tone: "bg-cyan/75" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3.5"
            >
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-ink", card.tone)}>
                <Icon className="size-4" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-[0.7rem] text-ink-muted">{card.title}</p>
                <p className="text-xs font-semibold text-ink">{card.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Multi-Tenant Directory Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-xs font-semibold text-ink">
            Multi-Tenant Learning Portals
          </span>
          <span className="text-[0.7rem] text-ink-muted">Audit Logging Enabled</span>
        </div>
        <div className="divide-y divide-border">
          {tenants.map((tenant) => (
            <div
              key={tenant.name}
              className="grid grid-cols-1 gap-2 px-4 py-3 text-xs sm:grid-cols-[1.5fr_1.3fr_0.9fr_0.7fr] sm:items-center"
            >
              <span className="font-semibold text-ink">{tenant.name}</span>
              <span className="font-mono text-[0.7rem] text-ink-muted">{tenant.domain}</span>
              <span className="text-ink-muted">{tenant.billing}</span>
              <span className="inline-flex w-fit items-center rounded-full bg-soft-green px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                {tenant.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface px-4 py-3 text-xs">
        <span className="text-ink-muted">
          Role Matrix: <strong className="font-medium text-ink">Super Admin · Faculty · Mentor · Learner · Finance Auditor</strong>
        </span>
        <span className="rounded-full bg-canvas px-2.5 py-1 text-[0.7rem] font-medium text-ink">
          Zero-trust RBAC
        </span>
      </div>
    </div>
  );
}

function AnalyticsOverviewView() {
  const modules = [
    { name: "Week 01 · Foundations", completion: 96 },
    { name: "Week 02 · Core Workflows", completion: 89 },
    { name: "Week 03 · Applied Lab", completion: 81 },
    { name: "Week 04 · Timed Evaluation", completion: 74 },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
      {/* Cohort Engagement Curve */}
      <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-ink-subtle uppercase">
              Cohort Telemetry
            </p>
            <h4 className="font-heading text-sm font-medium text-ink">
              Weekly Completion & Assessment Velocity
            </h4>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-soft-green px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
            <Clock className="size-3" />
            Live Sync
          </span>
        </div>

        <div className="my-4">
          <svg viewBox="0 0 420 145" className="h-36 w-full" aria-label="Cohort progression chart">
            <defs>
              <linearGradient id="lmsChartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D7FF69" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#D7FF69" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[25, 60, 95, 130].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="420"
                y2={y}
                stroke="#EAECE5"
                strokeDasharray="4 4"
              />
            ))}
            <path
              d="M 10 118 C 70 106, 110 86, 165 74 C 225 60, 275 44, 330 34 C 365 28, 390 22, 410 18 L 410 136 L 10 136 Z"
              fill="url(#lmsChartFill)"
            />
            <path
              d="M 10 118 C 70 106, 110 86, 165 74 C 225 60, 275 44, 330 34 C 365 28, 390 22, 410 18"
              fill="none"
              stroke="#20221D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {[
              { x: 10, y: 118 },
              { x: 165, y: 74 },
              { x: 330, y: 34 },
              { x: 410, y: 18 },
            ].map((pt) => (
              <circle
                key={pt.x}
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                fill="#D7FF69"
                stroke="#20221D"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-2.5 text-[0.7rem] text-ink-muted">
          <span>W1</span>
          <span>W3</span>
          <span>W5</span>
          <span>W7</span>
          <span>W9</span>
          <span>Current</span>
        </div>
      </div>

      {/* Module Retention Breakdown */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
        <div>
          <p className="text-xs font-semibold text-ink">Module Completion Funnel</p>
          <p className="text-[0.7rem] text-ink-muted">
            Identify exact lessons where learners slow down
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {modules.map((mod) => (
            <div key={mod.name} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">{mod.name}</span>
                <span className="font-semibold text-ink">{mod.completion}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-ink"
                  style={{ width: `${mod.completion}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-cyan/55 px-3 py-2 text-[0.72rem] text-ink">
          Export scheduled weekly reports in CSV, PDF, or warehouse webhook format.
        </div>
      </div>
    </div>
  );
}
