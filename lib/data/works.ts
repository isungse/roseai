import {
  Archive,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  Car,
  ChartLine,
  CheckSquare,
  ClipboardList,
  Contact,
  DatabaseBackup,
  DoorOpen,
  FileCheck,
  FileClock,
  FileCog,
  FilePen,
  FileSignature,
  FileText,
  Flag,
  FolderClosed,
  FolderOpen,
  Fuel,
  Hash,
  Headset,
  Inbox,
  LayoutDashboard,
  LayoutGrid,
  LayoutTemplate,
  ListTodo,
  Lock,
  Mail,
  MailOpen,
  Megaphone,
  MessageSquare,
  MonitorSmartphone,
  Network,
  Newspaper,
  RefreshCw,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  SquarePen,
  Stamp,
  Store,
  Trash2,
  Users,
  Vote,
  type LucideIcon,
} from "lucide-react";

import type { PictureKey } from "@/lib/works/pictures";

// Locale-invariant product metadata for the site. Human-readable strings live
// under `works.*` in messages/ko.json (Korean-only, see i18n.md). Icons mirror
// the product's own sidebar so the tour reads as the real menu.

/** Latin letters only, by owner decision — never transliterated. */
export const WORKS_PRODUCT_NAME = "ROSE-AI WORKS";

export const WORKS_FEATURE_SLUGS = [
  "approval",
  "messenger",
  "attendance",
  "board",
  "support",
] as const;

export type WorksFeatureSlug = (typeof WORKS_FEATURE_SLUGS)[number];

// Site paths. The product is the whole site, so the feature pages sit at the
// top level; every link is built here rather than spelled out in components.
export const TOUR_HREF = "/tour";

export function featureHref(slug: WorksFeatureSlug): string {
  return `/${slug}`;
}

/** Deep link into the tour with one menu selected (`TourExplorer` reads `?menu=`). */
export function tourMenuHref(menuKey: string): string {
  return `${TOUR_HREF}?menu=${menuKey}`;
}

/**
 * How a tile fills the 12-column row: half of it, all of it with the text above the picture, or all of it with
 * the text beside a picture as wide as a half tile (`split`) or two thirds of the row (`side`).
 */
export type TileLayout = "half" | "top" | "split" | "side";

export interface WorksTile {
  /** Path under `works` that holds `title`, `body`, `alt` and, when the tile has them, `points` or `sums`. */
  copy: string;
  picture: PictureKey;
  layout?: TileLayout;
  /** Tour menu that opens the same screen. */
  menu?: string;
}

/** Features added to the product lately, in the order the home page shows them. */
export const WORKS_UPDATES: readonly WorksTile[] = [
  { copy: "updates.items.line", picture: "line", menu: "approvalNew" },
  { copy: "updates.items.leave", picture: "leave", menu: "formLeave" },
  { copy: "updates.items.roster", picture: "roster", layout: "top", menu: "schedule" },
  { copy: "updates.items.proofread", picture: "proofread" },
  { copy: "updates.items.confirm", picture: "confirm", menu: "messenger" },
  { copy: "updates.items.travel", picture: "travel", layout: "side", menu: "formTravel" },
  { copy: "updates.items.todo", picture: "todo", menu: "todo" },
  { copy: "updates.items.market", picture: "market", menu: "market" },
];

/** Added features told in words → `works.updates.more.<key>.{title,body}`. */
export const WORKS_UPDATE_NOTES = [
  "opinion",
  "documentSearch",
  "travelStats",
  "leaveSync",
  "references",
  "app",
] as const;

export interface WorksDocument {
  /** → `works.documents.items.<key>.{title,point,alt}` */
  key: string;
  picture: PictureKey;
  /** Tour menu that opens the same document. */
  menu: string;
}

/** Documents whose approval is finished, whole sheets. */
export const WORKS_DOCUMENTS: readonly WorksDocument[] = [
  { key: "expense", picture: "formExpense", menu: "formExpense" },
  { key: "purchase", picture: "formPurchase", menu: "formPurchase" },
  { key: "leave", picture: "formLeave", menu: "formLeave" },
  { key: "travel", picture: "formTravel", menu: "formTravel" },
  { key: "draft", picture: "formDraft", menu: "formDraft" },
];

export interface WorksFeature {
  slug: WorksFeatureSlug;
  icon: LucideIcon;
  /** Preview beside the feature list on the home page. */
  preview: PictureKey;
  /** Whole screen under the title of the feature page. */
  hero: PictureKey;
  /** Tour menu that opens the hero screen. */
  menu: string;
  tiles: readonly WorksTile[];
  /** → `works.features.<slug>.notes.<key>.{title,body}` */
  notes: readonly string[];
}

