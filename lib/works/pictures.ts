import "server-only";

import dashboard from "@/public/images/works/home/dashboard.jpg";
import dashboardPhone from "@/public/images/works/home/dashboard-m.jpg";
import line from "@/public/images/works/new/line.jpg";
import linePhone from "@/public/images/works/new/line-m.jpg";
import leave from "@/public/images/works/new/leave.jpg";
import leavePhone from "@/public/images/works/new/leave-m.jpg";
import roster from "@/public/images/works/new/roster.jpg";
import rosterPhone from "@/public/images/works/new/roster-m.jpg";
import proofread from "@/public/images/works/new/proofread.jpg";
import proofreadPhone from "@/public/images/works/new/proofread-m.jpg";
import confirm from "@/public/images/works/new/confirm.jpg";
import confirmPhone from "@/public/images/works/new/confirm-m.jpg";
import travel from "@/public/images/works/new/travel.jpg";
import travelPhone from "@/public/images/works/new/travel-m.jpg";
import todo from "@/public/images/works/new/todo.jpg";
import todoPhone from "@/public/images/works/new/todo-m.jpg";
import market from "@/public/images/works/new/market.jpg";
import marketPhone from "@/public/images/works/new/market-m.jpg";
import formExpense from "@/public/images/works/forms/expense.jpg";
import formExpensePhone from "@/public/images/works/forms/expense-m.jpg";
import formPurchase from "@/public/images/works/forms/purchase.jpg";
import formPurchasePhone from "@/public/images/works/forms/purchase-m.jpg";
import formLeave from "@/public/images/works/forms/leave.jpg";
import formLeavePhone from "@/public/images/works/forms/leave-m.jpg";
import formTravel from "@/public/images/works/forms/travel.jpg";
import formTravelPhone from "@/public/images/works/forms/travel-m.jpg";
import formDraft from "@/public/images/works/forms/draft.jpg";
import formDraftPhone from "@/public/images/works/forms/draft-m.jpg";
import coreApproval from "@/public/images/works/core/approval.jpg";
import coreMessenger from "@/public/images/works/core/messenger.jpg";
import coreAttendance from "@/public/images/works/core/attendance.jpg";
import coreBoard from "@/public/images/works/core/board.jpg";
import coreSupport from "@/public/images/works/core/support.jpg";
import approvalList from "@/public/images/works/approval/list.jpg";
import approvalListPhone from "@/public/images/works/approval/list-m.jpg";
import approvalTemplate from "@/public/images/works/approval/template.jpg";
import approvalTemplatePhone from "@/public/images/works/approval/template-m.jpg";
import approvalLine from "@/public/images/works/approval/line.jpg";
import approvalLinePhone from "@/public/images/works/approval/line-m.jpg";
import approvalProgress from "@/public/images/works/approval/progress.jpg";
import approvalProgressPhone from "@/public/images/works/approval/progress-m.jpg";
import approvalComments from "@/public/images/works/approval/comments.jpg";
import approvalCommentsPhone from "@/public/images/works/approval/comments-m.jpg";
import approvalTravelStats from "@/public/images/works/approval/travel-stats.jpg";
import approvalTravelStatsPhone from "@/public/images/works/approval/travel-stats-m.jpg";
import messengerChat from "@/public/images/works/messenger/chat.jpg";
import messengerChatPhone from "@/public/images/works/messenger/chat-m.jpg";
import messengerFiles from "@/public/images/works/messenger/files.jpg";
import messengerFilesPhone from "@/public/images/works/messenger/files-m.jpg";
import messengerApp from "@/public/images/works/messenger/app.jpg";
import messengerAppPhone from "@/public/images/works/messenger/app-m.jpg";
import attendanceSchedule from "@/public/images/works/attendance/schedule.jpg";
import attendanceSchedulePhone from "@/public/images/works/attendance/schedule-m.jpg";
import attendanceLeave from "@/public/images/works/attendance/leave.jpg";
import attendanceLeavePhone from "@/public/images/works/attendance/leave-m.jpg";
import attendanceClosing from "@/public/images/works/attendance/closing.jpg";
import attendanceClosingPhone from "@/public/images/works/attendance/closing-m.jpg";
import boardNotice from "@/public/images/works/board/notice.jpg";
import boardNoticePhone from "@/public/images/works/board/notice-m.jpg";
import boardPost from "@/public/images/works/board/post.jpg";
import boardPostPhone from "@/public/images/works/board/post-m.jpg";
import boardComments from "@/public/images/works/board/comments.jpg";
import boardCommentsPhone from "@/public/images/works/board/comments-m.jpg";
import boardDepartment from "@/public/images/works/board/department.jpg";
import boardDepartmentPhone from "@/public/images/works/board/department-m.jpg";
import supportList from "@/public/images/works/support/list.jpg";
import supportListPhone from "@/public/images/works/support/list-m.jpg";
import supportType from "@/public/images/works/support/type.jpg";
import supportTypePhone from "@/public/images/works/support/type-m.jpg";
import supportTimeline from "@/public/images/works/support/timeline.jpg";
import supportTimelinePhone from "@/public/images/works/support/timeline-m.jpg";

import type { StaticImageData } from "next/image";

/**
 * One place in the product, as a PC shows it and as a phone shows it. A screen the product only has on a PC still
 * gets a `phone` form: the columns the text talks about, cut out at a readable size. Only pictures that no phone
 * ever loads go without.
 */
export interface Picture {
  pc: StaticImageData;
  phone?: StaticImageData;
}

// Every file comes from the snapshot pipeline and is cut for the slot it fills, so the product shows at about its
// real size (design-system.md 「제품 화면 표시」). Static imports read the real dimensions and give each file a hashed
// address: a missing file stops the build, and a replaced one is never served from an old cache.
const PICTURES = {
  // Home
  dashboard: { pc: dashboard, phone: dashboardPhone },
  dashboardPhone: { pc: dashboardPhone },
  // Added features
  line: { pc: line, phone: linePhone },
  leave: { pc: leave, phone: leavePhone },
  roster: { pc: roster, phone: rosterPhone },
  proofread: { pc: proofread, phone: proofreadPhone },
  confirm: { pc: confirm, phone: confirmPhone },
  travel: { pc: travel, phone: travelPhone },
  todo: { pc: todo, phone: todoPhone },
  market: { pc: market, phone: marketPhone },
  // Documents after approval, whole sheets
  formExpense: { pc: formExpense, phone: formExpensePhone },
  formPurchase: { pc: formPurchase, phone: formPurchasePhone },
  formLeave: { pc: formLeave, phone: formLeavePhone },
  formTravel: { pc: formTravel, phone: formTravelPhone },
  formDraft: { pc: formDraft, phone: formDraftPhone },
  // Five core features, previews of the list on the home page (desktop only)
  coreApproval: { pc: coreApproval },
  coreMessenger: { pc: coreMessenger },
  coreAttendance: { pc: coreAttendance },
  coreBoard: { pc: coreBoard },
  coreSupport: { pc: coreSupport },
  // Feature pages
  approvalList: { pc: approvalList, phone: approvalListPhone },
  approvalTemplate: { pc: approvalTemplate, phone: approvalTemplatePhone },
  approvalLine: { pc: approvalLine, phone: approvalLinePhone },
  approvalProgress: { pc: approvalProgress, phone: approvalProgressPhone },
  approvalComments: { pc: approvalComments, phone: approvalCommentsPhone },
  approvalTravelStats: { pc: approvalTravelStats, phone: approvalTravelStatsPhone },
  messengerChat: { pc: messengerChat, phone: messengerChatPhone },
  messengerFiles: { pc: messengerFiles, phone: messengerFilesPhone },
  messengerApp: { pc: messengerApp, phone: messengerAppPhone },
  attendanceSchedule: { pc: attendanceSchedule, phone: attendanceSchedulePhone },
  attendanceLeave: { pc: attendanceLeave, phone: attendanceLeavePhone },
  attendanceClosing: { pc: attendanceClosing, phone: attendanceClosingPhone },
  boardNotice: { pc: boardNotice, phone: boardNoticePhone },
  boardPost: { pc: boardPost, phone: boardPostPhone },
  boardComments: { pc: boardComments, phone: boardCommentsPhone },
  boardDepartment: { pc: boardDepartment, phone: boardDepartmentPhone },
  supportList: { pc: supportList, phone: supportListPhone },
  supportType: { pc: supportType, phone: supportTypePhone },
  supportTimeline: { pc: supportTimeline, phone: supportTimelinePhone },
} satisfies Record<string, Picture>;

export type PictureKey = keyof typeof PICTURES;

export function pictureOf(key: PictureKey): Picture {
  return PICTURES[key];
}