export const WORKS_FEATURES: readonly WorksFeature[] = [
  {
    slug: "approval",
    icon: FileSignature,
    preview: "coreApproval",
    hero: "approvalList",
    menu: "approvalMine",
    tiles: [
      { copy: "features.approval.tiles.line", picture: "approvalLine", menu: "approvalNew" },
      { copy: "features.approval.tiles.template", picture: "approvalTemplate", menu: "approvalTemplates" },
      { copy: "features.approval.tiles.progress", picture: "approvalProgress", menu: "approvalDetail" },
      { copy: "features.approval.tiles.comments", picture: "approvalComments" },
      { copy: "updates.items.proofread", picture: "proofread", layout: "split" },
      { copy: "updates.items.travel", picture: "travel", layout: "side", menu: "formTravel" },
      {
        copy: "features.approval.tiles.travelStats",
        picture: "approvalTravelStats",
        layout: "side",
        menu: "travelExpenseStats",
      },
    ],
    notes: ["bulk", "delegate", "recall", "documentSearch", "references", "retention"],
  },
  {
    slug: "messenger",
    icon: MessageSquare,
    preview: "coreMessenger",
    hero: "messengerChat",
    menu: "messenger",
    tiles: [
      { copy: "updates.items.confirm", picture: "confirm" },
      { copy: "features.messenger.tiles.files", picture: "messengerFiles" },
      { copy: "features.messenger.tiles.app", picture: "messengerApp", layout: "side" },
    ],
    notes: ["readers", "remove", "reactions", "retention", "mobile", "report"],
  },
  {
    slug: "attendance",
    icon: CalendarClock,
    preview: "coreAttendance",
    hero: "attendanceSchedule",
    menu: "schedule",
    tiles: [
      { copy: "updates.items.leave", picture: "leave", menu: "formLeave" },
      { copy: "features.attendance.tiles.closing", picture: "attendanceClosing", menu: "attendanceManage" },
      {
        copy: "features.attendance.tiles.teamLeave",
        picture: "attendanceLeave",
        layout: "side",
        menu: "teamLeave",
      },
    ],
    notes: ["checkin", "checkinSync", "leaveSync", "subDepartments", "overtime", "export"],
  },
  {
    slug: "board",
    icon: Newspaper,
    preview: "coreBoard",
    hero: "boardNotice",
    menu: "noticeBoard",
    tiles: [
      { copy: "features.board.tiles.post", picture: "boardPost", menu: "boardPost" },
      { copy: "features.board.tiles.comments", picture: "boardComments", menu: "boardPost" },
      {
        copy: "features.board.tiles.department",
        picture: "boardDepartment",
        layout: "side",
        menu: "departmentBoard",
      },
    ],
    notes: ["badge", "editor", "managers"],
  },
  {
    slug: "support",
    icon: Headset,
    preview: "coreSupport",
    hero: "supportList",
    menu: "support",
    tiles: [
      { copy: "features.support.tiles.type", picture: "supportType", menu: "supportNew" },
      { copy: "features.support.tiles.timeline", picture: "supportTimeline" },
    ],
    notes: ["owner", "alert", "move"],
  },
];

export function findWorksFeature(slug: string): WorksFeature | undefined {
  return WORKS_FEATURES.find((f) => f.slug === slug);
}

export interface WorksMenuItem {
  /** → `works.menu.items.<key>.{label,blurb}` */
  key: string;
  icon: LucideIcon;
  /** Published snapshot slug (`lib/works/snapshots.ts`); `null` = the tour lists the menu without a preview. */
  snapshot: string | null;
  /** Core feature with its own detail page. */
  feature?: WorksFeatureSlug;
  /** For managers only, although its group is open to every member. */
  adminOnly?: true;
  /** Reached from another screen: the tour opens it, but it is no menu of the product's sidebar. */
  inner?: true;
}

export interface WorksMenuGroup {
  /** → `works.menu.groups.<key>` */
  key: string;
  icon: LucideIcon | null;
  adminOnly?: true;
  items: readonly WorksMenuItem[];
}

// Order and grouping follow the product sidebar (AppLayout.tsx, 2026-12-24). The product's
// 「즐겨찾기」 group is left out: it lists whatever each member starred, not a menu of its own.
export const WORKS_MENU: readonly WorksMenuGroup[] = [
  {
    key: "home",
    icon: null,
    items: [{ key: "dashboard", icon: LayoutDashboard, snapshot: "dashboard" }],
  },
  {
    key: "approval",
    icon: FileSignature,
    items: [
      { key: "approvalInbox", icon: Inbox, snapshot: "approval-inbox", feature: "approval" },
      { key: "approvalMine", icon: FolderClosed, snapshot: "approval-my-documents" },
      { key: "approvalDrafts", icon: FilePen, snapshot: "approval-drafts" },
      { key: "approvalNew", icon: SquarePen, snapshot: "approval-new", inner: true },
      { key: "approvalDetail", icon: Stamp, snapshot: "approval-detail", inner: true },
    ],
  },
  {
    key: "documents",
    icon: FileCheck,
    items: [
      { key: "formExpense", icon: FileText, snapshot: "approval-form-expense", inner: true },
      { key: "formPurchase", icon: FileText, snapshot: "approval-form-purchase", inner: true },
      { key: "formLeave", icon: FileText, snapshot: "approval-form-leave", inner: true },
      { key: "formTravel", icon: FileText, snapshot: "approval-form-travel", inner: true },
      { key: "formDraft", icon: FileText, snapshot: "approval-form-draft", inner: true },
    ],
  },
  {
    key: "certificates",
    icon: FileCheck,
    items: [
      { key: "employmentCert", icon: BadgeCheck, snapshot: "certificate-employment" },
      { key: "incomeTax", icon: FileText, snapshot: "income-tax" },
    ],
  },
  {
    key: "attendance",
    icon: CalendarClock,
    items: [
      { key: "schedule", icon: CalendarDays, snapshot: "attendance-schedule", feature: "attendance" },
      { key: "teamLeave", icon: CalendarCheck, snapshot: "attendance-team-leave" },
      { key: "attendanceManage", icon: ClipboardList, snapshot: "attendance-manage" },
    ],
  },
  {
    key: "drawer",
    icon: Briefcase,
    items: [
      { key: "todo", icon: CheckSquare, snapshot: "todo" },
      { key: "businessCards", icon: Contact, snapshot: "business-cards" },
      { key: "dispatches", icon: Send, snapshot: "document-dispatches" },
      { key: "receipts", icon: MailOpen, snapshot: "document-receipts" },
      { key: "sharedDocs", icon: FolderOpen, snapshot: "shared-documents" },
    ],
  },
  {
    key: "boards",
    icon: Newspaper,
    items: [
      { key: "noticeBoard", icon: Megaphone, snapshot: "board-notice", feature: "board" },
      { key: "departmentBoard", icon: Archive, snapshot: "board-department" },
      { key: "boardPost", icon: FileText, snapshot: "board-post", inner: true },
      { key: "boardWrite", icon: SquarePen, snapshot: "board-write", inner: true },
    ],
  },
  {
    key: "community",
    icon: Users,
    items: [
      { key: "calendar", icon: Calendar, snapshot: "calendar" },
      { key: "reservations", icon: DoorOpen, snapshot: "reservations" },
      { key: "departmentTasks", icon: ListTodo, snapshot: "department-tasks" },
      { key: "support", icon: Headset, snapshot: "support", feature: "support" },
      { key: "supportNew", icon: SquarePen, snapshot: "support-new", inner: true },
      { key: "manuals", icon: BookOpen, snapshot: "manuals" },
      { key: "polls", icon: Vote, snapshot: "polls" },
      { key: "market", icon: Store, snapshot: "market" },
      { key: "messenger", icon: MessageSquare, snapshot: "messenger", feature: "messenger" },
      { key: "portal", icon: LayoutGrid, snapshot: null },
      { key: "mail", icon: Mail, snapshot: null },
    ],
  },
  {
    key: "statistics",
    icon: ChartLine,
    items: [
      { key: "statistics", icon: BarChart3, snapshot: "statistics" },
      { key: "travelExpenseStats", icon: Fuel, snapshot: "travel-expense-stats", adminOnly: true },
    ],
  },
  {
    key: "orgAdmin",
    icon: Settings,
    adminOnly: true,
    items: [
      { key: "companies", icon: Building2, snapshot: null },
      { key: "departments", icon: Network, snapshot: "admin-departments" },
      { key: "positions", icon: Award, snapshot: null },
      { key: "users", icon: Users, snapshot: "admin-users" },
      { key: "access", icon: ShieldCheck, snapshot: "admin-access" },
      { key: "accessSecurity", icon: MonitorSmartphone, snapshot: null },
      { key: "securitySettings", icon: Lock, snapshot: "admin-security-settings" },
    ],
  },
  {
    key: "approvalAdmin",
    icon: FileCog,
    adminOnly: true,
    items: [
      { key: "approvalDocuments", icon: FileText, snapshot: null },
      { key: "deletedDocuments", icon: Trash2, snapshot: null },
      { key: "approvalTemplates", icon: LayoutTemplate, snapshot: "admin-approval-templates" },
      { key: "numbering", icon: Hash, snapshot: null },
      { key: "backups", icon: DatabaseBackup, snapshot: null },
      { key: "retention", icon: FileClock, snapshot: null },
    ],
  },
  {
    key: "generalAdmin",
    icon: SlidersHorizontal,
    adminOnly: true,
    items: [
      { key: "boardAdmin", icon: Settings, snapshot: "admin-boards" },
      { key: "releaseNotes", icon: RefreshCw, snapshot: null },
      { key: "meetingRooms", icon: DoorOpen, snapshot: null },
      { key: "travelExpenses", icon: Car, snapshot: "admin-travel-expenses" },
      { key: "reports", icon: Flag, snapshot: null },
    ],
  },
];
