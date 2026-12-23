"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Target,
  Award,
  Calendar,
  Clock,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  FileText,
  Plus,
  Edit,
  Trash2,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  UserCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Filter,
  Search,
  Sparkles,
  Layers,
  ArrowUpRight,
  BarChart3,
  Building,
  UserPlus,
  Copy,
  Check,
  CheckSquare,
  Square,
  DollarSign,
  MessageSquare,
  Send,
  Zap,
  RotateCcw,
  SlidersHorizontal,
  Activity,
  Bell,
  BellRing,
  Monitor,
  FileSpreadsheet,
} from "lucide-react";
import { InternLeadsSheet } from "@/components/intern-leads-sheet";
import {
  Employee,
  EmployeeRole,
  EmployeeStatus,
  EmployeeKPI,
  SupervisorReview,
  AttendanceRecord,
  AttendanceSession,
  ActivityPresenceStatus,
  ActivityIdleEvent,
  EmployeeActivityTelemetry,
  ACTIVITY_IDLE_THRESHOLD_SECONDS,
  formatDurationCompact,
  computeEffectiveActivityStatus,
  pushEmployeeActivityHeartbeat,
  getColomboTimeParts,
  CLOCK_IN_WINDOW_LABEL,
  isWithinClockInWindow,
  formatColomboDateIso,
  formatColomboTime,
  computeAttendanceWorkedSeconds,
  formatExactShiftDuration,
  EMSUserSession,
  LeadPipelineItem,
  DailyChecklistItem,
  EodReportItem,
  getStoredEmployees,
  saveStoredEmployees,
  getStoredEMSSession,
  saveStoredEMSSession,
  authenticateEmployee,
  calculateOverallKPIScore,
  fetchEmployeesFromSupabase,
  getLocalMutationSeq,
  hasPendingEmployeeSync,
  isEmployeeSyncInFlight,
  INITIAL_EMPLOYEES,
  parseDealValueToLKR,
  formatLKR,
  syncDealKpisFromLeads,
  filterOutLegacySeededReviews,
} from "@/lib/employee-data";
import { getSupabaseClient } from "@/lib/supabase-client";

export function EmployeePortal() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [session, setSession] = useState<EMSUserSession | null>(null);
  const [mounted, setMounted] = useState(false);
  const lastLocalActionRef = React.useRef<number>(0);
  const sessionRef = React.useRef<EMSUserSession | null>(null);
  sessionRef.current = session;

  // ── Remote / WFH Browser Activity & Inactivity Tracking State
  const [liveActivityTelemetry, setLiveActivityTelemetry] = useState<EmployeeActivityTelemetry | null>(null);
  const liveActivityRef = React.useRef<EmployeeActivityTelemetry | null>(null);
  const lastInteractionMsRef = React.useRef<number>(Date.now());
  const lastTickMsRef = React.useRef<number>(Date.now());
  const lastHeartbeatSentMsRef = React.useRef<number>(0);
  const [showIdleAlertModal, setShowIdleAlertModal] = useState(false);
  const showIdleAlertModalRef = React.useRef(false);
  showIdleAlertModalRef.current = showIdleAlertModal;
  const [idleAwayReason, setIdleAwayReason] = useState<string>("Working in Portal");
  const [notifPermission, setNotifPermission] = useState<string>("default");
  const prevSupervisedStatusRef = React.useRef<Record<string, ActivityPresenceStatus>>({});

  // ── 24-Hour Real-Time Clock State
  const [currentClock, setCurrentClock] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentClock(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // ── Login Form State
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ── Navigation Tabs
  const [activeTab, setActiveTab] = useState<"profile" | "kpi" | "admin" | "attendance">("profile");

  // ── Selected Employee in Views (Default to Business Development Intern)
  const [selectedEmpId, setSelectedEmpId] = useState<string>("emp-bdi-001");

  // ── Modals State
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [showAddKpiModal, setShowAddKpiModal] = useState(false);
  const [showUpdateKpiModal, setShowUpdateKpiModal] = useState<{ kpi: EmployeeKPI; empId: string } | null>(null);

  // ── Add Employee Form State
  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpEmail, setNewEmpEmail] = useState("");
  const [newEmpPassword, setNewEmpPassword] = useState("@Creative2026");
  const [newEmpRole, setNewEmpRole] = useState<EmployeeRole>("employee");
  const [newEmpDesignation, setNewEmpDesignation] = useState("");
  const [newEmpDepartment, setNewEmpDepartment] = useState("Business Development & Sales");
  const [newEmpSupervisor, setNewEmpSupervisor] = useState("Thimathi Dissanayaka");
  const [newEmpContract, setNewEmpContract] = useState("Full-time Internship");
  const [newEmpTerritory, setNewEmpTerritory] = useState("Sri Lanka SMEs / Global Outbound");

  // ── Add Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewStrengths, setReviewStrengths] = useState("");
  const [reviewImprovements, setReviewImprovements] = useState("");
  const [reviewGoals, setReviewGoals] = useState("");

  // ── Add KPI Form State
  const [kpiTitle, setKpiTitle] = useState("");
  const [kpiTarget, setKpiTarget] = useState<number>(30);
  const [kpiCurrent, setKpiCurrent] = useState<number>(0);
  const [kpiUnit, setKpiUnit] = useState("Qualified Leads");
  const [kpiWeight, setKpiWeight] = useState<number>(20);
  const [kpiPeriod, setKpiPeriod] = useState("Monthly (Q4 2026)");
  const [kpiNotes, setKpiNotes] = useState("");

  // ── Update KPI Value Form
  const [kpiUpdateVal, setKpiUpdateVal] = useState<number>(0);
  const [kpiUpdateTargetVal, setKpiUpdateTargetVal] = useState<number>(0);

  // ── Search & Filter State in Admin Table
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");

  // ── Toast Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // ── BD Intern Workspace Sub-Navigation State
  const [bdiSubTab, setBdiSubTab] = useState<"overview" | "pipeline" | "sheet" | "checklist">("overview");

  // ── Quick Add Lead Modal State
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [newLeadClient, setNewLeadClient] = useState("");
  const [newLeadContact, setNewLeadContact] = useState("");
  const [newLeadChannel, setNewLeadChannel] = useState<LeadPipelineItem["channel"]>("WhatsApp");
  const [newLeadCorridor, setNewLeadCorridor] = useState<LeadPipelineItem["corridor"]>("Sri Lanka SME");
  const [newLeadDealType, setNewLeadDealType] = useState<NonNullable<LeadPipelineItem["dealType"]>>("project");
  const [newLeadValue, setNewLeadValue] = useState("LKR 850,000");
  const [newLeadNotes, setNewLeadNotes] = useState("");
  const [assigneeEmpId, setAssigneeEmpId] = useState<string>("emp-bdi-001");

  // ── Edit Lead Modal State
  const [showEditLeadModal, setShowEditLeadModal] = useState(false);
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [editLeadClient, setEditLeadClient] = useState("");
  const [editLeadContact, setEditLeadContact] = useState("");
  const [editLeadChannel, setEditLeadChannel] = useState<LeadPipelineItem["channel"]>("WhatsApp");
  const [editLeadCorridor, setEditLeadCorridor] = useState<LeadPipelineItem["corridor"]>("Sri Lanka SME");
  const [editLeadDealType, setEditLeadDealType] = useState<NonNullable<LeadPipelineItem["dealType"]>>("project");
  const [editLeadValue, setEditLeadValue] = useState("LKR 850,000");
  const [editLeadStage, setEditLeadStage] = useState<LeadPipelineItem["stage"]>("New Lead");
  const [editLeadFollowUp, setEditLeadFollowUp] = useState("");
  const [editLeadNotes, setEditLeadNotes] = useState("");

  // ── Edit Employee Profile Modal State
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editProfileEmpId, setEditProfileEmpId] = useState<string | null>(null);
  const [editProfileName, setEditProfileName] = useState("");
  const [editProfileDesignation, setEditProfileDesignation] = useState("");
  const [editProfileDepartment, setEditProfileDepartment] = useState("");
  const [editProfileSupervisor, setEditProfileSupervisor] = useState("");
  const [editProfileWorkLocation, setEditProfileWorkLocation] = useState("");
  const [editProfilePhone, setEditProfilePhone] = useState("");
  const [editProfileContract, setEditProfileContract] = useState("");
  const [editProfileTerritory, setEditProfileTerritory] = useState("");
  const [editProfileBio, setEditProfileBio] = useState("");

  // ── Daily Workflow State & EOD Report
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("10:30 AM");
  const [newTaskDate, setNewTaskDate] = useState<string>("");
  const [selectedTaskDate, setSelectedTaskDate] = useState<string>("");
  const [newTaskCategory, setNewTaskCategory] = useState<DailyChecklistItem["category"]>("Outreach");
  const [newTaskPriority, setNewTaskPriority] = useState<"urgent" | "high" | "normal">("normal");
  const [newTaskShift, setNewTaskShift] = useState<"morning" | "afternoon" | "eod">("morning");
  const [newTaskNotes, setNewTaskNotes] = useState("");
  const [workflowFilter, setWorkflowFilter] = useState<"all" | "morning" | "afternoon" | "eod" | "urgent" | "pending" | "completed">("all");
  const [showEodModal, setShowEodModal] = useState(false);
  const [eodSummaryNotes, setEodSummaryNotes] = useState("");
  const [eodBlockersNotes, setEodBlockersNotes] = useState("");

  // ── Supervisor Reset Intern Data State
  const [showResetInternModal, setShowResetInternModal] = useState(false);
  const [resetTargetEmpId, setResetTargetEmpId] = useState<string>("emp-bdi-001");
  const [resetOptionKpis, setResetOptionKpis] = useState(true);
  const [resetLeadsTarget, setResetLeadsTarget] = useState<number>(45);
  const [resetDemosTarget, setResetDemosTarget] = useState<number>(16);
  const [resetOptionPipeline, setResetOptionPipeline] = useState(true);
  const [resetOptionChecklist, setResetOptionChecklist] = useState(true);

  // ── Work Schedule & Attendance State
  const [attendanceFilter, setAttendanceFilter] = useState<"all" | "Remote" | "Office (Rajagiriya)">("all");
  const [clockInModeSelection, setClockInModeSelection] = useState<"Remote" | "Office (Rajagiriya)">("Remote");


  const handleToggleChecklist = (taskId: string) => {
    lastLocalActionRef.current = Date.now();
    let taskTitle = "";
    let willBeCompleted = false;

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.checklist) {
        const nextChecklist = emp.checklist.map((chk) => {
          if (chk.id === taskId) {
            taskTitle = chk.task;
            willBeCompleted = !chk.completed;
            return {
              ...chk,
              completed: willBeCompleted,
              completedAt: willBeCompleted
                ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : undefined,
            };
          }
          return chk;
        });
        return { ...emp, checklist: nextChecklist };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(
      willBeCompleted
        ? `Marked "${taskTitle.slice(0, 32)}..." as completed!`
        : `Marked "${taskTitle.slice(0, 32)}..." as pending.`
    );
  };

  const handleMarkAllTasks = (completed: boolean) => {
    lastLocalActionRef.current = Date.now();
    const targetDate = selectedTaskDate && selectedTaskDate !== "all" ? selectedTaskDate : formatLocalDate(new Date());
    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.checklist) {
        return {
          ...emp,
          checklist: emp.checklist.map((c) => {
            const taskDate = resolveChecklistItemDate(c, targetDate);
            if (selectedTaskDate === "all" || taskDate === targetDate) {
              return {
                ...c,
                completed,
                completedAt: completed
                  ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                  : undefined,
              };
            }
            return c;
          }),
        };
      }
      return emp;
    });
    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(
      completed
        ? `All tasks for ${selectedTaskDate === "all" ? "all days" : targetDate} marked as completed!`
        : `Checklist reset for ${selectedTaskDate === "all" ? "all days" : targetDate}.`
    );
  };

  const handleDeleteTask = (taskId: string) => {
    lastLocalActionRef.current = Date.now();
    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.checklist) {
        return {
          ...emp,
          checklist: emp.checklist.filter((c) => c.id !== taskId),
        };
      }
      return emp;
    });
    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast("Task removed from daily schedule.");
  };

  const handleSubmitEodReport = (e: React.FormEvent) => {
    e.preventDefault();
    lastLocalActionRef.current = Date.now();
    const tasksTotal = (currentViewEmp.checklist || []).length;
    const tasksDone = (currentViewEmp.checklist || []).filter((c) => c.completed).length;
    const deliverables = `${tasksDone}/${tasksTotal}`;
    const reportDate = activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
    const submittedTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    const newReport: EodReportItem = {
      id: `eod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: reportDate,
      submittedAt: submittedTime,
      deliverablesCount: deliverables,
      accomplishments: eodSummaryNotes.trim() || `Completed ${tasksDone} of ${tasksTotal} scheduled deliverables for shift ${reportDate}.`,
      blockers: eodBlockersNotes.trim() || undefined,
      status: "pending_review",
    };

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id) {
        const existing = emp.eodReports || [];
        // Replace existing submission for the same date or prepend new one
        const filtered = existing.filter((r) => r.date !== reportDate);
        return {
          ...emp,
          eodReports: [newReport, ...filtered],
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);

    // Dispatches to Supabase EOD reports API
    if (typeof fetch === "function") {
      fetch("/api/employee/eod", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: newReport.id,
          employeeId: currentViewEmp.id,
          employeeName: currentViewEmp.name,
          supervisorName: currentViewEmp.supervisorName,
          deliverablesCount: deliverables,
          accomplishments: newReport.accomplishments,
          blockers: newReport.blockers,
          date: reportDate,
        }),
      }).catch((err) => console.warn("[ems] EOD Supabase sync notice:", err));
    }

    const targetSupervisor = (currentViewEmp.supervisorName || "Thimathi Dissanayaka")
      .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
      .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
      .trim() || "Thimathi Dissanayaka";
    showToast(
      `EOD Shift Report successfully logged for ${targetSupervisor} (${deliverables} deliverables pending sign-off).`
    );
    setShowEodModal(false);
    setEodSummaryNotes("");
    setEodBlockersNotes("");
  };

  const handleAdvanceLeadStage = (leadId: string) => {
    lastLocalActionRef.current = Date.now();
    const stageFlow: Array<LeadPipelineItem["stage"]> = [
      "New Lead",
      "Contacted",
      "Follow-up Needed",
      "Demo Booked",
      "Proposal Sent",
      "Closed Won",
    ];

    let advancedLeadName = "";
    let nextStageName: LeadPipelineItem["stage"] = "Contacted";
    let isPendingApproval = false;
    let isApprovedWon = false;
    let shouldIncrementDemoKpi = false;
    let shouldIncrementWonLeadKpi = false;
    let commissionLKR = 0;

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.leads) {
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            advancedLeadName = lead.clientName;
            const currentIdx = stageFlow.indexOf(lead.stage);
            const nextIdx = currentIdx === -1 ? 0 : Math.min(stageFlow.length - 1, currentIdx + 1);
            nextStageName = stageFlow[nextIdx];
            const dealVal = parseDealValueToLKR(lead.dealValue);
            commissionLKR = Math.round(dealVal * 0.10);

            if (nextStageName === "Closed Won") {
              if (!isSupervisor) {
                isPendingApproval = true;
                return {
                  ...lead,
                  stage: "Closed Won",
                  approvalStatus: "pending",
                  approvalRequestedBy: session?.employee.name || emp.name,
                  approvalRequestedAt: new Date().toISOString(),
                  commissionLKR,
                };
              } else {
                isApprovedWon = true;
                if (lead.stage !== "Closed Won") {
                  shouldIncrementWonLeadKpi = true;
                }
                return {
                  ...lead,
                  stage: "Closed Won",
                  approvalStatus: "approved",
                  approvedBy: session?.employee.name || "Supervisor Thimathi Dissanayaka",
                  approvedAt: new Date().toISOString(),
                  commissionLKR,
                };
              }
            }
            if (nextStageName === "Demo Booked" && lead.stage !== "Demo Booked" && !lead.demoCounted) {
              shouldIncrementDemoKpi = true;
              return { ...lead, stage: nextStageName, demoCounted: true, approvalStatus: undefined };
            }
            return { ...lead, stage: nextStageName, approvalStatus: undefined };
          }
          return lead;
        });

        let nextKpis = emp.kpis;
        if (shouldIncrementDemoKpi) {
          nextKpis = emp.kpis.map((k) =>
            k.id === "kpi-bdi-2" ? { ...k, current: k.current + 1 } : k
          );
        } else if (shouldIncrementWonLeadKpi) {
          nextKpis = emp.kpis.map((k) =>
            k.id === "kpi-bdi-1" ? { ...k, current: k.current + 1 } : k
          );
        }

        return { ...emp, leads: nextLeads, kpis: syncDealKpisFromLeads(nextKpis, nextLeads) };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);

    if (isPendingApproval) {
      showToast(
        `Lead "${advancedLeadName}" submitted to Supervisor (${currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) for Closed Won sign-off! 10% commission (${formatLKR(commissionLKR)}) will be assigned upon approval.`
      );
    } else if (isApprovedWon) {
      showToast(
        `Lead "${advancedLeadName}" marked as Complete Won! 10% commission (+${formatLKR(commissionLKR)}) officially assigned.`
      );
    } else {
      showToast(`Lead "${advancedLeadName}" advanced to ${nextStageName.toUpperCase()}! KPI updated.`);
    }
  };

  const handleSetLeadStage = (leadId: string, targetStage: LeadPipelineItem["stage"]) => {
    const existingLead = (currentViewEmp?.leads || []).find((l) => l.id === leadId);
    if (!existingLead || existingLead.stage === targetStage) {
      return;
    }

    lastLocalActionRef.current = Date.now();
    let clientName = "";
    let isPendingApproval = false;
    let isApprovedWon = false;
    let shouldIncrementDemoKpi = false;
    let shouldIncrementWonLeadKpi = false;
    let commissionLKR = 0;

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.leads) {
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            clientName = lead.clientName;
            const dealVal = parseDealValueToLKR(lead.dealValue);
            commissionLKR = Math.round(dealVal * 0.10);

            if (targetStage === "Closed Won") {
              if (!isSupervisor) {
                isPendingApproval = true;
                return {
                  ...lead,
                  stage: "Closed Won",
                  approvalStatus: "pending",
                  approvalRequestedBy: session?.employee.name || emp.name,
                  approvalRequestedAt: new Date().toISOString(),
                  commissionLKR,
                };
              } else {
                isApprovedWon = true;
                shouldIncrementWonLeadKpi = true;
                return {
                  ...lead,
                  stage: "Closed Won",
                  approvalStatus: "approved",
                  approvedBy: session?.employee.name || "Supervisor Thimathi Dissanayaka",
                  approvedAt: new Date().toISOString(),
                  commissionLKR,
                };
              }
            } else if (targetStage === "Demo Booked") {
              if (!lead.demoCounted) {
                shouldIncrementDemoKpi = true;
                return { ...lead, stage: targetStage, demoCounted: true, approvalStatus: undefined };
              }
              return { ...lead, stage: targetStage, approvalStatus: undefined };
            } else {
              return { ...lead, stage: targetStage, approvalStatus: undefined };
            }
          }
          return lead;
        });

        let nextKpis = emp.kpis;
        if (shouldIncrementDemoKpi) {
          nextKpis = emp.kpis.map((k) =>
            k.id === "kpi-bdi-2" ? { ...k, current: k.current + 1 } : k
          );
        } else if (shouldIncrementWonLeadKpi) {
          nextKpis = emp.kpis.map((k) =>
            k.id === "kpi-bdi-1" ? { ...k, current: k.current + 1 } : k
          );
        }

        return { ...emp, leads: nextLeads, kpis: syncDealKpisFromLeads(nextKpis, nextLeads) };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);

    if (isPendingApproval) {
      showToast(
        `Lead "${clientName}" submitted to Supervisor (${currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) for sign-off! 10% commission (${formatLKR(commissionLKR)}) will be assigned once approved.`
      );
    } else if (isApprovedWon) {
      showToast(
        `Lead "${clientName}" officially APPROVED as COMPLETE WON! 10% commission (+${formatLKR(commissionLKR)}) assigned to ${currentViewEmp.name}.`
      );
    } else {
      showToast(`Lead "${clientName}" moved to ${targetStage.toUpperCase()}!`);
    }
  };

  const handleSupervisorApproveLead = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let approvedClient = "";
    let commissionAmt = 0;
    let internName = "";
    const affectedEmpIds: string[] = [];

    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        internName = emp.name;
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            approvedClient = lead.clientName;
            const val = parseDealValueToLKR(lead.dealValue);
            commissionAmt = Math.round(val * 0.10);
            return {
              ...lead,
              stage: "Closed Won",
              approvalStatus: "approved",
              approvedBy: session?.employee.name || "Supervisor Thimathi Dissanayaka",
              approvedAt: new Date().toISOString(),
              commissionLKR: commissionAmt,
              pendingRequestType: undefined,
            };
          }
          return lead;
        });

        const nextKpis = emp.kpis.map((k) =>
          k.id === "kpi-bdi-1" ? { ...k, current: (k.current ?? 0) + 1 } : k
        );

        return { ...emp, leads: nextLeads, kpis: nextKpis };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(
      `Deal for "${approvedClient}" APPROVED! Marked Complete Won and 10% commission (+${formatLKR(commissionAmt)}) officially assigned to ${internName}. 🎉`
    );
  };

  const handleSupervisorRejectLead = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let rejectedClient = "";
    const affectedEmpIds: string[] = [];
    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            rejectedClient = lead.clientName;
            return {
              ...lead,
              stage: "Proposal Sent",
              approvalStatus: "rejected",
              pendingRequestType: undefined,
              notes: `${lead.notes} [Supervisor requested revision before Closed Won sign-off]`,
            };
          }
          return lead;
        });
        return { ...emp, leads: nextLeads };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(`Deal for "${rejectedClient}" returned to Proposal Sent for revision.`);
  };

  const handleSupervisorApproveEdit = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let client = "";
    const affectedEmpIds: string[] = [];
    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId && lead.pendingEditData) {
            client = lead.pendingEditData.clientName || lead.clientName;
            const edits = lead.pendingEditData;
            const dealVal = parseDealValueToLKR(edits.dealValue || lead.dealValue);
            const commissionLKR = Math.round(dealVal * 0.10);
            return {
              ...lead,
              ...edits,
              approvalStatus: edits.stage === "Closed Won" ? ("approved" as const) : undefined,
              approvedBy: session?.employee.name || "Supervisor Thimathi Dissanayaka",
              approvedAt: new Date().toISOString(),
              commissionLKR: edits.stage === "Closed Won" ? commissionLKR : lead.commissionLKR,
              pendingRequestType: undefined,
              pendingEditData: undefined,
            };
          }
          return lead;
        });
        return { ...emp, leads: nextLeads };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(`Proposed edits for "${client}" APPROVED and applied successfully. ✔`);
  };

  const handleSupervisorRejectEdit = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let client = "";
    const affectedEmpIds: string[] = [];
    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            client = lead.clientName;
            return {
              ...lead,
              pendingRequestType: undefined,
              pendingEditData: undefined,
              approvalStatus: undefined,
            };
          }
          return lead;
        });
        return { ...emp, leads: nextLeads };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(`Edit request for "${client}" was rejected. Original lead retained.`);
  };

  const handleSupervisorApproveDelete = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let clientName = "Lead";
    const affectedEmpIds: string[] = [];

    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        const targetLead = emp.leads.find((l) => l.id === leadId);
        if (targetLead) clientName = targetLead.clientName;
        return {
          ...emp,
          leads: emp.leads.filter((l) => l.id !== leadId),
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(`Deletion for "${clientName}" APPROVED. Lead removed from pipeline.`);
  };

  const handleSupervisorRejectDelete = (leadId: string, empId?: string) => {
    lastLocalActionRef.current = Date.now();
    let client = "";
    const affectedEmpIds: string[] = [];
    const updated: Employee[] = employees.map((emp) => {
      const isTarget = empId ? emp.id === empId : (emp.leads && emp.leads.some((l) => l.id === leadId));
      if (isTarget && emp.leads) {
        affectedEmpIds.push(emp.id);
        const nextLeads: LeadPipelineItem[] = emp.leads.map((lead) => {
          if (lead.id === leadId) {
            client = lead.clientName;
            return {
              ...lead,
              pendingRequestType: undefined,
              approvalStatus: undefined,
            };
          }
          return lead;
        });
        return { ...emp, leads: nextLeads };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, affectedEmpIds.length > 0 ? affectedEmpIds : undefined);
    showToast(`Deletion request for "${client}" rejected. Lead remains active in pipeline.`);
  };

  const handleSupervisorSignOffEodReport = (employeeId: string, reportId: string, notes?: string) => {
    lastLocalActionRef.current = Date.now();
    const supervisorSignerName = session?.employee.name || "Thimathi Dissanayaka";
    const signOffTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    let signedEmployeeName = "";
    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === employeeId && emp.eodReports) {
        signedEmployeeName = emp.name;
        const nextReports = emp.eodReports.map((r) => {
          if (r.id === reportId) {
            return {
              ...r,
              status: "signed_off" as const,
              signedOffBy: supervisorSignerName,
              signedOffAt: `${todayIsoDate} ${signOffTime}`,
              supervisorNotes: notes || "Shift deliverables verified and authorized by supervisor.",
            };
          }
          return r;
        });
        return { ...emp, eodReports: nextReports };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [employeeId]);

    // Sync sign-off to API
    if (typeof fetch === "function") {
      fetch("/api/employee/eod", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportId,
          status: "signed_off",
          signedOffBy: supervisorSignerName,
          signedOffAt: `${todayIsoDate} ${signOffTime}`,
          supervisorNotes: notes || "Shift deliverables verified and authorized by supervisor.",
        }),
      }).catch((err) => console.warn("[ems] EOD PATCH sync notice:", err));
    }

    showToast(`✓ EOD Shift Report for ${signedEmployeeName || "Intern"} officially signed off & verified.`);
  };

  const handleAddNewLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadClient.trim()) return;

    lastLocalActionRef.current = Date.now();
    const targetEmpId = isSupervisor && assigneeEmpId ? assigneeEmpId : currentViewEmp.id;
    const targetEmp = employees.find((emp) => emp.id === targetEmpId) || currentViewEmp;

    const newLead: LeadPipelineItem = {
      id: `lead-${Date.now()}`,
      clientName: newLeadClient.trim(),
      contactPerson: newLeadContact.trim() || "Decision Maker",
      channel: newLeadChannel,
      corridor: newLeadCorridor,
      dealType: newLeadDealType,
      dealValue: newLeadValue.trim() || "LKR 750,000",
      stage: "New Lead",
      nextFollowUp: "Today · Pending Outreach",
      notes: newLeadNotes.trim() || "Outbound prospect identified.",
      assignedBy: isSupervisor
        ? `${session?.employee.name} (${session?.role === "employee" ? "INTERN" : session?.role.toUpperCase()})`
        : undefined,
      assignedTo: targetEmpId,
    };

    const updated = employees.map((emp) => {
      if (emp.id === targetEmpId) {
        const existingLeads = emp.leads || [];
        const nextKpis = emp.kpis.map((k) =>
          k.id === "kpi-bdi-1" ? { ...k, current: k.current + 1 } : k
        );
        return {
          ...emp,
          leads: [newLead, ...existingLeads],
          kpis: nextKpis,
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [targetEmpId]);
    setShowAddLeadModal(false);
    setNewLeadClient("");
    setNewLeadContact("");
    setNewLeadDealType("project");
    setNewLeadValue("LKR 850,000");
    setNewLeadNotes("");
    showToast(
      isSupervisor
        ? `Lead "${newLead.clientName}" assigned to ${targetEmp.name}! Dispatched to their pipeline.`
        : `Added "${newLead.clientName}" to pipeline! +1 Lead logged to KPI.`
    );
  };

  const handleOpenEditLead = (lead: LeadPipelineItem) => {
    setEditingLeadId(lead.id);
    setEditLeadClient(lead.clientName);
    setEditLeadContact(lead.contactPerson || "");
    setEditLeadChannel(lead.channel || "WhatsApp");
    setEditLeadCorridor(lead.corridor || "Sri Lanka SME");
    setEditLeadDealType(lead.dealType || "project");
    setEditLeadValue(lead.dealValue || "LKR 850,000");
    setEditLeadStage(lead.stage || "New Lead");
    setEditLeadFollowUp(lead.nextFollowUp || "Today · Pending Outreach");
    setEditLeadNotes(lead.notes || "");
    setShowEditLeadModal(true);
  };

  const handleSaveEditLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeadId || !editLeadClient.trim()) return;

    lastLocalActionRef.current = Date.now();
    const updatedClientName = editLeadClient.trim();
    let oldStage: LeadPipelineItem["stage"] | undefined;

    let isEditRequested = false;
    let isApprovedWon = false;
    let commissionLKR = 0;

    const proposedEditData: Partial<LeadPipelineItem> = {
      clientName: editLeadClient.trim(),
      contactPerson: editLeadContact.trim() || "Decision Maker",
      channel: editLeadChannel,
      corridor: editLeadCorridor,
      dealType: editLeadDealType,
      dealValue: editLeadValue.trim() || "LKR 850,000",
      stage: editLeadStage,
      nextFollowUp: editLeadFollowUp.trim() || "Today · Pending Outreach",
      notes: editLeadNotes.trim() || "Outbound prospect identified.",
    };

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.leads) {
        const nextLeads = emp.leads.map((l) => {
          if (l.id === editingLeadId) {
            oldStage = l.stage;
            const dealVal = parseDealValueToLKR(editLeadValue);
            commissionLKR = Math.round(dealVal * 0.10);

            if (!isSupervisor) {
              // Intern requested edit: dispatches to supervisor for approval
              isEditRequested = true;
              return {
                ...l,
                pendingRequestType: "edit" as const,
                pendingEditData: proposedEditData,
                approvalStatus: "pending" as const,
                approvalRequestedBy: session?.employee.name || emp.name,
                approvalRequestedAt: new Date().toISOString(),
              };
            }

            // Supervisor editing directly:
            if (editLeadStage === "Closed Won") {
              isApprovedWon = true;
            }
            const countedDemoNow = oldStage !== "Demo Booked" && editLeadStage === "Demo Booked" && !l.demoCounted;

            return {
              ...l,
              ...proposedEditData,
              demoCounted: l.demoCounted || editLeadStage === "Demo Booked" || countedDemoNow,
              approvalStatus: editLeadStage === "Closed Won" ? ("approved" as const) : undefined,
              approvedBy: session?.employee.name || "Supervisor Thimathi Dissanayaka",
              approvedAt: new Date().toISOString(),
              commissionLKR: editLeadStage === "Closed Won" ? commissionLKR : l.commissionLKR,
              pendingRequestType: undefined,
              pendingEditData: undefined,
            };
          }
          return l;
        });

        let nextKpis = emp.kpis;
        if (oldStage !== "Closed Won" && isApprovedWon) {
          nextKpis = emp.kpis.map((k) =>
            k.id === "kpi-bdi-1" ? { ...k, current: k.current + 1 } : k
          );
        }
        const editedLeadAfter = nextLeads.find((nl) => nl.id === editingLeadId);
        if (!isEditRequested && oldStage !== "Demo Booked" && editLeadStage === "Demo Booked" && editedLeadAfter && !emp.leads.find((ol) => ol.id === editingLeadId)?.demoCounted) {
          nextKpis = nextKpis.map((k) =>
            k.id === "kpi-bdi-2" ? { ...k, current: k.current + 1 } : k
          );
        }

        return { ...emp, leads: nextLeads, kpis: syncDealKpisFromLeads(nextKpis, nextLeads) };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    setShowEditLeadModal(false);
    setEditingLeadId(null);

    if (isEditRequested) {
      showToast(
        `Proposed edits for "${updatedClientName}" submitted to Supervisor (${currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) for approval!`
      );
    } else if (isApprovedWon) {
      showToast(
        `Lead "${updatedClientName}" saved as COMPLETE WON! 🎉 +10% (${formatLKR(commissionLKR)}) added to Estimated Incentive.`
      );
    } else {
      showToast(`Lead "${updatedClientName}" updated successfully.`);
    }
  };

  const handleDeleteLead = (leadId: string) => {
    lastLocalActionRef.current = Date.now();
    const leadToDelete = currentViewEmp.leads?.find((l) => l.id === leadId);
    const clientName = leadToDelete?.clientName || "Lead";

    if (!isSupervisor) {
      // Intern requested deletion: dispatches to supervisor for approval
      const updated: Employee[] = employees.map((emp) => {
        if (emp.id === currentViewEmp.id && emp.leads) {
          const nextLeads = emp.leads.map((l) => {
            if (l.id === leadId) {
              return {
                ...l,
                pendingRequestType: "delete" as const,
                approvalStatus: "pending" as const,
                approvalRequestedBy: session?.employee.name || emp.name,
                approvalRequestedAt: new Date().toISOString(),
              };
            }
            return l;
          });
          return { ...emp, leads: nextLeads };
        }
        return emp;
      });

      setEmployees(updated);
      saveStoredEmployees(updated, [currentViewEmp.id]);
      showToast(
        `Deletion request for "${clientName}" submitted to Supervisor (${currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) for approval.`
      );
      return;
    }

    // Supervisor or Admin: Delete immediately
    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.leads) {
        return {
          ...emp,
          leads: emp.leads.filter((l) => l.id !== leadId),
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(`Lead "${clientName}" deleted from sales pipeline.`);
  };

  // ── Excel-style Leads Sheet Handlers (isolated from pipeline; ONLY "Demo Booked" syncs to Live Deal Pipeline)
  const handleSheetAddLeadRow = (initialData?: Partial<LeadPipelineItem>): string => {
    lastLocalActionRef.current = Date.now();
    const newId = `sheet-lead-${Date.now()}`;
    const newLead: LeadPipelineItem = {
      id: newId,
      clientName: initialData?.clientName ?? "New Lead",
      contactPerson: initialData?.contactPerson ?? "",
      contactInfo: initialData?.contactInfo ?? "",
      channel: initialData?.channel ?? "WhatsApp",
      corridor: initialData?.corridor ?? "Sri Lanka SME",
      dealType: initialData?.dealType ?? "project",
      dealValue: initialData?.dealValue ?? "LKR 0",
      stage: initialData?.stage ?? "New Lead",
      nextFollowUp: initialData?.nextFollowUp ?? "Today",
      followUpDate: initialData?.followUpDate ?? "",
      sheetDate: initialData?.sheetDate ?? formatColomboDateIso(new Date()),
      notes: initialData?.notes ?? "",
      assignedTo: currentViewEmp.id,
    };

    const updated = employees.map((emp) => {
      if (emp.id === currentViewEmp.id) {
        const nextSheetLeads = [...(emp.sheetLeads || []), newLead];
        return {
          ...emp,
          sheetLeads: nextSheetLeads,
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast("New lead row added to sheet.");
    return newId;
  };

  const handleSheetUpdateLeadCell = (
    leadId: string,
    field: keyof LeadPipelineItem,
    value: string
  ) => {
    lastLocalActionRef.current = Date.now();
    let syncedClientName: string | null = null;

    const updated = employees.map((emp) => {
      if (emp.id !== currentViewEmp.id) return emp;

      const currentSheetLeads = emp.sheetLeads || [];
      let nextLeads = emp.leads || [];
      let nextKpis = emp.kpis;

      const nextSheetLeads = currentSheetLeads.map((lead) => {
        if (lead.id !== leadId) return lead;
        const updatedLead: LeadPipelineItem =
          field === "followUpDate"
            ? {
                ...lead,
                followUpDate: value,
                nextFollowUp: value ? `Follow-up · ${value}` : "Today",
              }
            : { ...lead, [field]: value };

        const existingPipelineId = updatedLead.syncedPipelineLeadId;
        const alreadyInPipeline = existingPipelineId
          ? nextLeads.some((p) => p.id === existingPipelineId)
          : false;

        // 1. If already synced to Live Deal Pipeline, keep its details updated in real time
        if (alreadyInPipeline && existingPipelineId) {
          nextLeads = nextLeads.map((p) =>
            p.id === existingPipelineId
              ? {
                  ...p,
                  clientName: updatedLead.clientName || p.clientName,
                  contactPerson: updatedLead.contactPerson || "Decision Maker",
                  contactInfo: updatedLead.contactInfo,
                  channel: updatedLead.channel,
                  corridor: updatedLead.corridor,
                  dealType: updatedLead.dealType,
                  dealValue: updatedLead.dealValue || "LKR 0",
                  nextFollowUp: updatedLead.nextFollowUp || p.nextFollowUp,
                  notes: updatedLead.notes ?? p.notes,
                }
              : p
          );
          nextKpis = syncDealKpisFromLeads(emp.kpis, nextLeads);
        } else if (field === "stage" && value === "Demo Booked") {
          // 2. First time moving to "Demo Booked": create & sync into Live Deal Pipeline + increment KPIs
          syncedClientName = updatedLead.clientName || "Lead";
          const pipelineLeadId = `lead-${Date.now()}`;
          const pipelineLead: LeadPipelineItem = {
            id: pipelineLeadId,
            clientName: updatedLead.clientName || "Untitled Lead",
            contactPerson: updatedLead.contactPerson || "Decision Maker",
            contactInfo: updatedLead.contactInfo,
            channel: updatedLead.channel || "WhatsApp",
            corridor: updatedLead.corridor || "Sri Lanka SME",
            dealType: updatedLead.dealType || "project",
            dealValue: updatedLead.dealValue || "LKR 0",
            stage: "Demo Booked",
            nextFollowUp: updatedLead.nextFollowUp || "Demo Scheduled",
            notes: updatedLead.notes || "Synced from Leads Sheet (Demo Booked).",
            assignedTo: currentViewEmp.id,
            demoCounted: true,
          };
          nextLeads = [pipelineLead, ...nextLeads];
          const incrementedKpis = emp.kpis.map((k) => {
            if (k.id === "kpi-bdi-1" || k.id === "kpi-bdi-2") {
              return { ...k, current: (k.current ?? 0) + 1 };
            }
            return k;
          });
          nextKpis = syncDealKpisFromLeads(incrementedKpis, nextLeads);
          return { ...updatedLead, syncedPipelineLeadId: pipelineLeadId };
        }

        return updatedLead;
      });

      return {
        ...emp,
        sheetLeads: nextSheetLeads,
        leads: nextLeads,
        kpis: nextKpis,
      };
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    if (syncedClientName) {
      showToast(`"${syncedClientName}" synced to Live Deal Pipeline (Demo Booked)!`);
    }
  };

  const handleSheetDeleteLeadRows = (leadIds: string[]) => {
    if (leadIds.length === 0) return;
    lastLocalActionRef.current = Date.now();
    const idSet = new Set(leadIds);
    const updated = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.sheetLeads) {
        return {
          ...emp,
          sheetLeads: emp.sheetLeads.filter((lead) => !idSet.has(lead.id)),
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(
      leadIds.length === 1
        ? "Lead deleted from sheet."
        : `${leadIds.length} leads deleted from sheet.`
    );
  };

  const handleSaveLeadSheetDay = (dateIso: string) => {
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => {
      if (emp.id !== currentViewEmp.id) return emp;
      const existing = emp.savedLeadSheetDates || [];
      return {
        ...emp,
        savedLeadSheetDates: existing.includes(dateIso)
          ? existing
          : [...existing, dateIso],
      };
    });
    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(`Leads sheet saved for ${dateIso}!`);
  };

  const handleOpenEditProfile = (emp: Employee) => {
    setEditProfileEmpId(emp.id);
    setEditProfileName(emp.name);
    setEditProfileDesignation(emp.designation);
    setEditProfileDepartment(emp.department);
    setEditProfileSupervisor(emp.supervisorName);
    setEditProfileWorkLocation(emp.workLocation);
    setEditProfilePhone(emp.phone);
    setEditProfileContract(emp.contractType);
    setEditProfileTerritory(emp.allocatedTerritory || "");
    setEditProfileBio(emp.bio || "");
    setShowEditProfileModal(true);
  };

  const handleSaveEditProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProfileEmpId || !editProfileName.trim()) return;

    lastLocalActionRef.current = Date.now();
    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === editProfileEmpId) {
        return {
          ...emp,
          name: editProfileName.trim(),
          designation: editProfileDesignation.trim() || emp.designation,
          department: editProfileDepartment.trim() || emp.department,
          supervisorName: editProfileSupervisor.trim() || emp.supervisorName,
          workLocation: editProfileWorkLocation.trim() || emp.workLocation,
          phone: editProfilePhone.trim() || emp.phone,
          contractType: editProfileContract.trim() || emp.contractType,
          allocatedTerritory: editProfileTerritory.trim() || emp.allocatedTerritory,
          bio: editProfileBio.trim(),
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [editProfileEmpId]);

    // Refresh active session if the user updated their own profile
    if (session && session.employee.id === editProfileEmpId) {
      const updatedSelf = updated.find((e) => e.id === editProfileEmpId);
      if (updatedSelf) {
        const nextSession = { ...session, employee: updatedSelf };
        setSession(nextSession);
        saveStoredEMSSession(nextSession);
      }
    }

    setShowEditProfileModal(false);
    setEditProfileEmpId(null);
    showToast(`Profile for ${editProfileName.trim()} updated and synced to Supabase database.`);
  };

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    lastLocalActionRef.current = Date.now();
    const targetEmpId = isSupervisor && assigneeEmpId ? assigneeEmpId : currentViewEmp.id;
    const targetEmp = employees.find((emp) => emp.id === targetEmpId) || currentViewEmp;

    const todayIso = formatLocalDate(new Date());
    const targetDate = newTaskDate || (selectedTaskDate && selectedTaskDate !== "all" ? selectedTaskDate : todayIso);

    if (!isSupervisor && targetDate < todayIso) {
      showToast("Employees cannot add tasks to past shifts. Please select today or an upcoming shift.");
      return;
    }

    const newTask: DailyChecklistItem = {
      id: `chk-${Date.now()}`,
      task: newTaskTitle.trim(),
      timeSlot: newTaskTime || "11:00 AM",
      completed: false,
      category: newTaskCategory,
      priority: newTaskPriority,
      shiftBlock: newTaskShift,
      notes: newTaskNotes.trim() || undefined,
      date: targetDate,
      assignedBy: isSupervisor
        ? `${session?.employee.name} (${session?.role === "employee" ? "INTERN" : session?.role.toUpperCase()})`
        : undefined,
      assignedTo: targetEmpId,
    };

    const updated = employees.map((emp) => {
      if (emp.id === targetEmpId) {
        const existingChecklist = emp.checklist || [];
        return {
          ...emp,
          checklist: [...existingChecklist, newTask],
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [targetEmpId]);
    setShowAddTaskModal(false);
    setNewTaskTitle("");
    setNewTaskNotes("");
    setNewTaskDate("");
    showToast(
      isSupervisor
        ? `Task assigned to ${targetEmp.name}! Added to their daily workflow schedule.`
        : "Daily workflow task added to schedule."
    );
  };

  // Helper for consistent YYYY-MM-DD in local time
  const formatLocalDate = (d: Date = new Date()): string => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const isWeekendIsoDate = (iso: string): boolean => {
    if (!iso || iso === "all") return false;
    const [y, m, d] = iso.split("-").map(Number);
    if (!y || !m || !d) return false;
    const day = new Date(y, m - 1, d).getDay();
    return day === 0;
  };

  const getNextWorkingDayIso = (iso: string): string => {
    const [y, m, d] = iso.split("-").map(Number);
    const next = new Date(y, m - 1, d);
    do {
      next.setDate(next.getDate() + 1);
    } while (next.getDay() === 0);
    return formatLocalDate(next);
  };

  /**
   * Resolves a checklist item's shift date.
   * Uses explicit `item.date` first, then extracts creation date from `chk-<epochMs>` IDs
   * so dateless created tasks stay pinned to their original day instead of rolling onto Today.
   */
  const resolveChecklistItemDate = (item: DailyChecklistItem, fallbackDate: string): string => {
    if (item.date) return item.date;
    const match = /^chk-(\d{13})(?:-|$)/.exec(item.id || "");
    if (match) {
      const ts = Number(match[1]);
      if (Number.isFinite(ts) && ts > 0) {
        return formatLocalDate(new Date(ts));
      }
    }
    return fallbackDate;
  };

  // ── Unified Accurate Colombo Attendance Clock IN / Clock OUT (Multi-Session)
  const performClockIn = (mode: "Remote" | "Office (Rajagiriya)") => {
    lastLocalActionRef.current = Date.now();
    const now = new Date();
    if (!isWithinClockInWindow(now)) {
      showToast(
        `Clock-IN is only enabled between ${CLOCK_IN_WINDOW_LABEL} (Colombo time).`
      );
      return;
    }
    const nowMs = now.getTime();
    const nowIso = now.toISOString();
    const timeStr = formatColomboTime(now, true);
    const dateStr = formatColomboDateIso(now);
    const colomboParts = getColomboTimeParts(now);

    const isLate =
      colomboParts.hours > 9 ||
      (colomboParts.hours === 9 && colomboParts.minutes > 15);
    const punctualityStatus: AttendanceRecord["status"] = isLate ? "late" : "present";

    let alreadyActiveCheckIn: string | null = null;
    let startedTelemetry: EmployeeActivityTelemetry | null = null;

    const updated = employees.map((emp) => {
      if (emp.id === currentViewEmp.id) {
        const existing = emp.attendance || [];
        const todayRec = existing.find((a) => a.date === dateStr);
        if (todayRec && todayRec.checkOut === "Active") {
          alreadyActiveCheckIn = todayRec.checkIn;
          return emp;
        }

        const sameDayTel =
          emp.activityTelemetry?.date === dateStr ? emp.activityTelemetry : undefined;
        const isTabVisible =
          typeof document !== "undefined" ? document.visibilityState !== "hidden" : true;
        const nextTelemetry: EmployeeActivityTelemetry = {
          date: dateStr,
          status: isTabVisible ? "active" : "away",
          trackingState: "monitoring",
          shiftCheckedInAt: sameDayTel?.shiftCheckedInAt || todayRec?.checkInIso || nowIso,
          shiftCheckedOutAt: undefined,
          syncedToSupervisorAt: undefined,
          sessionStartedAt: sameDayTel?.sessionStartedAt || nowIso,
          lastInteractionAt: nowIso,
          lastHeartbeatAt: nowIso,
          activeSecondsToday: sameDayTel?.activeSecondsToday ?? 0,
          idleSecondsToday: sameDayTel?.idleSecondsToday ?? 0,
          tabHiddenSecondsToday: sameDayTel?.tabHiddenSecondsToday ?? 0,
          interactionCountToday: (sameDayTel?.interactionCountToday ?? 0) + 1,
          currentIdleSince: undefined,
          idleAlertsCount: sameDayTel?.idleAlertsCount ?? 0,
          tabVisible: isTabVisible,
          workMode: mode,
          recentIdleEvents: sameDayTel?.recentIdleEvents || [],
        };
        startedTelemetry = nextTelemetry;

        if (todayRec) {
          const baseSessions: AttendanceSession[] =
            Array.isArray(todayRec.sessions) && todayRec.sessions.length > 0
              ? [...todayRec.sessions]
              : todayRec.checkIn && todayRec.checkOut && todayRec.checkOut !== "Active"
                ? [
                    {
                      checkIn: todayRec.checkIn,
                      checkOut: todayRec.checkOut,
                      checkInIso: todayRec.checkInIso || nowIso,
                      checkOutIso: todayRec.checkOutIso || nowIso,
                      workMode: todayRec.workMode || mode,
                    },
                  ]
                : [];
          const nextSessions: AttendanceSession[] = [
            ...baseSessions,
            {
              checkIn: timeStr,
              checkInIso: nowIso,
              workMode: mode,
            },
          ];
          return {
            ...emp,
            activityTelemetry: nextTelemetry,
            attendance: existing.map((a) =>
              a.date === dateStr
                ? {
                    ...a,
                    checkIn: a.checkIn || timeStr,
                    checkInIso: a.checkInIso || nowIso,
                    checkOut: "Active",
                    checkOutIso: undefined,
                    workMode: mode,
                    sessions: nextSessions,
                  }
                : a
            ),
          };
        }

        const newRecord: AttendanceRecord = {
          date: dateStr,
          checkIn: timeStr,
          checkInIso: nowIso,
          checkOut: "Active",
          status: punctualityStatus,
          workMode: mode,
          sessions: [
            {
              checkIn: timeStr,
              checkInIso: nowIso,
              workMode: mode,
            },
          ],
          workedSeconds: 0,
        };
        return {
          ...emp,
          activityTelemetry: nextTelemetry,
          attendance: [newRecord, ...existing],
        };
      }
      return emp;
    });

    if (alreadyActiveCheckIn) {
      showToast(`Already clocked in since ${alreadyActiveCheckIn}.`);
      return;
    }

    if (startedTelemetry && session?.role === "employee" && currentViewEmp.id === session.employee.id) {
      lastInteractionMsRef.current = nowMs;
      lastTickMsRef.current = nowMs;
      lastHeartbeatSentMsRef.current = nowMs;
      liveActivityRef.current = startedTelemetry;
      setLiveActivityTelemetry(startedTelemetry);
    }

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    const supervisor = currentViewEmp.supervisorName || "Assigned Supervisor";
    showToast(
      `Clock-IN (${mode}) verified at ${timeStr} Colombo time. Browser activity monitoring started for ${supervisor}.`
    );
  };

  // ── Remote Attendance Clock IN
  const handleRemoteClockIn = () => performClockIn("Remote");

  // ── Attendance Clock OUT (Closes & Syncs WFH Telemetry to Supervisor)
  const handleRemoteClockOut = () => {
    lastLocalActionRef.current = Date.now();
    showIdleAlertModalRef.current = false;
    setShowIdleAlertModal(false);

    const now = new Date();
    const nowMs = now.getTime();
    const nowIso = now.toISOString();
    const timeStr = formatColomboTime(now, true);
    const dateStr = formatColomboDateIso(now);

    let totalWorkedSec = 0;
    let finalProductivityPct = 100;
    let closedTelemetryOut: EmployeeActivityTelemetry | null = null;

    const updated = employees.map((emp) => {
      if (emp.id === currentViewEmp.id) {
        const existing = emp.attendance || [];
        const todayRec = existing.find((a) => a.date === dateStr);
        const selfLive =
          session?.role === "employee" && emp.id === session.employee.id
            ? liveActivityRef.current
            : null;
        const telBase =
          selfLive && selfLive.date === dateStr
            ? selfLive
            : emp.activityTelemetry?.date === dateStr
              ? emp.activityTelemetry
              : null;

        const closedEvents = (telBase?.recentIdleEvents || []).map((ev) =>
          !ev.endedAt
            ? {
                ...ev,
                endedAt: nowIso,
                durationSeconds: Math.max(
                  ev.durationSeconds,
                  Math.floor((nowMs - Date.parse(ev.startedAt)) / 1000)
                ),
                reason: ev.reason || "Shift Checked Out",
                acknowledgedByEmployee: true,
              }
            : ev
        );

        const activeSec = telBase?.activeSecondsToday ?? 0;
        const idleSec = telBase?.idleSecondsToday ?? 0;
        const totalTracked = activeSec + idleSec;
        finalProductivityPct =
          totalTracked > 0 ? Math.round((activeSec / totalTracked) * 100) : 100;

        const closedTelemetry: EmployeeActivityTelemetry = {
          date: dateStr,
          status: "closed",
          trackingState: "closed",
          shiftCheckedInAt: telBase?.shiftCheckedInAt || todayRec?.checkInIso || nowIso,
          shiftCheckedOutAt: nowIso,
          syncedToSupervisorAt: nowIso,
          sessionStartedAt: telBase?.sessionStartedAt || todayRec?.checkInIso || nowIso,
          lastInteractionAt: telBase?.lastInteractionAt || nowIso,
          lastHeartbeatAt: nowIso,
          activeSecondsToday: activeSec,
          idleSecondsToday: idleSec,
          tabHiddenSecondsToday: telBase?.tabHiddenSecondsToday ?? 0,
          interactionCountToday: telBase?.interactionCountToday ?? 0,
          currentIdleSince: undefined,
          idleAlertsCount: telBase?.idleAlertsCount ?? 0,
          tabVisible: false,
          workMode: todayRec?.workMode || telBase?.workMode || "Remote",
          recentIdleEvents: closedEvents,
        };
        closedTelemetryOut = closedTelemetry;

        const telemetrySummary = {
          activeSeconds: closedTelemetry.activeSecondsToday,
          idleSeconds: closedTelemetry.idleSecondsToday,
          tabHiddenSeconds: closedTelemetry.tabHiddenSecondsToday,
          interactionCount: closedTelemetry.interactionCountToday,
          idleAlertsCount: closedTelemetry.idleAlertsCount,
          productivityPct: finalProductivityPct,
          syncedAt: nowIso,
        };

        if (todayRec) {
          return {
            ...emp,
            activityTelemetry: closedTelemetry,
            attendance: existing.map((a) => {
              if (a.date !== dateStr) return a;
              const nextSessions: AttendanceSession[] | undefined =
                Array.isArray(a.sessions) && a.sessions.length > 0
                  ? a.sessions.map((s, idx) =>
                      idx === a.sessions!.length - 1 && !s.checkOutIso
                        ? { ...s, checkOut: timeStr, checkOutIso: nowIso }
                        : s
                    )
                  : a.checkIn
                    ? [
                        {
                          checkIn: a.checkIn,
                          checkOut: timeStr,
                          checkInIso: a.checkInIso || nowIso,
                          checkOutIso: nowIso,
                          workMode: a.workMode || "Remote",
                        },
                      ]
                    : undefined;
              const closedRecord: AttendanceRecord = {
                ...a,
                checkOut: timeStr,
                checkOutIso: nowIso,
                workMode: a.workMode || "Remote",
                sessions: nextSessions,
                telemetrySummary,
              };
              totalWorkedSec = computeAttendanceWorkedSeconds(closedRecord, nowMs);
              return {
                ...closedRecord,
                workedSeconds: totalWorkedSec,
              };
            }),
          };
        }

        const newRecord: AttendanceRecord = {
          date: dateStr,
          checkIn: timeStr,
          checkInIso: nowIso,
          checkOut: timeStr,
          checkOutIso: nowIso,
          status: "present",
          workMode: "Remote",
          sessions: [
            {
              checkIn: timeStr,
              checkOut: timeStr,
              checkInIso: nowIso,
              checkOutIso: nowIso,
              workMode: "Remote",
            },
          ],
          workedSeconds: 0,
          telemetrySummary,
        };
        return {
          ...emp,
          activityTelemetry: closedTelemetry,
          attendance: [newRecord, ...existing],
        };
      }
      return emp;
    });

    if (closedTelemetryOut) {
      if (session?.role === "employee" && currentViewEmp.id === session.employee.id) {
        liveActivityRef.current = closedTelemetryOut;
        setLiveActivityTelemetry(closedTelemetryOut);
      }
      void pushEmployeeActivityHeartbeat(currentViewEmp.id, closedTelemetryOut);
    }

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    const supervisor = currentViewEmp.supervisorName || "Assigned Supervisor";
    showToast(
      `Clock-OUT logged at ${timeStr} (Total today: ${formatExactShiftDuration(totalWorkedSec)} · WFH Focus: ${finalProductivityPct}%). Telemetry closed & synced to ${supervisor}.`
    );
  };

  const handleQuickAttendanceCheckIn = (mode: "Remote" | "Office (Rajagiriya)") => {
    performClockIn(mode);
  };

  useEffect(() => {
    setMounted(true);
    if (typeof Notification !== "undefined") {
      setNotifPermission(Notification.permission);
    } else {
      setNotifPermission("unsupported");
    }
    const stored = getStoredEmployees();
    setEmployees(stored);
    const existingSession = getStoredEMSSession();
    if (existingSession) {
      setSession(existingSession);
    }

    let isMounted = true;
    let isSyncingRemote = false;
    let realtimeDebounceTimer: ReturnType<typeof setTimeout> | null = null;

    const syncFromRemote = async () => {
      if (isSyncingRemote) {
        return;
      }
      // Pause remote overwrite if a local edit/delete/add occurred within 3.5 seconds
      if (Date.now() - lastLocalActionRef.current < 3500 && !hasPendingEmployeeSync()) {
        return;
      }
      if (isEmployeeSyncInFlight() && Date.now() - lastLocalActionRef.current < 1500) {
        return;
      }
      const seqBefore = getLocalMutationSeq();
      isSyncingRemote = true;
      try {
        const remoteEmployees = await fetchEmployeesFromSupabase();
        if (
          !isMounted ||
          !remoteEmployees ||
          remoteEmployees.length === 0 ||
          getLocalMutationSeq() !== seqBefore ||
          hasPendingEmployeeSync() ||
          Date.now() - lastLocalActionRef.current < 1500
        ) {
          return;
        }
        if (isMounted && remoteEmployees && remoteEmployees.length > 0) {
          const localStored = getStoredEmployees();
          const sanitized = remoteEmployees.map((e) => {
            const localEmp = localStored.find((l) => l.id === e.id);
            const remoteEods = e.eodReports || [];
            const localEods = localEmp?.eodReports || [];
            const eodMap = new Map<string, EodReportItem>();
            // Remote reports first
            remoteEods.forEach((r) => eodMap.set(r.id, r));
            // Local reports take precedence - especially authorized sign-offs
            localEods.forEach((lr) => {
              const remoteMatch = eodMap.get(lr.id);
              if (remoteMatch) {
                // If local report was signed off by supervisor, ALWAYS keep signed off
                if (lr.status === "signed_off") {
                  eodMap.set(lr.id, { ...remoteMatch, ...lr });
                } else if (remoteMatch.status === "signed_off") {
                  eodMap.set(lr.id, remoteMatch);
                } else {
                  eodMap.set(lr.id, { ...remoteMatch, ...lr });
                }
              } else {
                eodMap.set(lr.id, lr);
              }
            });
            const mergedEodReports = Array.from(eodMap.values());

            const cleanedWeeklyReviews = filterOutLegacySeededReviews(
              Array.isArray(e.weeklyReviews) ? e.weeklyReviews : []
            );

            const isIkram =
              e.id === "emp-bdi-001" ||
              e.name === "Kavindu Senanayake" ||
              e.email === "intern.bd@creativexlab.online";
            const isThimathi =
              e.id === "emp-sup-001" ||
              e.name === "Dinithi Perera" ||
              e.name === "Thimathi Dissanayaka" ||
              e.email === "supervisor.bd@creativexlab.online" ||
              e.email === "thimathi@creativexlab.online";

            const cleanedSup = isThimathi
              ? ""
              : (e.supervisorName || "")
                .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
                .replace(/Dinithi/gi, "Thimathi Dissanayaka")
                .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
                .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                .trim();

            const todayKey = formatColomboDateIso(new Date());
            const preservedTelemetry =
              sessionRef.current?.role === "employee" &&
              e.id === sessionRef.current.employee.id &&
              liveActivityRef.current &&
              liveActivityRef.current.date === todayKey
                ? liveActivityRef.current
                : e.activityTelemetry;

            return {
              ...e,
              name: isIkram ? "Ikram Lantra" : isThimathi ? "Thimathi Dissanayaka" : e.name,
              email: isIkram ? "ikram@creativex.online" : isThimathi ? "thimathi@creativexlab.online" : e.email,
              password: isIkram ? "CreativexIkram041" : isThimathi ? "thimathi@2001" : e.password,
              phone: isIkram ? "+94 77 690 2960" : e.phone,
              designation: isThimathi ? "Head Of Engineering and Business Development" : e.designation,
              department: isThimathi ? "Engineering & Business Development" : e.department,
              supervisorName: isThimathi
                ? ""
                : isIkram
                  ? (cleanedSup || "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
                  : cleanedSup,
              activityTelemetry: preservedTelemetry,
              eodReports: mergedEodReports,
              weeklyReviews: cleanedWeeklyReviews,
            };
          });
          setEmployees(sanitized);
          try {
            localStorage.setItem("creativex_ems_employees_v4", JSON.stringify(sanitized));
          } catch { }

          // Refresh session employee if profile data was updated in Supabase
          setSession((prev) => {
            if (!prev) return null;
            const updatedSelf = sanitized.find((e) => e.id === prev.employee.id);
            if (updatedSelf) {
              const nextSession = { ...prev, employee: updatedSelf };
              saveStoredEMSSession(nextSession);
              return nextSession;
            }
            return prev;
          });
        }
      } catch (err) {
        console.warn("[ems] Realtime sync error:", err);
      } finally {
        isSyncingRemote = false;
      }
    };

    const scheduleRealtimeSync = () => {
      if (realtimeDebounceTimer) {
        clearTimeout(realtimeDebounceTimer);
      }
      realtimeDebounceTimer = setTimeout(() => {
        void syncFromRemote();
      }, 350);
    };

    // 1. Initial sync from Supabase
    void syncFromRemote();

    // 2. Realtime WebSocket subscription to Supabase postgres_changes
    let realtimeChannel: any = null;
    getSupabaseClient()
      .then((client) => {
        if (!isMounted) return;
        if (client && typeof client.channel === "function") {
          realtimeChannel = client
            .channel("ems-realtime-sync")
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "ems_employees" },
              () => {
                scheduleRealtimeSync();
              }
            )
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "ems_leads" },
              () => {
                scheduleRealtimeSync();
              }
            )
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "ems_workflow_tasks" },
              () => {
                scheduleRealtimeSync();
              }
            )
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "ems_eod_reports" },
              () => {
                scheduleRealtimeSync();
              }
            )
            .subscribe();
        }
      })
      .catch(() => { });

    // 3. Proactive heartbeat polling (every 5 seconds) for continuous real-time sync across devices
    const pollInterval = setInterval(() => {
      void syncFromRemote();
    }, 5000);

    // 4. Cross-tab instant storage sync
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "creativex_ems_employees_v4" && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const sanitized = parsed.map((emp: Employee) => {
              const isThim = emp.id === "emp-sup-001" || emp.name === "Dinithi Perera" || emp.name === "Thimathi Dissanayaka";
              const cleanedSupervisor = isThim
                ? ""
                : (emp.supervisorName || "")
                  .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
                  .replace(/Dinithi/gi, "Thimathi Dissanayaka")
                  .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
                  .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                  .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                  .trim();

              if (
                emp.id === "emp-bdi-001" ||
                emp.name === "Kavindu Senanayake" ||
                emp.email === "intern.bd@creativexlab.online"
              ) {
                return {
                  ...emp,
                  name: "Ikram Lantra",
                  email: "ikram@creativex.online",
                  password: "CreativexIkram041",
                  phone: "+94 77 690 2960",
                  supervisorName: cleanedSupervisor || "Thimathi Dissanayaka (Head Of Engineering and Business Development)",
                };
              }
              if (isThim) {
                return {
                  ...emp,
                  name: "Thimathi Dissanayaka",
                  email: "thimathi@creativexlab.online",
                  password: "thimathi@2001",
                  designation: "Head Of Engineering and Business Development",
                  department: "Engineering & Business Development",
                  supervisorName: "",
                };
              }
              return {
                ...emp,
                supervisorName: cleanedSupervisor,
              };
            });
            setEmployees(sanitized);
          }
        } catch { }
      }
    };

    const handleCustomLocalSync = (e: Event) => {
      const customEvent = e as CustomEvent<Employee[]>;
      if (Array.isArray(customEvent.detail)) {
        const sanitized = customEvent.detail.map((emp) => {
          const isThim = emp.id === "emp-sup-001" || emp.name === "Dinithi Perera" || emp.name === "Thimathi Dissanayaka";
          const cleanedSupervisor = isThim
            ? ""
            : (emp.supervisorName || "")
              .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
              .replace(/Dinithi/gi, "Thimathi Dissanayaka")
              .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
              .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
              .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
              .trim();

          if (
            emp.id === "emp-bdi-001" ||
            emp.name === "Kavindu Senanayake" ||
            emp.email === "intern.bd@creativexlab.online"
          ) {
            return {
              ...emp,
              name: "Ikram Lantra",
              email: "ikram@creativex.online",
              password: "CreativexIkram041",
              phone: "+94 77 690 2960",
              supervisorName: cleanedSupervisor || "Thimathi Dissanayaka (Head Of Engineering and Business Development)",
            };
          }
          if (isThim) {
            return {
              ...emp,
              name: "Thimathi Dissanayaka",
              email: "thimathi@creativexlab.online",
              password: "thimathi@2001",
              designation: "Head Of Engineering and Business Development",
              department: "Engineering & Business Development",
              supervisorName: "",
            };
          }
          return {
            ...emp,
            supervisorName: cleanedSupervisor,
          };
        });
        setEmployees(sanitized);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("ems_local_sync", handleCustomLocalSync);

    return () => {
      isMounted = false;
      if (realtimeDebounceTimer) {
        clearTimeout(realtimeDebounceTimer);
      }
      clearInterval(pollInterval);
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("ems_local_sync", handleCustomLocalSync);
      if (realtimeChannel && typeof realtimeChannel.unsubscribe === "function") {
        realtimeChannel.unsubscribe();
      }
    };
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsSubmitting(true);

    try {
      const res = authenticateEmployee(emailInput, passwordInput);
      if (res.success && res.session) {
        setSession(res.session);
        showToast(`Welcome back, ${res.session.employee.name}!`);
        // If employee or supervisor, select their own profile
        if (res.session.role === "employee" || res.session.role === "supervisor") {
          setSelectedEmpId(res.session.employee.id);
          setActiveTab("profile");
        } else if (res.session.role === "admin") {
          setActiveTab("admin");
        } else {
          setActiveTab("kpi");
        }
      } else {
        setLoginError(res.error || "Login failed. Please verify your credentials.");
      }
    } catch (err: any) {
      setLoginError(err?.message || "An unexpected error occurred during authentication.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    if (
      session?.role === "employee" &&
      liveActivityRef.current &&
      liveActivityRef.current.trackingState !== "closed"
    ) {
      void pushEmployeeActivityHeartbeat(session.employee.id, {
        ...liveActivityRef.current,
        status: "offline",
        tabVisible: false,
        lastHeartbeatAt: new Date().toISOString(),
      });
    }
    liveActivityRef.current = null;
    setLiveActivityTelemetry(null);
    setShowIdleAlertModal(false);
    saveStoredEMSSession(null);
    setSession(null);
    setEmailInput("");
    setPasswordInput("");
    showToast("Signed out successfully.");
  };

  // Quick Demo Login Helper
  const handleQuickLogin = (email: string, pwd: string) => {
    setEmailInput(email);
    setPasswordInput(pwd);
    setLoginError("");
    const res = authenticateEmployee(email, pwd);
    if (res.success && res.session) {
      setSession(res.session);
      const roleBadge = res.session.role === "employee" ? "INTERN" : res.session.role.toUpperCase();
      showToast(`Logged in as ${res.session.employee.name} (${roleBadge})`);
      if (res.session.role === "employee" || res.session.role === "supervisor") {
        setSelectedEmpId(res.session.employee.id);
        setActiveTab("profile");
      } else if (res.session.role === "admin") {
        setActiveTab("admin");
      } else {
        setActiveTab("kpi");
      }
    }
  };

  // ── Admin: Add New Employee
  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName.trim() || !newEmpEmail.trim()) {
      showToast("Employee name and email are required.");
      return;
    }

    lastLocalActionRef.current = Date.now();
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      employeeId: `CX-EMP-0${employees.length + 40}`,
      name: newEmpName.trim(),
      email: newEmpEmail.trim().toLowerCase(),
      password: newEmpPassword || "@Creative2026",
      role: newEmpRole,
      designation: newEmpDesignation.trim() || "Associate Specialist",
      department: newEmpDepartment,
      supervisorId: "emp-admin-001",
      supervisorName: newEmpSupervisor.trim() || "Thimathi Dissanayaka",
      joiningDate: new Date().toISOString().split("T")[0],
      contractType: newEmpContract,
      workLocation: "Remote · Rajagiriya, Colombo",
      phone: "+94 77 000 0000",
      allocatedTerritory: newEmpTerritory,
      status: "active",
      bio: "New team member onboarded to Creativex Technology operational graph.",
      kpis: [
        {
          id: `kpi-init-${Date.now()}`,
          title: "Initial Role Onboarding & Sprint Velocity",
          target: 100,
          current: 85,
          unit: "% Completed",
          period: "Month 1",
          weight: 100,
          status: "on_track",
          notes: "Onboarding curriculum and company standard operating procedures.",
        },
      ],
      weeklyReviews: [],
      attendance: [
        {
          date: new Date().toISOString().split("T")[0],
          checkIn: "09:00 AM",
          checkOut: "06:00 PM",
          status: "present",
          workMode: "Remote",
        },
      ],
    };

    const updated = [...employees, newEmp];
    setEmployees(updated);
    saveStoredEmployees(updated, [newEmp.id]);
    setShowAddEmpModal(false);
    setSelectedEmpId(newEmp.id);
    showToast(`Created employee profile for ${newEmp.name} successfully.`);

    // Reset Form
    setNewEmpName("");
    setNewEmpEmail("");
    setNewEmpDesignation("");
  };

  // ── Admin: Toggle Employee Status
  const handleToggleStatus = (empId: string, currentStatus: EmployeeStatus) => {
    lastLocalActionRef.current = Date.now();
    const nextStatus: EmployeeStatus = currentStatus === "active" ? "suspended" : "active";
    const updated = employees.map((emp) => (emp.id === empId ? { ...emp, status: nextStatus } : emp));
    setEmployees(updated);
    saveStoredEmployees(updated, [empId]);
    showToast(`Updated status to ${nextStatus.toUpperCase()} for ${employees.find((e) => e.id === empId)?.name}.`);
  };

  // ── Admin: Change Employee Role
  const handleChangeRole = (empId: string, newRole: EmployeeRole) => {
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => (emp.id === empId ? { ...emp, role: newRole } : emp));
    setEmployees(updated);
    saveStoredEmployees(updated, [empId]);
    showToast(`Role updated to ${newRole.toUpperCase()}.`);
  };

  // ── Supervisor / Admin: Add 1-on-1 Review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewStrengths.trim()) {
      showToast("Please provide review feedback strengths.");
      return;
    }

    lastLocalActionRef.current = Date.now();
    const reviewerName = session?.employee.name || "Supervisor";
    const targetEmpId = currentViewEmp.id || selectedEmpId;
    const newRev: SupervisorReview = {
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      supervisorName: reviewerName,
      rating: reviewRating,
      strengths: reviewStrengths.trim(),
      improvements: reviewImprovements.trim() || "Maintain current momentum and outreach cadence.",
      goalsNextWeek: reviewGoals.trim() || "Achieve weekly sprint targets.",
    };

    const updated = employees.map((emp) => {
      if (emp.id === targetEmpId) {
        return {
          ...emp,
          weeklyReviews: [newRev, ...(emp.weeklyReviews || [])],
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [targetEmpId]);
    setShowAddReviewModal(false);
    setReviewStrengths("");
    setReviewImprovements("");
    setReviewGoals("");
    showToast(`Supervisor 1-on-1 review recorded successfully for ${currentViewEmp.name}.`);
  };

  // ── Supervisor / Admin: Remove 1-on-1 Review
  const handleDeleteReview = (empId: string, reviewId: string) => {
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => {
      if (emp.id === empId) {
        return {
          ...emp,
          weeklyReviews: (emp.weeklyReviews || []).filter((r) => r.id !== reviewId),
        };
      }
      return emp;
    });
    setEmployees(updated);
    saveStoredEmployees(updated, [empId]);
    showToast("Supervisor 1-on-1 evaluation removed.");
  };

  // ── Supervisor / Admin: Add New KPI Target
  const handleAddKpi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kpiTitle.trim() || !kpiTarget) {
      showToast("Please provide a valid KPI title and target number.");
      return;
    }

    lastLocalActionRef.current = Date.now();
    const targetEmpId = currentViewEmp.id || selectedEmpId;

    const newKpiItem: EmployeeKPI = {
      id: `kpi-${Date.now()}`,
      title: kpiTitle.trim(),
      target: Number(kpiTarget),
      current: Number(kpiCurrent) || 0,
      unit: kpiUnit.trim() || "Units",
      period: kpiPeriod.trim() || "Monthly",
      weight: Number(kpiWeight) || 20,
      status: Number(kpiCurrent) >= Number(kpiTarget) ? "exceeding" : "on_track",
      notes: kpiNotes.trim() || `Target assigned by supervisor ${session?.employee?.name || "Supervisor"}.`,
    };

    const updated = employees.map((emp) => {
      if (emp.id === targetEmpId) {
        return {
          ...emp,
          kpis: [...emp.kpis, newKpiItem],
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [targetEmpId]);
    setShowAddKpiModal(false);
    setKpiTitle("");
    setKpiNotes("");
    showToast(`Added new KPI target for ${currentViewEmp.name}.`);
  };

  // ── Supervisor / Admin: Update KPI Actual Progress & Target
  const handleUpdateKpiProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showUpdateKpiModal) return;

    lastLocalActionRef.current = Date.now();
    const { kpi, empId } = showUpdateKpiModal;
    const newVal = Math.max(0, Number(kpiUpdateVal));
    const newTarget = isSupervisor && kpiUpdateTargetVal > 0 ? Number(kpiUpdateTargetVal) : kpi.target;

    const updated = employees.map((emp) => {
      if (emp.id === empId) {
        let hasKpi = false;
        const nextKpis = (emp.kpis || []).map((k) => {
          if (k.id === kpi.id) {
            hasKpi = true;
            let nextStatus: EmployeeKPI["status"] = "on_track";
            if (newVal >= newTarget) nextStatus = "exceeding";
            else if (newVal < newTarget * 0.7) nextStatus = "needs_attention";
            return {
              ...k,
              target: newTarget,
              current: newVal,
              status: nextStatus,
              notes: isSupervisor
                ? `Target (${newTarget}) & progress (${newVal}) updated by supervisor ${session?.employee?.name || "Supervisor"} on ${new Date().toLocaleDateString()}.`
                : k.notes,
            };
          }
          return k;
        });

        if (!hasKpi) {
          nextKpis.push({
            id: kpi.id,
            title: kpi.title,
            target: newTarget,
            current: newVal,
            unit: kpi.unit || "Units",
            weight: kpi.weight || 25,
            period: kpi.period || "Monthly (Q4 2026)",
            status: newVal >= newTarget ? "exceeding" : (newVal < newTarget * 0.7 ? "needs_attention" : "on_track"),
            notes: `Target (${newTarget}) & progress (${newVal}) assigned by supervisor.`,
          });
        }
        return { ...emp, kpis: nextKpis };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [empId]);
    setShowUpdateKpiModal(null);
    showToast(`Updated "${kpi.title}": ${newVal} / ${newTarget} ${kpi.unit}.`);
  };

  const handleDeleteKpi = (kpiId: string, kpiTitle: string, empId: string) => {
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => {
      if (emp.id === empId) {
        return {
          ...emp,
          kpis: (emp.kpis || []).filter((k) => k.id !== kpiId),
        };
      }
      return emp;
    });
    setEmployees(updated);
    saveStoredEmployees(updated, [empId]);
    showToast(`Removed KPI "${kpiTitle}".`);
  };

  // Find currently viewed employee (supervisors can only view their own account or intern profiles)
  const rawViewEmp = useMemo(() => {
    const safeList = Array.isArray(employees) && employees.length > 0 ? employees : INITIAL_EMPLOYEES;
    let emp = safeList.find((e) => e.id === selectedEmpId);
    if (session?.role === "supervisor" && emp?.role === "admin") {
      emp = safeList.find((e) => e.id === session.employee?.id) || safeList.find((e) => e.role === "employee");
    }
    return emp || safeList.find((e) => e.id === session?.employee?.id) || INITIAL_EMPLOYEES[2] || INITIAL_EMPLOYEES[0];
  }, [employees, selectedEmpId, session]);

  // Viewable employees for the top profile picker (Admin sees all; Supervisor only sees themselves and interns)
  const viewableEmployees = useMemo(() => {
    const safeList = Array.isArray(employees) && employees.length > 0 ? employees : INITIAL_EMPLOYEES;
    if (session?.role === "admin") {
      return safeList;
    }
    if (session?.role === "supervisor") {
      return safeList.filter(
        (emp) => emp.id === session.employee?.id || emp.role === "employee"
      );
    }
    return safeList.filter((emp) => emp.id === session?.employee?.id);
  }, [employees, session]);

  useEffect(() => {
    if (session?.role === "supervisor" && selectedEmpId === "emp-admin-001" && session.employee?.id) {
      setSelectedEmpId(session.employee.id);
    }
  }, [session, selectedEmpId]);
  const currentViewEmp: Employee = useMemo(() => {
    const baseEmp = rawViewEmp || INITIAL_EMPLOYEES[2] || INITIAL_EMPLOYEES[0];
    const safeEmp: Employee = {
      ...baseEmp,
      name: baseEmp.name || "Employee",
      email: baseEmp.email || "",
      employeeId: baseEmp.employeeId || "CX-EMP",
      department: baseEmp.department || "",
      designation: baseEmp.designation || "",
      kpis: Array.isArray(baseEmp.kpis) ? baseEmp.kpis : [],
      leads: Array.isArray(baseEmp.leads) ? baseEmp.leads : [],
      attendance: Array.isArray(baseEmp.attendance) ? baseEmp.attendance : [],
      checklist: Array.isArray(baseEmp.checklist) ? baseEmp.checklist : [],
      weeklyReviews: filterOutLegacySeededReviews(
        Array.isArray(baseEmp.weeklyReviews) ? baseEmp.weeklyReviews : []
      ),
      eodReports: Array.isArray(baseEmp.eodReports) ? baseEmp.eodReports : [],
    };
    let supervisor = (safeEmp.supervisorName || "")
      .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
      .replace(/Dinithi/gi, "Thimathi Dissanayaka")
      .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
      .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
      .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
      .trim();

    if (
      safeEmp.id === "emp-bdi-001" ||
      safeEmp.name === "Kavindu Senanayake" ||
      safeEmp.email === "intern.bd@creativexlab.online"
    ) {
      return {
        ...safeEmp,
        name: "Ikram Lantra",
        email: "ikram@creativex.online",
        password: "CreativexIkram041",
        phone: "+94 77 690 2960",
        supervisorName: supervisor || "Thimathi Dissanayaka (Head Of Engineering and Business Development)",
      };
    }
    if (
      safeEmp.id === "emp-sup-001" ||
      safeEmp.name === "Dinithi Perera" ||
      safeEmp.name === "Thimathi Dissanayaka" ||
      safeEmp.email === "supervisor.bd@creativexlab.online" ||
      safeEmp.email === "thimathi@creativexlab.online"
    ) {
      return {
        ...safeEmp,
        name: "Thimathi Dissanayaka",
        email: "thimathi@creativexlab.online",
        password: "thimathi@2001",
        designation: "Head Of Engineering and Business Development",
        department: "Engineering & Business Development",
        supervisorName: "",
      };
    }
    return {
      ...safeEmp,
      supervisorName: supervisor,
    };
  }, [rawViewEmp]);
  const overallKpiScore = calculateOverallKPIScore(currentViewEmp?.kpis || []);

  // Realtime B2B Pipeline & Incentive Calculations
  const empLeads = currentViewEmp?.leads || [];
  const wonLeads = empLeads.filter(
    (l) => l.stage === "Closed Won" && l.approvalStatus !== "pending"
  );
  const pendingApprovalLeads = empLeads.filter(
    (l) => l.approvalStatus === "pending"
  );
  const pendingWonLeads = empLeads.filter(
    (l) => l.approvalStatus === "pending" && (l.pendingRequestType === "won" || l.stage === "Closed Won")
  );
  const pendingEditLeads = empLeads.filter(
    (l) => l.approvalStatus === "pending" && l.pendingRequestType === "edit"
  );
  const pendingDeleteLeads = empLeads.filter(
    (l) => l.approvalStatus === "pending" && l.pendingRequestType === "delete"
  );
  const activeLeads = empLeads.filter(
    (l) => l.stage !== "Closed Won" && l.stage !== "Not Interested"
  );

  const activePipelineValue = activeLeads.reduce(
    (sum, lead) => sum + parseDealValueToLKR(lead.dealValue),
    0
  );
  const pipelineTargetLKR = 3000000;
  const activePipelinePct = Math.min(
    100,
    Math.round((activePipelineValue / pipelineTargetLKR) * 100)
  );
  const lateStageLeadsCount = activeLeads.filter(
    (l) => l.stage === "Demo Booked" || l.stage === "Proposal Sent"
  ).length;
  const wonPipelineValue = wonLeads.reduce(
    (sum, lead) => sum + parseDealValueToLKR(lead.dealValue),
    0
  );
  // Estimated incentive: 10% commission on closed won project/deal value (includes employee-won pending sign-off)
  const estimatedIncentive = Math.round(wonPipelineValue * 0.10);
  const pendingCommission = pendingWonLeads.reduce(
    (sum, lead) => sum + Math.round(parseDealValueToLKR(lead.dealValue) * 0.10),
    0
  );
  const totalWonIncentive = estimatedIncentive + pendingCommission;
  const allClosedWonCount = empLeads.filter((l) => l.stage === "Closed Won").length;
  const kpiWonTarget = currentViewEmp?.kpis?.find((k) => k.id === "kpi-bdi-won")?.target ?? 5;
  const wonTargetPct = Math.min(100, Math.round((allClosedWonCount / Math.max(1, kpiWonTarget)) * 100));

  const isAdmin = session?.role === "admin";
  const isSupervisor = session?.role === "supervisor" || session?.role === "admin";

  // ── All Pending Intern Approvals across supervised employees
  const allSupervisedPendingApprovals = useMemo(() => {
    const list: {
      lead: LeadPipelineItem;
      employee: Employee;
    }[] = [];
    employees.forEach((emp) => {
      (emp.leads || []).forEach((lead) => {
        if (lead.approvalStatus === "pending") {
          list.push({ lead, employee: emp });
        }
      });
    });
    return list;
  }, [employees]);

  // ── All Pending Intern EOD Reports across supervised employees
  const allSupervisedPendingEodReports = useMemo(() => {
    const list: {
      report: EodReportItem;
      employee: Employee;
    }[] = [];
    employees.forEach((emp) => {
      (emp.eodReports || []).forEach((report) => {
        if (report.status === "pending_review") {
          list.push({ report, employee: emp });
        }
      });
    });
    return list;
  }, [employees]);

  const totalPendingSupervisorApprovals =
    allSupervisedPendingApprovals.length + allSupervisedPendingEodReports.length;

  const formatActivityTime = (iso?: string): string => {
    if (!iso) return "—";
    const parsed = Date.parse(iso);
    if (!Number.isFinite(parsed)) return "—";
    return new Date(parsed).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const sendDesktopNotification = (title: string, body: string) => {
    if (typeof window === "undefined" || typeof Notification === "undefined") return;
    if (Notification.permission === "granted") {
      try {
        new Notification(title, { body, tag: "creativex-ems-activity" });
      } catch {}
    }
  };

  const handleRequestDesktopNotifications = async () => {
    if (typeof Notification === "undefined") {
      showToast("Desktop notifications are not supported by this browser.");
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === "granted") {
        showToast("Desktop activity & inactivity alerts enabled.");
      } else {
        showToast("Desktop notifications blocked; in-app alerts remain active.");
      }
    } catch {}
  };

  const handleResumeFromIdle = () => {
    if (!session || session.role !== "employee") {
      setShowIdleAlertModal(false);
      return;
    }
    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const reason = idleAwayReason.trim() || "Working in Portal";
    lastInteractionMsRef.current = nowMs;
    lastTickMsRef.current = nowMs;
    showIdleAlertModalRef.current = false;
    setShowIdleAlertModal(false);

    const cur = liveActivityRef.current;
    if (cur) {
      const updatedEvents = (cur.recentIdleEvents || []).map((ev, idx) =>
        idx === 0 && !ev.endedAt
          ? {
              ...ev,
              endedAt: nowIso,
              durationSeconds: Math.max(
                ev.durationSeconds,
                Math.floor((nowMs - Date.parse(ev.startedAt)) / 1000)
              ),
              reason,
              acknowledgedByEmployee: true,
            }
          : ev
      );
      const resumed: EmployeeActivityTelemetry = {
        ...cur,
        status: "active",
        tabVisible: true,
        lastInteractionAt: nowIso,
        lastHeartbeatAt: nowIso,
        currentIdleSince: undefined,
        interactionCountToday: cur.interactionCountToday + 1,
        recentIdleEvents: updatedEvents,
      };
      liveActivityRef.current = resumed;
      setLiveActivityTelemetry(resumed);
      setEmployees((prev) =>
        prev.map((e) => (e.id === session.employee.id ? { ...e, activityTelemetry: resumed } : e))
      );
      lastHeartbeatSentMsRef.current = nowMs;
      void pushEmployeeActivityHeartbeat(session.employee.id, resumed);
    }

    setIdleAwayReason("Working in Portal");
    showToast("Active WFH session resumed. Assigned supervisor status updated.");
  };

  // ── Logged-in Employee Active Shift Check-In State (Gates WFH Telemetry)
  const selfSessionEmployee = useMemo(
    () => (session ? employees.find((e) => e.id === session.employee.id) : undefined),
    [employees, session]
  );
  const selfTodayColomboDate = formatColomboDateIso(currentClock);
  const selfTodayAttendance = selfSessionEmployee?.attendance?.find(
    (a) => a.date === selfTodayColomboDate
  );
  const isSessionEmployeeClockedIn = Boolean(
    session?.role === "employee" &&
      selfTodayAttendance &&
      (selfTodayAttendance.checkOut === "Active" ||
        !selfTodayAttendance.checkOut ||
        selfTodayAttendance.checkOut === "")
  );

  // ── Employee Browser Interaction & WFH Activity Telemetry Engine (Strict Clock-IN -> Clock-OUT)
  useEffect(() => {
    if (!mounted || !session || session.role !== "employee") {
      return;
    }

    const empId = session.employee.id;
    const todayKey = formatColomboDateIso(new Date());

    if (!isSessionEmployeeClockedIn) {
      showIdleAlertModalRef.current = false;
      setShowIdleAlertModal(false);
      const storedSelfTel =
        selfSessionEmployee?.activityTelemetry?.date === todayKey
          ? selfSessionEmployee.activityTelemetry
          : liveActivityRef.current?.date === todayKey
            ? liveActivityRef.current
            : null;
      liveActivityRef.current = storedSelfTel;
      setLiveActivityTelemetry(storedSelfTel);
      return;
    }

    const nowMsInit = Date.now();
    const nowIsoInit = new Date(nowMsInit).toISOString();

    const storedEmp = getStoredEmployees().find((e) => e.id === empId);
    const todayAtt = storedEmp?.attendance?.find((a) => a.date === todayKey);
    const activeWorkMode = todayAtt?.workMode || "Remote";
    const prevTel = storedEmp?.activityTelemetry || liveActivityRef.current;
    const sameDay = prevTel && prevTel.date === todayKey;

    const initialTelemetry: EmployeeActivityTelemetry = {
      date: todayKey,
      status:
        typeof document !== "undefined" && document.visibilityState === "hidden"
          ? "away"
          : "active",
      trackingState: "monitoring",
      shiftCheckedInAt:
        (sameDay ? prevTel.shiftCheckedInAt : undefined) || todayAtt?.checkInIso || nowIsoInit,
      shiftCheckedOutAt: undefined,
      syncedToSupervisorAt: undefined,
      sessionStartedAt: sameDay ? prevTel.sessionStartedAt : nowIsoInit,
      lastInteractionAt: nowIsoInit,
      lastHeartbeatAt: nowIsoInit,
      activeSecondsToday: sameDay ? prevTel.activeSecondsToday : 0,
      idleSecondsToday: sameDay ? prevTel.idleSecondsToday : 0,
      tabHiddenSecondsToday: sameDay ? prevTel.tabHiddenSecondsToday : 0,
      interactionCountToday: sameDay ? prevTel.interactionCountToday + 1 : 1,
      currentIdleSince: undefined,
      idleAlertsCount: sameDay ? prevTel.idleAlertsCount : 0,
      tabVisible: typeof document !== "undefined" ? document.visibilityState !== "hidden" : true,
      workMode: activeWorkMode,
      recentIdleEvents: sameDay ? prevTel.recentIdleEvents || [] : [],
    };

    lastInteractionMsRef.current = nowMsInit;
    lastTickMsRef.current = nowMsInit;
    lastHeartbeatSentMsRef.current = nowMsInit;
    liveActivityRef.current = initialTelemetry;
    setLiveActivityTelemetry(initialTelemetry);
    setEmployees((prev) =>
      prev.map((e) => (e.id === empId ? { ...e, activityTelemetry: initialTelemetry } : e))
    );
    void pushEmployeeActivityHeartbeat(empId, initialTelemetry);

    const syncStateAndMaybePush = (next: EmployeeActivityTelemetry, forcePush = false) => {
      liveActivityRef.current = next;
      setLiveActivityTelemetry(next);
      setEmployees((prev) =>
        prev.map((e) => (e.id === empId ? { ...e, activityTelemetry: next } : e))
      );
      const nowMs = Date.now();
      if (forcePush || nowMs - lastHeartbeatSentMsRef.current >= 30000) {
        lastHeartbeatSentMsRef.current = nowMs;
        void pushEmployeeActivityHeartbeat(empId, next);
      }
    };

    let lastInteractionThrottleMs = nowMsInit;
    const handleUserInteraction = () => {
      if (showIdleAlertModalRef.current) return;
      const nowMs = Date.now();
      if (nowMs - lastInteractionThrottleMs < 1000) return;
      lastInteractionThrottleMs = nowMs;
      lastInteractionMsRef.current = nowMs;

      const cur = liveActivityRef.current;
      if (!cur || cur.trackingState === "closed") return;
      const wasAway = cur.status === "away";
      const nowIso = new Date(nowMs).toISOString();
      const next: EmployeeActivityTelemetry = {
        ...cur,
        trackingState: "monitoring",
        status: "active",
        tabVisible: true,
        lastInteractionAt: nowIso,
        lastHeartbeatAt: wasAway ? nowIso : cur.lastHeartbeatAt,
        interactionCountToday: cur.interactionCountToday + 1,
      };
      syncStateAndMaybePush(next, wasAway);
    };

    const handleVisibilityOrFocus = () => {
      const cur = liveActivityRef.current;
      if (!cur || cur.trackingState === "closed") return;
      const isVisible =
        typeof document !== "undefined" ? document.visibilityState !== "hidden" : true;
      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();

      if (!isVisible && cur.status === "active") {
        syncStateAndMaybePush(
          {
            ...cur,
            trackingState: "monitoring",
            status: "away",
            tabVisible: false,
            lastHeartbeatAt: nowIso,
          },
          true
        );
      } else if (isVisible && cur.status === "away" && !showIdleAlertModalRef.current) {
        lastInteractionMsRef.current = nowMs;
        syncStateAndMaybePush(
          {
            ...cur,
            trackingState: "monitoring",
            status: "active",
            tabVisible: true,
            lastInteractionAt: nowIso,
            lastHeartbeatAt: nowIso,
          },
          true
        );
      } else if (cur.tabVisible !== isVisible) {
        syncStateAndMaybePush({ ...cur, trackingState: "monitoring", tabVisible: isVisible }, false);
      }
    };

    const tickInterval = setInterval(() => {
      const cur = liveActivityRef.current;
      if (!cur || cur.trackingState === "closed") return;
      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();
      const deltaSec = Math.min(3600, Math.max(1, Math.round((nowMs - lastTickMsRef.current) / 1000)));
      lastTickMsRef.current = nowMs;

      const todayNow = formatColomboDateIso(new Date(nowMs));
      const base: EmployeeActivityTelemetry =
        cur.date !== todayNow
          ? {
              ...cur,
              date: todayNow,
              trackingState: "monitoring",
              sessionStartedAt: nowIso,
              activeSecondsToday: 0,
              idleSecondsToday: 0,
              tabHiddenSecondsToday: 0,
              interactionCountToday: 1,
              idleAlertsCount: 0,
              currentIdleSince: undefined,
              recentIdleEvents: [],
            }
          : { ...cur, trackingState: "monitoring" };

      const isTabVisible =
        typeof document !== "undefined" ? document.visibilityState !== "hidden" : true;
      const secondsSinceInteraction = Math.max(
        0,
        Math.floor((nowMs - lastInteractionMsRef.current) / 1000)
      );

      if (
        showIdleAlertModalRef.current ||
        secondsSinceInteraction >= ACTIVITY_IDLE_THRESHOLD_SECONDS
      ) {
        const transitioningToIdle = base.status !== "idle";
        const idleStartIso =
          base.currentIdleSince ||
          new Date(Math.min(nowMs, lastInteractionMsRef.current)).toISOString();

        let nextEvents = [...(base.recentIdleEvents || [])];
        if (transitioningToIdle) {
          const newEvent: ActivityIdleEvent = {
            id: `idle-${nowMs}`,
            date: todayNow,
            startedAt: idleStartIso,
            durationSeconds: Math.max(deltaSec, secondsSinceInteraction),
            trigger: isTabVisible ? "inactivity" : "tab_hidden",
            acknowledgedByEmployee: false,
          };
          nextEvents = [newEvent, ...nextEvents].slice(0, 20);
        } else if (nextEvents.length > 0 && !nextEvents[0].endedAt) {
          nextEvents[0] = {
            ...nextEvents[0],
            durationSeconds: Math.max(
              nextEvents[0].durationSeconds,
              Math.floor((nowMs - Date.parse(nextEvents[0].startedAt)) / 1000)
            ),
          };
        }

        const next: EmployeeActivityTelemetry = {
          ...base,
          trackingState: "monitoring",
          status: "idle",
          tabVisible: isTabVisible,
          lastHeartbeatAt: nowIso,
          idleSecondsToday: base.idleSecondsToday + deltaSec,
          tabHiddenSecondsToday: isTabVisible
            ? base.tabHiddenSecondsToday
            : base.tabHiddenSecondsToday + deltaSec,
          currentIdleSince: idleStartIso,
          idleAlertsCount: transitioningToIdle
            ? base.idleAlertsCount + 1
            : base.idleAlertsCount,
          recentIdleEvents: nextEvents,
        };

        if (transitioningToIdle) {
          showIdleAlertModalRef.current = true;
          setShowIdleAlertModal(true);
          showToast(
            "Inactivity Alert: No browser interaction for 5+ minutes. Assigned supervisor has been notified."
          );
          sendDesktopNotification(
            "Creativex EMS — Inactivity Check-In",
            "No system interaction detected for 5+ minutes. Please confirm your WFH activity; your supervisor has been notified."
          );
        }

        syncStateAndMaybePush(next, transitioningToIdle);
      } else if (!isTabVisible) {
        const transitioningToAway = base.status !== "away";
        syncStateAndMaybePush(
          {
            ...base,
            trackingState: "monitoring",
            status: "away",
            tabVisible: false,
            lastHeartbeatAt: nowIso,
            tabHiddenSecondsToday: base.tabHiddenSecondsToday + deltaSec,
            idleSecondsToday: base.idleSecondsToday + deltaSec,
          },
          transitioningToAway
        );
      } else {
        syncStateAndMaybePush(
          {
            ...base,
            trackingState: "monitoring",
            status: "active",
            tabVisible: true,
            lastHeartbeatAt: nowIso,
            activeSecondsToday: base.activeSecondsToday + deltaSec,
            currentIdleSince: undefined,
          },
          false
        );
      }
    }, 1000);

    const handlePageHide = () => {
      const cur = liveActivityRef.current;
      if (cur && cur.trackingState !== "closed") {
        void pushEmployeeActivityHeartbeat(empId, {
          ...cur,
          trackingState: "monitoring",
          status: "offline",
          tabVisible: false,
          lastHeartbeatAt: new Date().toISOString(),
        });
      }
    };

    const interactionEvents = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click",
      "input",
    ] as const;
    interactionEvents.forEach((evt) =>
      window.addEventListener(evt, handleUserInteraction, { passive: true })
    );
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", handleVisibilityOrFocus);
    window.addEventListener("blur", handleVisibilityOrFocus);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      clearInterval(tickInterval);
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, handleUserInteraction)
      );
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      window.removeEventListener("blur", handleVisibilityOrFocus);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [mounted, session?.employee.id, session?.role, isSessionEmployeeClockedIn]);

  // ── Supervised Employees & Real-Time Supervisor Inactivity Alerts
  const supervisedEmployees = useMemo(() => {
    return employees.filter(
      (emp) =>
        emp.role === "employee" &&
        (isAdmin || emp.supervisorId === session?.employee.id || !emp.supervisorId)
    );
  }, [employees, isAdmin, session?.employee.id]);

  useEffect(() => {
    if (!mounted || !isSupervisor) return;
    const nowMs = Date.now();
    supervisedEmployees.forEach((emp) => {
      const eff = computeEffectiveActivityStatus(emp.activityTelemetry, nowMs);
      const prevStatus = prevSupervisedStatusRef.current[emp.id];
      if (prevStatus !== undefined && prevStatus !== "idle" && eff.status === "idle") {
        const idleDur = formatDurationCompact(eff.liveIdleSeconds);
        showToast(
          `Inactivity Alert: ${emp.name} (${emp.employeeId}) has not interacted with the system for ${idleDur}.`
        );
        sendDesktopNotification(
          "Creativex EMS — WFH Inactivity Alert",
          `${emp.name} has had no browser interaction for ${idleDur}.`
        );
      }
      prevSupervisedStatusRef.current[emp.id] = eff.status;
    });
  }, [mounted, isSupervisor, supervisedEmployees]);

  // B2B Intern KPI Progress Values (Dynamic with fallback)
  const kpiLeads = currentViewEmp?.kpis?.find((k) => k.id === "kpi-bdi-1") || currentViewEmp?.kpis?.[0];
  const kpiDemos = currentViewEmp?.kpis?.find((k) => k.id === "kpi-bdi-2") || currentViewEmp?.kpis?.[1];

  const leadsCurrent = kpiLeads ? (kpiLeads.current ?? 0) : 0;
  const leadsTarget = kpiLeads ? (kpiLeads.target ?? 45) : 45;
  const leadsPct = leadsTarget > 0 ? Math.min(100, Math.round((leadsCurrent / leadsTarget) * 100)) : 0;

  const demosCurrent = kpiDemos ? (kpiDemos.current ?? 0) : 0;
  const demosTarget = kpiDemos ? (kpiDemos.target ?? 16) : 16;
  const demosPct = demosTarget > 0 ? Math.min(100, Math.round((demosCurrent / demosTarget) * 100)) : 0;

  // 24-Hour System Clock Calculation
  const clockHours = String(currentClock.getHours()).padStart(2, "0");
  const clockMinutes = String(currentClock.getMinutes()).padStart(2, "0");
  const clockSeconds = String(currentClock.getSeconds()).padStart(2, "0");
  const liveClock24 = `${clockHours}:${clockMinutes}:${clockSeconds}`;
  const liveDateFormatted = currentClock.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const todayIsoDate = formatLocalDate(currentClock);
  const isClockInWindowOpen = isWithinClockInWindow(currentClock);

  // ── Day-by-Day Task Workflow State & Helpers
  const activeTaskDate = selectedTaskDate === "all" ? "all" : (selectedTaskDate || todayIsoDate);

  const navigateTaskDay = (offsetDays: number) => {
    const cur = activeTaskDate && activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
    const [y, m, d] = cur.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    dateObj.setDate(dateObj.getDate() + offsetDays);
    setSelectedTaskDate(formatLocalDate(dateObj));
  };

  const taskWeekDays = useMemo(() => {
    const cur = activeTaskDate && activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
    const [y, m, d] = cur.split("-").map(Number);
    const baseDate = new Date(y, m - 1, d);
    const dayOfWeek = baseDate.getDay(); // 0 Sun, 1 Mon ... 6 Sat
    const diffToMon = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
    const monday = new Date(baseDate);
    monday.setDate(baseDate.getDate() + diffToMon);

    const checklist = currentViewEmp?.checklist || [];

    const days = [];
    for (let i = 0; i < 7; i++) {
      const dayDate = new Date(monday);
      dayDate.setDate(monday.getDate() + i);
      const iso = formatLocalDate(dayDate);
      const dayTasks = checklist.filter((item) => resolveChecklistItemDate(item, todayIsoDate) === iso);
      const completedTasks = dayTasks.filter((item) => item.completed);
      const dayShort = dayDate.toLocaleDateString("en-US", { weekday: "short" });
      const dayNum = dayDate.getDate();
      const isToday = iso === todayIsoDate;
      const isSelected = activeTaskDate !== "all" && iso === activeTaskDate;

      days.push({
        iso,
        dayShort,
        dayNum,
        isToday,
        isSelected,
        total: dayTasks.length,
        completed: completedTasks.length,
      });
    }
    return days;
  }, [activeTaskDate, currentViewEmp?.checklist, todayIsoDate]);

  const activeDayTasks = useMemo(() => {
    const all = currentViewEmp?.checklist || [];
    if (activeTaskDate === "all") return all;
    return all.filter((item) => resolveChecklistItemDate(item, todayIsoDate) === activeTaskDate);
  }, [currentViewEmp?.checklist, activeTaskDate, todayIsoDate]);

  const activeDayCompletedCount = activeDayTasks.filter((c) => c.completed).length;
  const activeDayTotalCount = activeDayTasks.length;
  const activeDayProgressPct =
    activeDayTotalCount > 0 ? Math.round((activeDayCompletedCount / activeDayTotalCount) * 100) : 0;

  const pendingPastTasksCount = useMemo(() => {
    if (activeTaskDate === "all") return 0;
    const all = currentViewEmp?.checklist || [];
    return all.filter((c) => {
      const d = resolveChecklistItemDate(c, todayIsoDate);
      return !c.completed && d < activeTaskDate;
    }).length;
  }, [currentViewEmp?.checklist, activeTaskDate, todayIsoDate]);

  const isPastShift = activeTaskDate !== "all" && activeTaskDate < todayIsoDate;
  const isActiveDayWeekend = activeTaskDate !== "all" && isWeekendIsoDate(activeTaskDate);
  const canAddTasksForShift = isSupervisor || !isPastShift;

  const formattedActiveTaskDay = useMemo(() => {
    if (activeTaskDate === "all") return "All Shift Days";
    const [y, m, d] = activeTaskDate.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dayName = dateObj.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    if (activeTaskDate === todayIsoDate) return `${dayName} (Today)`;
    return dayName;
  }, [activeTaskDate, todayIsoDate]);

  const handleCarryForwardPendingTasks = () => {
    lastLocalActionRef.current = Date.now();
    const all = currentViewEmp?.checklist || [];
    const targetDate = activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
    const pendingPastTasks = all.filter((c) => {
      const d = resolveChecklistItemDate(c, todayIsoDate);
      return !c.completed && d < targetDate;
    });

    if (pendingPastTasks.length === 0) {
      showToast("No pending tasks from previous days to carry forward.");
      return;
    }

    const updated: Employee[] = employees.map((emp) => {
      if (emp.id === currentViewEmp.id && emp.checklist) {
        const clonedTasks: DailyChecklistItem[] = pendingPastTasks.map((pt) => ({
          ...pt,
          id: `chk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          date: targetDate,
          notes: pt.notes
            ? `${pt.notes} (Carried from ${pt.date || "previous day"})`
            : `Carried forward from ${pt.date || "previous day"}`,
        }));
        return {
          ...emp,
          checklist: [...emp.checklist, ...clonedTasks],
        };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(`Carried forward ${pendingPastTasks.length} pending task(s) to ${targetDate}!`);
  };
  const todayAttendance = currentViewEmp?.attendance?.find((a) => a.date === todayIsoDate);
  const isCurrentlyClockedIn = Boolean(
    todayAttendance && (todayAttendance.checkOut === "Active" || !todayAttendance.checkOut || todayAttendance.checkOut === "")
  );
  const isShiftCompletedToday = Boolean(
    todayAttendance && todayAttendance.checkOut && todayAttendance.checkOut !== "Active"
  );

  const currentHour = currentClock.getHours();
  const currentMinute = currentClock.getMinutes();
  const minutesSince9AM = (currentHour - 9) * 60 + currentMinute;
  const shiftPercent = Math.min(100, Math.max(0, Math.round((minutesSince9AM / (9 * 60)) * 100)));

  const filteredAttendance = useMemo(() => {
    const list = currentViewEmp?.attendance || [];
    if (attendanceFilter === "Remote") return list.filter((a) => a.workMode?.includes("Remote"));
    if (attendanceFilter === "Office (Rajagiriya)") return list.filter((a) => a.workMode?.includes("Office"));
    return list;
  }, [currentViewEmp?.attendance, attendanceFilter]);

  // Real-time synchronization of weekly schedule, hours, and attendance
  const weekData = useMemo(() => {
    const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
    const now = currentClock;
    const nowMs = now.getTime();
    const currentDayOfWeek = now.getDay(); // 0: Sun, 1: Mon, ... 4: Thu, 5: Fri, 6: Sat
    const diffToMon = (currentDayOfWeek === 0 ? -6 : 1) - currentDayOfWeek;
    const mondayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon);
    mondayDate.setHours(0, 0, 0, 0);

    const empAttendance = currentViewEmp?.attendance || [];
    const todayIso = formatLocalDate(now);

    let totalSecondsWorked = 0;
    let completedShiftsCount = 0;
    let onTimeCount = 0;
    let tardiesCount = 0;

    const days = dayNames.map((dayName, index) => {
      const d = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + index);
      const isoDate = formatLocalDate(d);
      const isToday = isoDate === todayIso;
      const isPast = d < now && !isToday;
      const isFuture = d > now && !isToday;

      // Match actual attendance record strictly by isoDate (no fallbacks across unrelated weeks)
      let record = isToday ? todayAttendance : empAttendance.find((a) => a.date === isoDate);

      let mode: "Remote" | "Rajagiriya HQ" = index === 2 ? "Rajagiriya HQ" : "Remote";
      let statusText = "Scheduled (09:00 – 18:00)";
      let timeWindowText = "09:00 – 18:00";
      let workedSeconds = 0;
      let shiftDurationHours = 0;
      let isActiveNow = false;
      let isCompleted = false;

      if (isToday) {
        if (todayAttendance) {
          record = todayAttendance;
          mode = (todayAttendance.workMode && todayAttendance.workMode.includes("Office")) ? "Rajagiriya HQ" : "Remote";
          workedSeconds = computeAttendanceWorkedSeconds(todayAttendance, nowMs);
          shiftDurationHours = Math.round((workedSeconds / 3600) * 100) / 100;
          totalSecondsWorked += workedSeconds;

          if (isCurrentlyClockedIn) {
            isActiveNow = true;
            timeWindowText = `${todayAttendance.checkIn} – Active`;
            statusText = `Shift Active · ${formatExactShiftDuration(workedSeconds)}`;
            if (todayAttendance.status === "late") tardiesCount += 1;
            else onTimeCount += 1;
          } else if (todayAttendance.checkOut && todayAttendance.checkOut !== "Active") {
            isCompleted = true;
            timeWindowText = `${todayAttendance.checkIn} – ${todayAttendance.checkOut}`;
            statusText = `Completed · ${formatExactShiftDuration(workedSeconds)}`;
            completedShiftsCount += 1;
            if (todayAttendance.status === "late") tardiesCount += 1;
            else onTimeCount += 1;
          }
        } else {
          statusText = "Standby · Not Clocked In";
        }
      } else if (record) {
        mode = (record.workMode && record.workMode.includes("Office")) ? "Rajagiriya HQ" : "Remote";
        workedSeconds = computeAttendanceWorkedSeconds(record, nowMs);
        shiftDurationHours = Math.round((workedSeconds / 3600) * 100) / 100;

        if (record.checkOut && record.checkOut !== "Active") {
          isCompleted = true;
          timeWindowText = `${record.checkIn} – ${record.checkOut}`;
          statusText = `Completed · ${formatExactShiftDuration(workedSeconds)}`;
          totalSecondsWorked += workedSeconds;
          completedShiftsCount += 1;
          if (record.status === "late") tardiesCount += 1;
          else onTimeCount += 1;
        } else {
          timeWindowText = `In: ${record.checkIn || "09:00"}`;
          statusText = `Logged (${record.checkIn || "09:00"})`;
        }
      } else if (isPast) {
        statusText = "Off / Excused";
      } else {
        statusText = "Scheduled (09:00 – 18:00)";
      }

      return {
        dayName,
        date: isoDate,
        isToday,
        isPast,
        isFuture,
        mode,
        statusText,
        timeWindowText,
        workedSeconds,
        sessionCount: record?.sessions?.length || (record ? 1 : 0),
        hours: shiftDurationHours,
        isActiveNow,
        isCompleted,
        record,
      };
    });

    const totalHours = Math.round((totalSecondsWorked / 3600) * 100) / 100;
    const totalActiveDays = completedShiftsCount + (isCurrentlyClockedIn ? 1 : 0);
    const punctualityRate = totalActiveDays > 0
      ? Math.round((onTimeCount / totalActiveDays) * 100)
      : 100;

    return {
      days,
      totalHours,
      totalSecondsWorked,
      punctualityRate,
      tardiesCount,
    };
  }, [currentClock, currentViewEmp?.attendance, isCurrentlyClockedIn, todayAttendance]);

  // Supervisor Quick Reset for single KPI to 0
  const handleResetKpiToZero = (kpiId: string, kpiName: string) => {
    if (!confirm(`Supervisor Confirmation: Reset "${kpiName}" count to 0 for ${currentViewEmp.name}?`)) {
      return;
    }
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => {
      if (emp.id === currentViewEmp.id) {
        let hasKpi = false;
        const nextKpis = (emp.kpis || []).map((k) => {
          if (k.id === kpiId) {
            hasKpi = true;
            return {
              ...k,
              current: 0,
              status: "needs_attention" as const,
              notes: `Reset to 0 by supervisor ${session?.employee?.name || "Supervisor"} on ${new Date().toLocaleDateString()}.`,
            };
          }
          return k;
        });

        if (!hasKpi) {
          nextKpis.push({
            id: kpiId,
            title: kpiName,
            target: kpiId === "kpi-bdi-1" ? 45 : (kpiId === "kpi-bdi-2" ? 16 : 10),
            current: 0,
            unit: kpiId === "kpi-bdi-1" ? "Qualified Leads" : "Discovery Demos",
            weight: 25,
            period: "Monthly (Q4 2026)",
            status: "needs_attention",
            notes: `Reset to 0 by supervisor on ${new Date().toLocaleDateString()}.`,
          });
        }
        return { ...emp, kpis: nextKpis };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [currentViewEmp.id]);
    showToast(`Supervisor reset "${kpiName}" to 0 for ${currentViewEmp.name}.`);
  };

  // Supervisor Quick Reset for all pipeline deals to 0
  const handleResetPipelineDeals = () => {
    const target = currentViewEmp.role === "employee"
      ? currentViewEmp
      : (employees.find((e) => e.role === "employee" || e.id === "emp-bdi-001") || currentViewEmp);

    if (!confirm(`Supervisor Confirmation: Clear all pipeline deals for ${target.name} (${target.employeeId}) and reset pipeline value to LKR 0?`)) {
      return;
    }
    lastLocalActionRef.current = Date.now();
    const updated = employees.map((emp) => {
      if (emp.id === target.id) {
        return { ...emp, leads: [] };
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [target.id]);
    showToast(`Supervisor cleared all pipeline deals for ${target.name}.`);
  };

  // Supervisor Comprehensive Reset Modal Action
  const handleSupervisorResetSubmit = (e?: React.FormEvent, forceFullReset = false) => {
    if (e && e.preventDefault) e.preventDefault();
    lastLocalActionRef.current = Date.now();

    const targetInternId = resetTargetEmpId || (currentViewEmp.role === "employee" ? currentViewEmp.id : "emp-bdi-001");
    const targetInternObj =
      employees.find((emp) => emp.id === targetInternId) ||
      employees.find((emp) => emp.role === "employee") ||
      employees.find((emp) => emp.id === "emp-bdi-001") ||
      currentViewEmp;

    const doKpis = forceFullReset || resetOptionKpis;
    const doPipeline = forceFullReset || resetOptionPipeline;
    const doChecklist = forceFullReset || resetOptionChecklist;

    const updated = employees.map((emp) => {
      if (emp.id === targetInternObj.id) {
        let nextEmp = { ...emp };

        if (doKpis) {
          let hasLeadsKpi = false;
          let hasDemosKpi = false;
          const nextKpis = (emp.kpis || []).map((k) => {
            if (k.id === "kpi-bdi-1") {
              hasLeadsKpi = true;
              const tgt = resetLeadsTarget > 0 ? resetLeadsTarget : k.target;
              return {
                ...k,
                target: tgt,
                current: 0,
                status: "needs_attention" as const,
                notes: `Sprint reset to 0 / ${tgt} target by supervisor ${session?.employee?.name || "Supervisor"} on ${new Date().toLocaleDateString()}.`,
              };
            }
            if (k.id === "kpi-bdi-2") {
              hasDemosKpi = true;
              const tgt = resetDemosTarget > 0 ? resetDemosTarget : k.target;
              return {
                ...k,
                target: tgt,
                current: 0,
                status: "needs_attention" as const,
                notes: `Sprint reset to 0 / ${tgt} target by supervisor ${session?.employee?.name || "Supervisor"} on ${new Date().toLocaleDateString()}.`,
              };
            }
            if (forceFullReset && k.id === "kpi-bdi-4") {
              return {
                ...k,
                current: 0,
                status: "needs_attention" as const,
                notes: `Sprint metrics reset to 0 by supervisor ${session?.employee?.name || "Supervisor"} on ${new Date().toLocaleDateString()}.`,
              };
            }
            return k;
          });

          if (!hasLeadsKpi) {
            nextKpis.push({
              id: "kpi-bdi-1",
              title: "Monthly Leads Logged",
              target: resetLeadsTarget > 0 ? resetLeadsTarget : 45,
              current: 0,
              unit: "Qualified Leads",
              weight: 25,
              period: "Monthly (Q4 2026)",
              status: "needs_attention",
              notes: `Sprint initialized by supervisor on ${new Date().toLocaleDateString()}.`,
            });
          }
          if (!hasDemosKpi) {
            nextKpis.push({
              id: "kpi-bdi-2",
              title: "Discovery Demos Scheduled",
              target: resetDemosTarget > 0 ? resetDemosTarget : 16,
              current: 0,
              unit: "Discovery Demos",
              weight: 25,
              period: "Monthly (Q4 2026)",
              status: "needs_attention",
              notes: `Sprint initialized by supervisor on ${new Date().toLocaleDateString()}.`,
            });
          }
          nextEmp.kpis = nextKpis;
        }

        if (doPipeline) {
          nextEmp.leads = [];
        }

        if (doChecklist) {
          nextEmp.checklist = (emp.checklist || []).map((c) => ({
            ...c,
            completed: false,
          }));
        }

        return nextEmp;
      }
      return emp;
    });

    setEmployees(updated);
    saveStoredEmployees(updated, [targetInternObj.id]);
    setShowResetInternModal(false);
    showToast(`Supervisor successfully reset sprint data for ${targetInternObj.name} (${targetInternObj.employeeId}).`);
  };

  // Filtered employees in Admin/Supervisor table
  const filteredEmployees = employees.filter((emp) => {
    if (session?.role === "supervisor" && emp.role === "admin") {
      return false;
    }
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || emp.role === filterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className={session ? "ems-app-container pb-10" : "ems-app-container min-h-screen bg-[#F7F6F3]"}>
      {/* ── Toast Notification ── */}
      {toastMessage && (
        <div className="ems-toast-banner" role="alert">
          <CheckCircle2 size={16} className="text-emerald" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Top Header Bar (Only shown when authenticated) ── */}
      {session && (
        <header className="ems-top-bar">
          <div className="site-width ems-top-bar-inner">
            <div className="ems-top-brand">
              <Link href="/" className="ems-brand-link">
                <span className="ems-brand-tag">Creativex EMS</span>
              </Link>
              <span className="ems-bar-divider" />
              <span className="ems-system-title">Enterprise Employee Management System</span>
            </div>

            <div className="ems-top-controls">
              <div className="ems-hq-clock">
                <span>Colombo HQ · IST 09:00–18:00</span>
              </div>

              <div className="ems-session-pill">
                <button
                  type="button"
                  onClick={() => setShowProfileDrawer(true)}
                  className="flex items-center gap-2 rounded-md px-2 py-1 hover:bg-white/10 transition-colors cursor-pointer"
                  title="Open HR Profile & Governance Dossier"
                >
                  <span className={`ems-role-tag role-${session.role}`}>
                    {session.role === "employee" ? "INTERN" : session.role.toUpperCase()}
                  </span>
                  <span className="ems-user-name">{session.employee?.name || "Employee"}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white/55 border border-white/15 rounded px-1.5 py-0.5">
                    Profile
                  </span>
                </button>
                <button type="button" onClick={handleLogout} className="ems-btn-logout" title="Sign Out">
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* ── MAIN CONTENT AREA ── */}
      <main className={session ? "site-width ems-main-content" : "flex-1 relative overflow-hidden bg-[#F7F6F3] min-h-screen flex flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-8 lg:px-8"}>
        {!session ? (
          /* ─────────────────────────────────────────────────────────────
             1. SECURE LOGIN SCREEN (EXECUTIVE SPLIT LIGHT STUDIO)
          ───────────────────────────────────────────────────────────── */
          <>
            {/* Proper Top-Left Back to Home Button (Fixed/Corner on Desktop, Inline Above Card on Mobile) */}
            <div className="relative z-20 w-full max-w-[980px] xl:max-w-[1040px] lg:static">
              <div className="mb-3 lg:mb-0 lg:fixed lg:top-6 lg:left-6 z-30">
                <Link
                  href="/"
                  style={{ color: "#151515" }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#151515]/14 bg-white/95 backdrop-blur-xs px-4 py-2 text-xs font-semibold shadow-sm hover:border-[#FF4B23] hover:!text-[#FF4B23] transition-all"
                >
                  <ChevronLeft size={14} className="text-[#FF4B23]" aria-hidden="true" />
                  <span>Back to Creativex Home</span>
                </Link>
              </div>
            </div>

            <div className="relative z-10 w-full max-w-[980px] xl:max-w-[1040px]">
              <div className="w-full rounded-2xl sm:rounded-[28px] bg-white border border-[#151515]/[0.08] shadow-[0_32px_90px_-24px_rgba(21,21,21,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Mobile / Tablet Top HQ Banner (< lg) */}
                <div className="lg:hidden relative h-28 sm:h-40 w-full overflow-hidden bg-[#151515]">
                  <img
                    src="/images/ems-hq-building.jpg"
                    alt="Creativex Technology Headquarters"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/75 to-transparent"
                  />
                </div>

                {/* Left Panel: Clean Form */}
                <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-white relative z-10">
                  <div>
                    <div className="flex justify-center items-center h-16 sm:h-20 overflow-hidden mb-5 sm:mb-6">
                      <img
                        src="/brand/creativex-wordmark.webp"
                        alt="Creativex Technology"
                        width={900}
                        height={675}
                        className="w-[290px] sm:w-[350px] h-auto max-w-none shrink-0 object-contain select-none"
                      />
                    </div>

                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-7 h-[2px] bg-[#FF4B23] rounded-full" aria-hidden="true" />
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#151515]/55">
                      Employee Portal (EMS)
                    </span>
                  </div>

                  <h1 className="text-[1.85rem] sm:text-[2.15rem] font-extrabold tracking-[-0.03em] leading-tight text-[#151515] m-0">
                    Employee Sign In
                  </h1>
                  <p className="text-[14.5px] text-[#151515]/60 mt-1.5 mb-6">
                    Access your CreativeX EMS account.
                  </p>

                  {loginError && (
                    <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/25 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      <AlertCircle size={15} className="shrink-0 text-red-600" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                    <div>
                      <label htmlFor="ems-email" className="sr-only">Work Email Address</label>
                      <div className="flex items-center gap-3 rounded-xl border border-[#151515]/14 bg-[#FAF9F7] px-3.5 py-3 transition-all focus-within:border-[#FF4B23] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF4B23]/12">
                        <Mail size={17} className="text-[#151515]/45 shrink-0" aria-hidden="true" />
                        <input
                          id="ems-email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="Enter your work email"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          className="w-full bg-transparent text-sm text-[#151515] placeholder:text-[#151515]/40 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ems-pwd" className="sr-only">Password</label>
                      <div className="flex items-center gap-3 rounded-xl border border-[#151515]/14 bg-[#FAF9F7] px-3.5 py-3 transition-all focus-within:border-[#FF4B23] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#FF4B23]/12">
                        <Lock size={17} className="text-[#151515]/45 shrink-0" aria-hidden="true" />
                        <input
                          id="ems-pwd"
                          type={showLoginPassword ? "text" : "password"}
                          required
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          className="w-full bg-transparent text-sm text-[#151515] placeholder:text-[#151515]/40 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword((prev) => !prev)}
                          className="text-[#151515]/45 hover:text-[#151515] transition-colors shrink-0 p-0.5"
                          aria-label={showLoginPassword ? "Hide password" : "Show password"}
                        >
                          {showLoginPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-0.5 pb-1 text-xs">
                      <label className="inline-flex items-center gap-2 text-[#151515]/75 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-4 w-4 rounded border-[#151515]/25 accent-[#FF4B23] cursor-pointer"
                        />
                        <span>Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          showToast("Contact your Supervisor or HR (info@creativexlab.online) to reset your EMS password.")
                        }
                        className="font-semibold text-[#FF4B23] hover:text-[#e03d18] transition-colors cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a36] hover:bg-[#e84a27] disabled:opacity-60 text-white font-semibold text-sm py-3.5 px-6 shadow-xs transition-colors cursor-pointer"
                    >
                      <span>{isSubmitting ? "Authenticating..." : "Sign In to Employee Portal"}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </form>
                </div>

                {/* Bottom 3-Feature Strip */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-5 sm:pt-6 mt-6 border-t border-[#151515]/10">
                  <div className="flex flex-col sm:flex-row items-start gap-1.5 sm:gap-2">
                    <Layers size={15} className="text-[#FF4B23] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <strong className="block text-[11px] sm:text-xs font-bold text-[#151515] leading-tight">Workspace</strong>
                      <span className="block text-[9.5px] sm:text-[10.5px] text-[#151515]/55 leading-snug">Tasks &amp; updates</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start gap-1.5 sm:gap-2">
                    <BarChart3 size={15} className="text-[#FF4B23] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <strong className="block text-[11px] sm:text-xs font-bold text-[#151515] leading-tight">KPI Reviews</strong>
                      <span className="block text-[9.5px] sm:text-[10.5px] text-[#151515]/55 leading-snug">Performance</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start gap-1.5 sm:gap-2">
                    <Calendar size={15} className="text-[#FF4B23] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <strong className="block text-[11px] sm:text-xs font-bold text-[#151515] leading-tight">Attendance</strong>
                      <span className="block text-[9.5px] sm:text-[10.5px] text-[#151515]/55 leading-snug">Clock-in &amp; EOD</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel: Curved CreativeX HQ Architectural Visual */}
              <div className="hidden lg:block lg:col-span-6 relative min-h-[540px] overflow-hidden bg-[#151515]">
                <img
                  src="/images/ems-hq-building.jpg"
                  alt="Creativex Technology Headquarters"
                  className="h-full w-full object-cover object-center"
                />
                {/* Soft white curved sweep blending left form into right architectural panel */}
                <svg
                  viewBox="0 0 120 600"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-px h-full w-24 text-white"
                >
                  <path
                    d="M0 0H74C38 140 24 310 58 465C72 525 90 565 104 600H0V0Z"
                    fill="currentColor"
                  />
                </svg>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white/75 via-white/20 to-transparent"
                />
              </div>
              </div>
            </div>
          </>
        ) : (
          /* ─────────────────────────────────────────────────────────────
             2. LOGGED-IN EMS PORTAL & DASHBOARD
          ───────────────────────────────────────────────────────────── */
          <div className="ems-portal-dashboard">
            {/* Top Employee Profile Selector (for Supervisors & Admin) */}
            {isSupervisor && (
              <div className="ems-dashboard-header ems-dashboard-header-compact">
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedEmpId("emp-sup-001");
                      setActiveTab("profile");
                    }}
                    className={`ems-subnav-btn ${selectedEmpId === "emp-sup-001" && activeTab === "profile" ? "active" : ""}`}
                    title="Open Supervisor Profile & Intern Approvals Center"
                  >
                    <ShieldCheck size={14} className={totalPendingSupervisorApprovals > 0 ? "text-[#ff5a36]" : "text-[#71717a]"} />
                    <span>Supervisor Approvals</span>
                    {totalPendingSupervisorApprovals > 0 ? (
                      <span className="ems-count-pill">
                        {totalPendingSupervisorApprovals} Pending
                      </span>
                    ) : (
                      <span className="ems-count-pill">0</span>
                    )}
                  </button>

                  <div className="ems-employee-picker">
                    <label htmlFor="emp-select">Viewing Profile:</label>
                    <select
                      id="emp-select"
                      value={selectedEmpId}
                      onChange={(e) => setSelectedEmpId(e.target.value)}
                      className="ems-select-styled"
                    >
                      {viewableEmployees.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.employeeId} — {emp.name} ({emp.designation})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Tabs */}
            <div className="ems-nav-tabs-bar" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "profile"}
                className={`ems-tab-btn ${activeTab === "profile" ? "active" : ""}`}
                onClick={() => setActiveTab("profile")}
              >
                <Briefcase size={15} />
                <span>Employee Profile &amp; Role</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "kpi"}
                className={`ems-tab-btn ${activeTab === "kpi" ? "active" : ""}`}
                onClick={() => setActiveTab("kpi")}
                title={isSupervisor ? "Supervisor KPI Scoreboard" : "My Performance & KPI Scoreboard"}
              >
                <Target size={15} />
                <span>{isSupervisor ? "Supervisor KPI Scoreboard" : "My KPI Scoreboard"}</span>
                <span className="ems-tab-pill">{currentViewEmp.kpis.length} KPIs</span>
              </button>

              {isAdmin && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "admin"}
                  className={`ems-tab-btn ${activeTab === "admin" ? "active" : ""}`}
                  onClick={() => setActiveTab("admin")}
                >
                  <ShieldCheck size={15} />
                  <span>Admin Access Management</span>
                  <span className="ems-tab-pill pill-orange">{employees.length} Staff</span>
                </button>
              )}

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "attendance"}
                className={`ems-tab-btn ${activeTab === "attendance" ? "active" : ""}`}
                onClick={() => setActiveTab("attendance")}
              >
                <Calendar size={15} />
                <span>Work Schedule &amp; Activity</span>
                <span className="ems-tab-pill">
                  {todayAttendance ? (isCurrentlyClockedIn ? "Active" : "Logged") : "48h / Wk"}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                disabled
                aria-disabled="true"
                className="ems-tab-btn opacity-50 cursor-not-allowed pointer-events-none select-none"
                title="Creative Team (Access Disabled)"
              >
                <Users size={15} />
                <span>Creative Team</span>
              </button>
            </div>

            {/* ─────────────────────────────────────────────────────────────
                TAB 1: EMPLOYEE PROFILE DOSSIER (FIRST: BD INTERN)
            ───────────────────────────────────────────────────────────── */}
            {activeTab === "profile" && (
              <div className="ems-profile-view">
                {/* ── 24-Hour Live System Clock & Remote Attendance Punch ── */}
                <div className="ems-clock24-strip">
                  <div className="ems-clock24-left">
                    <Clock size={18} className="text-[#ff5a36]" />
                    <div className="ems-clock24-display">
                      <span className="ems-clock24-time tabular-nums" suppressHydrationWarning>{liveClock24}</span>
                      <span className="ems-clock24-zone">UTC+05:30 · Colombo</span>
                    </div>
                    <div className="ems-clock24-sep" />
                    <div className="ems-clock24-date">
                      <span suppressHydrationWarning>{liveDateFormatted}</span>
                    </div>
                  </div>

                  <div className="ems-clock24-right">
                    {session?.role === "employee" && (() => {
                      const effSelf = liveActivityTelemetry
                        ? computeEffectiveActivityStatus(
                            liveActivityTelemetry,
                            currentClock.getTime()
                          )
                        : null;
                      const isClosedSelf =
                        liveActivityTelemetry?.trackingState === "closed" ||
                        effSelf?.status === "closed";

                      if (isSessionEmployeeClockedIn && liveActivityTelemetry && effSelf) {
                        const statusPillClass =
                          effSelf.status === "active"
                            ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30"
                            : effSelf.status === "idle"
                              ? "bg-red-500/10 text-red-700 border-red-500/30"
                              : "bg-amber-500/10 text-amber-700 border-amber-500/30";
                        return (
                          <div className="flex items-center gap-2 mr-1">
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border flex items-center gap-1.5 tabular-nums ${statusPillClass}`}
                              title="Live WFH Browser Interaction & Activity Tracker"
                            >
                              <Activity size={12} />
                              <span>
                                {effSelf.status === "active"
                                  ? `Active · ${formatDurationCompact(liveActivityTelemetry.activeSecondsToday)}`
                                  : effSelf.status === "idle"
                                    ? `Idle · ${formatDurationCompact(effSelf.liveIdleSeconds)}`
                                    : `Away · ${formatDurationCompact(liveActivityTelemetry.activeSecondsToday)}`}
                              </span>
                            </span>
                            {notifPermission === "default" && (
                              <button
                                type="button"
                                onClick={handleRequestDesktopNotifications}
                                className="text-[11px] font-medium px-2 py-1 rounded-md bg-white border border-[#e6e1d5] text-[#57564f] hover:text-[#17181a] flex items-center gap-1"
                                title="Enable browser desktop popup alerts for inactivity notifications"
                              >
                                <Bell size={11} />
                                <span>Enable Alerts</span>
                              </button>
                            )}
                          </div>
                        );
                      }

                      if (isClosedSelf && effSelf) {
                        return (
                          <span
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-md border bg-emerald-500/10 text-emerald-700 border-emerald-500/30 flex items-center gap-1.5 mr-1 tabular-nums"
                            title="Shift closed & final WFH telemetry synced to supervisor"
                          >
                            <CheckCircle2 size={12} />
                            <span>Shift Closed · Synced ({effSelf.productivityPct}%)</span>
                          </span>
                        );
                      }

                      return (
                        <span
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md border bg-white border-[#e6e1d5] text-[#57564f] flex items-center gap-1.5 mr-1"
                          title="Activity monitoring begins automatically when you Clock IN"
                        >
                          <Clock size={12} />
                          <span>Telemetry Standby · Clock IN to Track</span>
                        </span>
                      );
                    })()}
                    {!isCurrentlyClockedIn ? (
                      <button
                        type="button"
                        onClick={handleRemoteClockIn}
                        disabled={!isClockInWindowOpen}
                        aria-disabled={!isClockInWindowOpen}
                        className={`ems-remote-punch-btn clock-in ${
                          !isClockInWindowOpen
                            ? "!bg-[#d4d4d8] !border-[#d4d4d8] !text-[#71717a] !cursor-not-allowed !shadow-none"
                            : ""
                        }`}
                        title={
                          isClockInWindowOpen
                            ? `Mark remote attendance: Clock IN (${CLOCK_IN_WINDOW_LABEL} Colombo time)`
                            : `Clock-IN is disabled outside ${CLOCK_IN_WINDOW_LABEL} (Colombo time)`
                        }
                      >
                        {isClockInWindowOpen ? <LogIn size={13} /> : <Lock size={13} />}
                        <span suppressHydrationWarning>
                          {isClockInWindowOpen
                            ? "Remote Clock IN"
                            : "Remote Clock IN (09:00–09:15 AM)"}
                        </span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="ems-shift-badge-active tabular-nums">
                          <span>
                            Remote Active · In: {todayAttendance?.checkIn} ·{" "}
                            {formatExactShiftDuration(
                              computeAttendanceWorkedSeconds(todayAttendance, currentClock.getTime())
                            )}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={handleRemoteClockOut}
                          className="ems-remote-punch-btn clock-out"
                          title="Mark remote attendance: Clock OUT"
                        >
                          <LogOut size={13} />
                          <span>Remote Clock OUT</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* ─────────────────────────────────────────────────────────────
                   SUPERVISOR MANAGEMENT WORKSPACE & INTERN APPROVAL CENTER
                ───────────────────────────────────────────────────────────── */}
                {(currentViewEmp.role === "supervisor" || currentViewEmp.role === "admin") && (
                  <div className="ems-supervisor-workspace">
                    {/* 1. Quick Stats Strip */}
                    <div className="ems-bdi-quickstats-strip">
                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-orange">
                          <TrendingUp size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <span className="ems-stat-label">Supervised Team Pipeline</span>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">LKR 16.2M</strong>
                            <span className="ems-stat-target">/ 15M Target</span>
                            <span className="ems-stat-pct text-emerald">108%</span>
                          </div>
                          <div className="ems-stat-progressbar">
                            <div className="ems-bar-fill" style={{ width: "100%" }} />
                          </div>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-purple">
                          <Users size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <span className="ems-stat-label">Supervised Direct Reports</span>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">1 Active Intern</strong>
                            <span className="ems-stat-target">B2B Sales</span>
                          </div>
                          <span className="text-[11px] text-[#71717a] mt-1 block">Ikram Lantra (CX-EMP-041)</span>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-blue">
                          <ShieldAlert size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <div className="ems-card-header-row">
                            <span className="ems-stat-label">Intern Sign-Offs Pending</span>
                            {totalPendingSupervisorApprovals > 0 && (
                              <span className="ems-badge-pending-count">
                                {totalPendingSupervisorApprovals} Action{totalPendingSupervisorApprovals === 1 ? "" : "s"}
                              </span>
                            )}
                          </div>
                          <div className="ems-stat-val-row">
                            <strong className={`ems-stat-val tabular-nums ${totalPendingSupervisorApprovals > 0 ? "text-amber-400" : "text-emerald"}`}>
                              {totalPendingSupervisorApprovals}
                            </strong>
                            <span className="ems-stat-target">
                              {totalPendingSupervisorApprovals === 0 ? "All requests cleared" : "Requires Authorization"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-emerald">
                          <Award size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <span className="ems-stat-label">Pitch Closing Benchmark</span>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">28.5%</strong>
                            <span className="ems-stat-target">/ 25% Target</span>
                            <span className="ems-stat-pct text-emerald">+3.5%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 1b. Supervisor WFH Browser Activity & Inactivity Monitor */}
                    {supervisedEmployees.length > 0 && (() => {
                      const nowMs = currentClock.getTime();
                      const todayKey = formatColomboDateIso(currentClock);
                      const supervisedTelemetry = supervisedEmployees.map((emp) => {
                        const tel = emp.activityTelemetry?.date === todayKey ? emp.activityTelemetry : undefined;
                        const eff = computeEffectiveActivityStatus(tel, nowMs);
                        return { emp, tel, eff };
                      });
                      const inactiveAlertEntries = supervisedTelemetry.filter(
                        (item) => item.eff.status === "idle" || item.eff.status === "away"
                      );

                      return (
                        <div className="space-y-4">
                          {inactiveAlertEntries.length > 0 && (
                            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="flex items-start gap-2.5">
                                <BellRing size={17} className="text-amber-700 shrink-0 mt-0.5" />
                                <div className="space-y-0.5">
                                  <div className="text-xs font-bold text-amber-950">
                                    WFH Inactivity Notice — Immediate Supervisor Visibility
                                  </div>
                                  <p className="text-[11.5px] text-amber-900 m-0">
                                    {inactiveAlertEntries
                                      .map(({ emp, eff }) =>
                                        eff.status === "idle"
                                          ? `${emp.name} (${emp.employeeId}) has had no browser interaction for ${formatDurationCompact(eff.liveIdleSeconds)}`
                                          : `${emp.name} (${emp.employeeId}) switched away from the portal tab (${formatDurationCompact(eff.liveIdleSeconds)} since last interaction)`
                                      )
                                      .join(" · ")}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedEmpId(inactiveAlertEntries[0].emp.id);
                                  setActiveTab("attendance");
                                }}
                                className="ems-btn-secondary py-1.5 px-3 text-xs shrink-0"
                              >
                                Inspect Activity Log &rarr;
                              </button>
                            </div>
                          )}

                          <div className="ems-card">
                            <div className="ems-pipeline-header">
                              <div className="ems-pipeline-header-info">
                                <span className="ems-section-kicker">Supervisor Presence Telemetry</span>
                                <div className="flex items-center gap-2 flex-wrap mt-0.5">
                                  <Monitor size={16} className="text-[#ff5a36]" />
                                  <h3 className="ems-subview-title">
                                    Remote / WFH Browser Activity &amp; Productivity Monitor
                                  </h3>
                                  <span className="ems-count-pill">Live Telemetry</span>
                                </div>
                                <p className="ems-subview-desc">
                                  Tracks logged-in browser interaction, active browsing time, idle alerts (5m+ threshold), and WFH focus ratio for assigned staff.
                                </p>
                              </div>
                              {notifPermission === "default" ? (
                                <button
                                  type="button"
                                  onClick={handleRequestDesktopNotifications}
                                  className="ems-btn-secondary py-1.5 px-3 text-xs"
                                >
                                  <Bell size={13} />
                                  <span>Enable Desktop Alerts</span>
                                </button>
                              ) : notifPermission === "granted" ? (
                                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border bg-emerald-500/10 text-emerald-700 border-emerald-500/30 flex items-center gap-1.5">
                                  <Bell size={12} />
                                  <span>Desktop Alerts Active</span>
                                </span>
                              ) : null}
                            </div>

                            <div className="space-y-3 mt-3">
                              {supervisedTelemetry.map(({ emp, tel, eff }) => {
                                const activeSec = tel?.activeSecondsToday ?? 0;
                                const idleSec = tel?.idleSecondsToday ?? 0;
                                const tabHiddenSec = tel?.tabHiddenSecondsToday ?? 0;
                                const awayBarSec = Math.min(idleSec, tabHiddenSec);
                                const pureIdleBarSec = Math.max(0, idleSec - awayBarSec);
                                const totalBarSec = activeSec + awayBarSec + pureIdleBarSec;
                                const activePct =
                                  totalBarSec > 0 ? Math.round((activeSec / totalBarSec) * 100) : 0;
                                const awayPct =
                                  totalBarSec > 0 ? Math.round((awayBarSec / totalBarSec) * 100) : 0;
                                const pureIdlePct =
                                  totalBarSec > 0 ? Math.max(0, 100 - activePct - awayPct) : 0;
                                const todayIncidents = (tel?.recentIdleEvents || []).filter(
                                  (ev) => ev.date === todayKey
                                );

                                const badgeStyle =
                                  eff.status === "active" || eff.status === "closed"
                                    ? "bg-emerald-500/15 text-emerald-700 border-emerald-500/30"
                                    : eff.status === "idle"
                                      ? "bg-red-500/15 text-red-700 border-red-500/30"
                                      : eff.status === "away"
                                        ? "bg-amber-500/15 text-amber-800 border-amber-500/30"
                                        : "bg-[#f4f4f5] text-[#57564f] border-[#d4d4d8]";

                                const dotStyle =
                                  eff.status === "active"
                                    ? "bg-emerald-600 animate-pulse"
                                    : eff.status === "closed"
                                      ? "bg-emerald-600"
                                      : eff.status === "idle"
                                        ? "bg-red-600 animate-pulse"
                                        : eff.status === "away"
                                          ? "bg-amber-600"
                                          : "bg-[#71717a]";

                                const badgeLabel =
                                  eff.status === "active"
                                    ? "Active Now"
                                    : eff.status === "closed"
                                      ? `Shift Closed · Synced${tel?.shiftCheckedOutAt ? ` · Out ${formatActivityTime(tel.shiftCheckedOutAt)}` : ""}`
                                      : eff.status === "idle"
                                        ? `Idle · ${formatDurationCompact(eff.liveIdleSeconds)}`
                                        : eff.status === "away"
                                          ? "Away (Tab Hidden)"
                                          : !tel
                                            ? "Awaiting Clock-IN"
                                            : "Offline";

                                const focusTierLabel = !tel
                                  ? "Standby"
                                  : eff.productivityPct >= 85
                                    ? "Optimal"
                                    : eff.productivityPct >= 65
                                      ? "Moderate"
                                      : "Needs Attention";
                                const focusTierClass = !tel
                                  ? "bg-[#f4f4f5] text-[#57564f] border-[#d4d4d8]"
                                  : eff.productivityPct >= 85
                                    ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30"
                                    : eff.productivityPct >= 65
                                      ? "bg-amber-500/10 text-amber-800 border-amber-500/30"
                                      : "bg-red-500/10 text-red-700 border-red-500/30";

                                return (
                                  <div
                                    key={emp.id}
                                    className="p-4 rounded-xl bg-[#faf8f3] border border-[#e6e1d5] space-y-3"
                                  >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                      <div className="flex items-center gap-2.5 flex-wrap">
                                        <strong className="text-sm font-bold text-[#17181a]">
                                          {emp.name}
                                        </strong>
                                        <span className="text-xs text-[#57564f] font-mono">
                                          {emp.employeeId}
                                        </span>
                                        <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#e6e1d5] text-[#57564f]">
                                          {tel?.workMode || "Remote"}
                                        </span>
                                        <span
                                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${focusTierClass}`}
                                        >
                                          {focusTierLabel}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border tabular-nums inline-flex items-center gap-1.5 ${badgeStyle}`}
                                        >
                                          <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
                                          <span>{badgeLabel}</span>
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setSelectedEmpId(emp.id);
                                            setActiveTab("attendance");
                                          }}
                                          className="ems-btn-secondary py-1 px-2.5 text-[11px]"
                                        >
                                          Full Log
                                        </button>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                      <div className="p-2.5 rounded-lg bg-white border border-[#e6e1d5]">
                                        <div className="text-[10.5px] uppercase tracking-wider text-[#71717a] font-semibold">
                                          Active Browsing
                                        </div>
                                        <div className="text-sm font-bold text-[#17181a] tabular-nums mt-0.5">
                                          {formatDurationCompact(activeSec)}
                                        </div>
                                      </div>
                                      <div className="p-2.5 rounded-lg bg-white border border-[#e6e1d5]">
                                        <div className="text-[10.5px] uppercase tracking-wider text-[#71717a] font-semibold">
                                          Idle / Inactive
                                        </div>
                                        <div className="text-sm font-bold text-[#17181a] tabular-nums mt-0.5">
                                          {formatDurationCompact(idleSec)}
                                          {tel && tel.idleAlertsCount > 0 ? (
                                            <span className="text-[11px] font-normal text-amber-700 ml-1">
                                              ({tel.idleAlertsCount} alert{tel.idleAlertsCount === 1 ? "" : "s"})
                                            </span>
                                          ) : null}
                                        </div>
                                      </div>
                                      <div className="p-2.5 rounded-lg bg-white border border-[#e6e1d5]">
                                        <div className="text-[10.5px] uppercase tracking-wider text-[#71717a] font-semibold">
                                          WFH Productivity
                                        </div>
                                        <div className="text-sm font-bold text-[#17181a] tabular-nums mt-0.5">
                                          {tel ? `${eff.productivityPct}% Focus` : "No Session"}
                                        </div>
                                      </div>
                                      <div className="p-2.5 rounded-lg bg-white border border-[#e6e1d5]">
                                        <div className="text-[10.5px] uppercase tracking-wider text-[#71717a] font-semibold">
                                          Last Interaction
                                        </div>
                                        <div className="text-sm font-bold text-[#17181a] tabular-nums mt-0.5">
                                          {formatActivityTime(tel?.lastInteractionAt)}
                                        </div>
                                      </div>
                                    </div>

                                    {tel && (
                                      <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57564f]">
                                          <span className="font-medium">Active / Away / Idle Breakdown</span>
                                          <span className="tabular-nums">
                                            {tel.interactionCountToday.toLocaleString()} interactions · Session start {formatActivityTime(tel.sessionStartedAt)}
                                          </span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-[#e6e1d5] overflow-hidden flex">
                                          {totalBarSec > 0 && (
                                            <>
                                              <div
                                                className="h-full bg-[#15803d] transition-all"
                                                style={{ width: `${activePct}%` }}
                                              />
                                              <div
                                                className="h-full bg-[#d97706] transition-all"
                                                style={{ width: `${awayPct}%` }}
                                              />
                                              <div
                                                className="h-full bg-[#dc2626] transition-all"
                                                style={{ width: `${pureIdlePct}%` }}
                                              />
                                            </>
                                          )}
                                        </div>
                                        <div className="flex flex-wrap items-center gap-4 text-[10.5px] text-[#57564f] tabular-nums">
                                          <span className="inline-flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                                            Active: <strong className="text-[#17181a]">{formatDurationCompact(activeSec)}</strong>
                                          </span>
                                          <span className="inline-flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-[#d97706]" />
                                            Tab Away: <strong className="text-[#17181a]">{formatDurationCompact(awayBarSec)}</strong>
                                          </span>
                                          <span className="inline-flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-[#dc2626]" />
                                            Pure Idle: <strong className="text-[#17181a]">{formatDurationCompact(pureIdleBarSec)}</strong>
                                          </span>
                                        </div>
                                      </div>
                                    )}

                                    {todayIncidents.length > 0 ? (
                                      <div className="pt-2 border-t border-[#e6e1d5] space-y-1.5">
                                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#57564f]">
                                          Today&apos;s Inactivity Incident Log ({todayIncidents.length})
                                        </div>
                                        <div className="space-y-1">
                                          {todayIncidents.slice(0, 5).map((ev) => (
                                            <div
                                              key={ev.id}
                                              className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] bg-white px-2.5 py-1.5 rounded border border-[#e6e1d5]"
                                            >
                                              <div className="flex items-center gap-2">
                                                <span
                                                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                                                    ev.endedAt
                                                      ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30"
                                                      : "bg-red-500/10 text-red-700 border-red-500/30"
                                                  }`}
                                                >
                                                  {ev.endedAt ? "Resumed" : "Ongoing"}
                                                </span>
                                                <span className="font-mono text-[#17181a]">
                                                  {formatActivityTime(ev.startedAt)} &rarr;{" "}
                                                  {ev.endedAt ? formatActivityTime(ev.endedAt) : "Ongoing"}
                                                </span>
                                              </div>
                                              <span className="text-[#57564f]">
                                                {ev.trigger === "tab_hidden" ? "Tab Away / Hidden" : "No Interaction (5m+)"} ·{" "}
                                                <strong className="text-[#17181a]">{formatDurationCompact(ev.durationSeconds)}</strong>
                                              </span>
                                              <span className="text-[#57564f]">
                                                {ev.reason
                                                  ? `Reason: ${ev.reason}`
                                                  : ev.acknowledgedByEmployee
                                                    ? "Acknowledged"
                                                    : "Pending Check-In"}
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="pt-2 border-t border-[#e6e1d5] flex items-center gap-2 text-[11.5px] text-emerald-800">
                                        <CheckCircle2 size={13} className="text-emerald-700 shrink-0" />
                                        <span>No inactivity alerts logged today</span>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* 2. Intern Sign-Off & Approvals Command Center */}
                    <div className="ems-supervisor-approvals-section">
                      <div className="ems-pipeline-header">
                        <div className="ems-pipeline-header-info">
                          <div className="flex items-center gap-2">
                            <h3 className="ems-subview-title">Intern Sign-Off &amp; Approvals Command Center</h3>
                            <span className="ems-count-pill">
                              {totalPendingSupervisorApprovals} Pending
                            </span>
                          </div>
                          <p className="ems-subview-desc">
                            Review and authorize daily EOD shift reports, Closed Won deals, proposed edits, and deletion requests submitted by supervised Business Development Interns.
                          </p>
                        </div>
                        <div className="ems-pipeline-header-actions">
                          <button
                            type="button"
                            onClick={() => {
                              const targetId = currentViewEmp.role === "employee"
                                ? currentViewEmp.id
                                : (employees.find((e) => e.role === "employee" || e.id === "emp-bdi-001")?.id || "emp-bdi-001");
                              setResetTargetEmpId(targetId);
                              setResetOptionKpis(true);
                              setResetOptionPipeline(true);
                              setResetOptionChecklist(true);
                              setShowResetInternModal(true);
                            }}
                            className="ems-btn-secondary"
                            title="Supervisor controls to reset sprint targets, leads or metrics"
                          >
                            <RotateCcw size={13} /> Reset Intern Sprint
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEmpId("emp-bdi-001");
                              setActiveTab("profile");
                            }}
                            className="ems-btn-primary"
                          >
                            <Users size={14} /> View Intern Profile
                          </button>
                        </div>
                      </div>

                      {totalPendingSupervisorApprovals === 0 ? (
                        <div className="ems-approvals-empty-card">
                          <CheckCircle2 size={36} className="text-emerald" />
                          <h4 className="text-white text-sm font-semibold mt-3 mb-1">All Intern Requests Cleared</h4>
                          <p className="text-xs text-[#a0a5a0] max-w-md text-center m-0">
                            There are no pending daily EOD shift reports, Closed Won deals, proposed edits, or deletion requests awaiting supervisor authorization. Any new intern submissions will appear here for review.
                          </p>
                        </div>
                      ) : (
                        <div className="ems-supervisor-approvals-grid">
                          {/* 1. Pending EOD Shift Reports */}
                          {allSupervisedPendingEodReports.map(({ report, employee }) => (
                            <div key={report.id} className="ems-supervisor-approval-card bg-white">
                              <div className="ems-approval-card-top">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="ems-sub-emp-chip">
                                    <Users size={12} className="text-[#a1a1aa]" />
                                    <strong>{employee.name}</strong> ({employee.employeeId})
                                  </span>
                                  <span className="ems-stage-badge stage-pending">
                                    EOD Shift Sign-Off Pending
                                  </span>
                                </div>
                                <div className="ems-lead-value-badge font-mono text-xs text-[#3f3f46]">
                                  {report.deliverablesCount} Deliverables
                                </div>
                              </div>

                              <div className="ems-approval-card-details">
                                <div className="ems-approval-detail-row">
                                  <strong className="text-white text-sm">Shift Operations Handover ({report.date})</strong>
                                  <span className="text-xs text-[#a1a1aa]">Submitted at {report.submittedAt} · Supervisor: {employee.supervisorName}</span>
                                </div>

                                <div className="mt-2 text-xs bg-[#faf8f3] p-3 rounded-lg border border-[#e6e1d5]">
                                  <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">Accomplishments &amp; Output</div>
                                  <p className="m-0 text-zinc-200 leading-relaxed">{report.accomplishments}</p>
                                  {report.blockers && (
                                    <div className="mt-2 pt-2 border-t border-white/5 text-[11.5px] text-amber-200/90">
                                      <strong className="text-amber-400 font-semibold">Blockers / Tomorrow Priority: </strong>
                                      {report.blockers}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Supervisor Authorization Action Buttons */}
                              <div className="ems-approval-action-buttons mt-3 pt-3 border-t border-zinc-800 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleSupervisorSignOffEodReport(employee.id, report.id)}
                                  className="ems-btn-approve-deal flex-1"
                                >
                                  <CheckCircle2 size={13} />
                                  <span>Sign-Off &amp; Authorize Shift</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedEmpId(employee.id);
                                    setActiveTab("profile");
                                    setSelectedTaskDate(report.date);
                                  }}
                                  className="ems-btn-reject-deal"
                                  title="Inspect intern daily workflow for this shift"
                                >
                                  <FileText size={13} />
                                  <span>Inspect Shift</span>
                                </button>
                              </div>
                            </div>
                          ))}

                          {/* 2. Pending Lead Deals, Edits, Deletions */}
                          {allSupervisedPendingApprovals.map(({ lead, employee }) => {
                            const isWon = lead.pendingRequestType === "won" || lead.stage === "Closed Won";
                            const isEdit = lead.pendingRequestType === "edit";
                            const isDelete = lead.pendingRequestType === "delete";
                            const dealLKR = parseDealValueToLKR(lead.dealValue);
                            const commission = Math.round(dealLKR * 0.10);

                            return (
                              <div key={lead.id} className="ems-supervisor-approval-card">
                                <div className="ems-approval-card-top">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="ems-sub-emp-chip">
                                      <Users size={12} className="text-[#a1a1aa]" />
                                      <strong>{employee.name}</strong> ({employee.employeeId})
                                    </span>
                                    <span className={`ems-stage-badge ${isDelete ? "stage-danger" : isEdit ? "stage-purple" : "stage-pending"}`}>
                                      {isDelete ? "Deletion Sign-Off" : isEdit ? "Proposed Edit Review" : "Closed Won Authorization"}
                                    </span>
                                  </div>
                                  <div className="ems-lead-value-badge tabular-nums">
                                    {lead.dealValue}
                                  </div>
                                </div>

                                <div className="ems-approval-card-details">
                                  <div className="ems-approval-detail-row">
                                    <strong className="text-white text-sm">{lead.clientName}</strong>
                                    <span className="text-xs text-[#a1a1aa]">{lead.contactPerson} · {lead.corridor} · {lead.channel}</span>
                                  </div>

                                  {isWon && (
                                    <div className="ems-approval-incentive-box">
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs text-zinc-300">10% Intern Incentive Commission:</span>
                                        <strong className="text-emerald font-mono text-sm">+{formatLKR(commission)}</strong>
                                      </div>
                                      <small className="text-[11px] text-zinc-400 block mt-0.5">
                                        Will be officially credited to {employee.name}&rsquo;s sprint bonus upon authorization.
                                      </small>
                                    </div>
                                  )}

                                  {isEdit && lead.pendingEditData && (
                                    <div className="ems-pending-edit-diff mt-2">
                                      <div className="text-[11.5px] text-zinc-300">
                                        <strong>Proposed Changes:</strong> Client: &ldquo;{lead.pendingEditData.clientName}&rdquo; · Value: <span className="text-emerald font-semibold">{lead.pendingEditData.dealValue}</span> · Region: {lead.pendingEditData.corridor} · Stage: {lead.pendingEditData.stage}
                                      </div>
                                      {lead.pendingEditData.notes && (
                                        <div className="text-[11px] text-zinc-400 italic mt-1">&ldquo;{lead.pendingEditData.notes}&rdquo;</div>
                                      )}
                                    </div>
                                  )}

                                  {lead.notes && (
                                    <p className="ems-lead-notes mt-2 text-xs text-zinc-400 italic bg-black/20 p-2 rounded">
                                      &ldquo;{lead.notes}&rdquo;
                                    </p>
                                  )}
                                </div>

                                {/* Supervisor Authorization Action Buttons */}
                                <div className="ems-approval-action-buttons mt-3 pt-3 border-t border-zinc-800">
                                  {isWon && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorApproveLead(lead.id, employee.id)}
                                        className="ems-btn-approve-deal flex-1"
                                      >
                                        <CheckCircle2 size={13} />
                                        <span>Approve &amp; Assign Commission</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorRejectLead(lead.id, employee.id)}
                                        className="ems-btn-reject-deal"
                                      >
                                        <RotateCcw size={13} />
                                        <span>Return to Proposal</span>
                                      </button>
                                    </>
                                  )}

                                  {isEdit && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorApproveEdit(lead.id, employee.id)}
                                        className="ems-btn-approve-deal flex-1"
                                      >
                                        <CheckCircle2 size={13} />
                                        <span>Approve &amp; Apply Edits</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorRejectEdit(lead.id, employee.id)}
                                        className="ems-btn-reject-deal"
                                      >
                                        <RotateCcw size={13} />
                                        <span>Reject Edits</span>
                                      </button>
                                    </>
                                  )}

                                  {isDelete && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorApproveDelete(lead.id, employee.id)}
                                        className="ems-btn-danger-approve flex-1"
                                      >
                                        <Trash2 size={13} />
                                        <span>Approve &amp; Delete Lead</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleSupervisorRejectDelete(lead.id, employee.id)}
                                        className="ems-btn-reject-deal"
                                      >
                                        <RotateCcw size={13} />
                                        <span>Reject / Keep Lead</span>
                                      </button>
                                    </>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* 2b. All Intern EOD Reports Archive (Signed-Off & Pending) */}
                      {(() => {
                        const allInternEods: Array<{ report: EodReportItem; employee: Employee }> =
                          employees.flatMap((emp) => (emp.eodReports || []).map((r) => ({ report: r, employee: emp })));

                        if (allInternEods.length === 0) return null;

                        return (
                          <div className="ems-eod-archive-box mt-4 pt-4 border-t border-white/10">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider flex items-center gap-1.5">
                                <FileText size={13} className="text-[#ff5a36]" />
                                All Intern Shift EOD Reports ({allInternEods.length})
                              </span>
                              <span className="text-[11px] text-[#71717a]">
                                Historical Handover Log
                              </span>
                            </div>

                            <div className="space-y-2">
                              {allInternEods.map(({ report, employee }) => {
                                const isPending = report.status === "pending_review";
                                return (
                                  <div
                                    key={report.id}
                                    className="p-3 rounded-lg bg-[#faf8f3] border border-[#e6e1d5] flex items-start justify-between gap-3 text-xs"
                                  >
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2">
                                        <strong className="text-white font-medium">{employee.name}</strong>
                                        <span className="text-zinc-500 font-mono text-[11px]">({employee.employeeId})</span>
                                        <span className="text-zinc-400">·</span>
                                        <span className="text-zinc-300 font-mono text-[11px]">{report.date}</span>
                                        <span
                                          className={`text-[10px] px-1.5 py-0.2 rounded border font-medium ${isPending
                                            ? "bg-[#f4f4f5] border-[#d4d4d8] text-[#111315]"
                                            : "bg-[#f4f4f5] border-[#d4d4d8] text-[#111315]"
                                            }`}
                                        >
                                          {isPending ? "Pending Review" : "Signed Off ✓"}
                                        </span>
                                      </div>
                                      <p className="m-0 text-zinc-300 leading-relaxed text-[11.5px]">{report.accomplishments}</p>
                                      {report.blockers && (
                                        <div className="text-[11px] text-amber-200/90 pt-0.5">
                                          <strong className="text-amber-400">Next Shift Focus: </strong>
                                          {report.blockers}
                                        </div>
                                      )}
                                      {!isPending && report.signedOffBy && (
                                        <div className="text-[10.5px] text-zinc-500">
                                          Authorized by {report.signedOffBy} {report.signedOffAt ? `· ${report.signedOffAt}` : ""}
                                        </div>
                                      )}
                                    </div>

                                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                                      <span className="font-mono text-[#111315] font-semibold bg-[#f4f4f5] px-2 py-0.5 rounded border border-[#e4e4e7] text-[11px]">
                                        {report.deliverablesCount} Tasks
                                      </span>
                                      {isPending && (
                                        <button
                                          type="button"
                                          onClick={() => handleSupervisorSignOffEodReport(employee.id, report.id)}
                                          className="ems-btn-primary py-1 px-2.5 text-[11px]"
                                        >
                                          <CheckCircle2 size={11} /> Sign-Off
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* 3. Supervised Team & Interns Quick Management Card */}
                    <div className="ems-supervised-team-card mt-6">
                      <div className="ems-pipeline-header">
                        <div className="ems-pipeline-header-info">
                          <h3 className="ems-subview-title">Supervised Direct Reports</h3>
                          <p className="ems-subview-desc">
                            Supervised Business Development Interns and sprint productivity overview.
                          </p>
                        </div>
                      </div>

                      <div className="ems-intern-card-summary">
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-3">
                            <div className="ems-avatar-box" style={{ width: 40, height: 40, minWidth: 40 }}>
                              <div className="ems-avatar-initials text-xs">IL</div>
                            </div>
                            <div>
                              <h4 className="text-white text-sm font-semibold m-0">Ikram Lantra</h4>
                              <p className="text-xs text-[#a1a1aa] m-0">
                                CX-EMP-041 · Business Development Intern (Probation) in 30 Days
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedEmpId("emp-bdi-001");
                                setActiveTab("profile");
                                setBdiSubTab("pipeline");
                              }}
                              className="ems-btn-secondary"
                            >
                              <Briefcase size={13} /> Inspect Pipeline
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowResetInternModal(true)}
                              className="ems-btn-secondary"
                            >
                              <RotateCcw size={13} /> Reset Sprint Data
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ─────────────────────────────────────────────────────────────
                   ENHANCED BDI WORKSPACE & OS EXPERIENCE (B2B Intern)
                ───────────────────────────────────────────────────────────── */}
                {currentViewEmp.role !== "supervisor" && (currentViewEmp.id === "emp-bdi-001" || currentViewEmp.department.includes("Business Development")) && (
                  <div className="ems-bdi-workspace">
                    {/* 1. Quick Stats Strip */}
                    <div className="ems-bdi-quickstats-strip">
                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-orange">
                          <Users size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <div className="ems-card-header-row">
                            <span className="ems-stat-label">Monthly Leads Logged</span>
                            {isSupervisor && (
                              <div className="ems-card-actions-group">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setKpiUpdateVal(leadsCurrent);
                                    setKpiUpdateTargetVal(leadsTarget);
                                    setShowUpdateKpiModal({
                                      kpi: kpiLeads || {
                                        id: "kpi-bdi-1",
                                        title: "Monthly Leads Logged",
                                        target: leadsTarget,
                                        current: leadsCurrent,
                                        unit: "Qualified Leads",
                                        weight: 25,
                                        status: "needs_attention",
                                      },
                                      empId: currentViewEmp.id,
                                    });
                                  }}
                                  className="ems-card-assign-btn"
                                  title="Supervisor: Assign Target & Progress"
                                >
                                  <SlidersHorizontal size={10} /> Assign
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleResetKpiToZero(kpiLeads?.id || "kpi-bdi-1", "Monthly Leads Logged")}
                                  className="ems-card-reset-btn"
                                  title="Supervisor: Reset count to 0"
                                >
                                  <RotateCcw size={10} /> Reset
                                </button>
                              </div>
                            )}
                          </div>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">{leadsCurrent}</strong>
                            <span className="ems-stat-target">/ {leadsTarget} Target</span>
                            <span className="ems-stat-pct text-emerald">{leadsPct}%</span>
                          </div>
                          <div className="ems-stat-progressbar">
                            <div className="ems-bar-fill" style={{ width: `${leadsPct}%` }} />
                          </div>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-purple">
                          <Calendar size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <div className="ems-card-header-row">
                            <span className="ems-stat-label">Discovery Demos Scheduled</span>
                            {isSupervisor && (
                              <div className="ems-card-actions-group">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setKpiUpdateVal(demosCurrent);
                                    setKpiUpdateTargetVal(demosTarget);
                                    setShowUpdateKpiModal({
                                      kpi: kpiDemos || {
                                        id: "kpi-bdi-2",
                                        title: "Discovery Demos Scheduled",
                                        target: demosTarget,
                                        current: demosCurrent,
                                        unit: "Discovery Demos",
                                        weight: 25,
                                        status: "needs_attention",
                                      },
                                      empId: currentViewEmp.id,
                                    });
                                  }}
                                  className="ems-card-assign-btn"
                                  title="Supervisor: Assign Target & Progress"
                                >
                                  <SlidersHorizontal size={10} /> Assign
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleResetKpiToZero(kpiDemos?.id || "kpi-bdi-2", "Discovery Demos Scheduled")}
                                  className="ems-card-reset-btn"
                                  title="Supervisor: Reset count to 0"
                                >
                                  <RotateCcw size={10} /> Reset
                                </button>
                              </div>
                            )}
                          </div>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">{demosCurrent}</strong>
                            <span className="ems-stat-target">/ {demosTarget} Target</span>
                            <span className="ems-stat-pct text-emerald">{demosPct}%</span>
                          </div>
                          <div className="ems-stat-progressbar">
                            <div className="ems-bar-fill" style={{ width: `${demosPct}%` }} />
                          </div>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-emerald">
                          <DollarSign size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <div className="ems-card-header-row">
                            <span className="ems-stat-label">Active Pipeline Value</span>
                            {isSupervisor && activePipelineValue > 0 && (
                              <button
                                type="button"
                                onClick={handleResetPipelineDeals}
                                className="ems-card-reset-btn"
                                title="Supervisor: Reset active pipeline to LKR 0"
                              >
                                <RotateCcw size={10} /> Reset
                              </button>
                            )}
                          </div>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val tabular-nums">
                              {activePipelineValue > 0 ? formatLKR(activePipelineValue) : "LKR 0"}
                            </strong>
                            <span className="ems-stat-target">
                              {activeLeads.length} {activeLeads.length === 1 ? "Open Deal" : "Open Deals"}
                            </span>
                            <span className="ems-stat-pct text-emerald">{activePipelinePct}%</span>
                          </div>
                          <div className="ems-stat-progressbar">
                            <div className="ems-bar-fill" style={{ width: `${activePipelinePct}%` }} />
                          </div>
                          <small className="text-[#a0a5a0] text-xs mt-1 block">
                            {activeLeads.length > 0
                              ? `${Array.from(new Set(activeLeads.map((l) => l.corridor || "Sri Lanka SME"))).join(" · ")}${lateStageLeadsCount > 0 ? ` · ${lateStageLeadsCount} Demo/Proposal` : ""}`
                              : "No open pipeline deals"}
                          </small>
                        </div>
                      </div>

                      <div className="ems-bdi-stat-card">
                        <div className="ems-stat-icon-wrap icon-blue">
                          <Award size={18} />
                        </div>
                        <div className="ems-stat-info">
                          <div className="ems-card-header-row">
                            <span className="ems-stat-label">Won Targets &amp; 10% Incentive</span>
                            {isSupervisor && (
                              <div className="ems-card-actions-group">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const existingWonKpi = currentViewEmp?.kpis?.find((k) => k.id === "kpi-bdi-won");
                                    setKpiUpdateVal(existingWonKpi?.current ?? allClosedWonCount);
                                    setKpiUpdateTargetVal(kpiWonTarget);
                                    setShowUpdateKpiModal({
                                      kpi: existingWonKpi || {
                                        id: "kpi-bdi-won",
                                        title: "Won Deal Targets (Closed Won)",
                                        target: kpiWonTarget,
                                        current: allClosedWonCount,
                                        unit: "Won Deals",
                                        weight: 20,
                                        period: "Monthly (November 2026)",
                                        status: wonTargetPct >= 100 ? "exceeding" : wonTargetPct >= 70 ? "on_track" : "needs_attention",
                                      },
                                      empId: currentViewEmp.id,
                                    });
                                  }}
                                  className="ems-card-assign-btn"
                                  title="Supervisor: Assign Won Deals Target"
                                >
                                  <SlidersHorizontal size={10} /> Assign
                                </button>
                                {totalWonIncentive > 0 && (
                                  <button
                                    type="button"
                                    onClick={handleResetPipelineDeals}
                                    className="ems-card-reset-btn"
                                    title="Supervisor: Reset won deals"
                                  >
                                    <RotateCcw size={10} /> Reset
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="ems-stat-val-row">
                            <strong className="ems-stat-val text-emerald tabular-nums">
                              {totalWonIncentive > 0 ? `+${formatLKR(totalWonIncentive)}` : "LKR 0"}
                            </strong>
                            <span className="ems-stat-target">
                              {allClosedWonCount} / {kpiWonTarget} Won
                            </span>
                            <span className="ems-stat-pct text-emerald">{wonTargetPct}%</span>
                          </div>
                          <div className="ems-stat-progressbar">
                            <div className="ems-bar-fill" style={{ width: `${wonTargetPct}%` }} />
                          </div>
                          <small className="text-[#a0a5a0] text-xs mt-1 block">
                            {allClosedWonCount > 0
                              ? `10% Commission (${allClosedWonCount} Won ${allClosedWonCount === 1 ? "Deal" : "Deals"})${pendingCommission > 0 ? ` · ${formatLKR(pendingCommission)} awaiting sign-off` : ""}`
                              : "10% Commission on Won Deals"}
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* 2. Sub-Tab Navigator */}
                    <div className="ems-bdi-subnav">
                      <button
                        type="button"
                        onClick={() => setBdiSubTab("overview")}
                        className={`ems-subnav-btn ${bdiSubTab === "overview" ? "active" : ""}`}
                      >
                        <Briefcase size={15} />
                        <span>Role Charter &amp; Profile</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setBdiSubTab("pipeline")}
                        className={`ems-subnav-btn ${bdiSubTab === "pipeline" ? "active" : ""}`}
                      >
                        <Target size={15} />
                        <span>Live Deal Pipeline</span>
                        <span className="ems-count-pill">{currentViewEmp.leads?.length ?? 0}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setBdiSubTab("sheet")}
                        className={`ems-subnav-btn ${bdiSubTab === "sheet" ? "active" : ""}`}
                      >
                        <FileSpreadsheet size={15} />
                        <span>Leads Sheet</span>
                        <span className="ems-count-pill">{currentViewEmp.sheetLeads?.length ?? 0}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setBdiSubTab("checklist")}
                        className={`ems-subnav-btn ${bdiSubTab === "checklist" ? "active" : ""}`}
                      >
                        <CheckSquare size={15} />
                        <span>Daily Outreach Checklist</span>
                        <span className="ems-count-pill">
                          {(currentViewEmp.checklist || []).filter((c) => c.completed).length}/
                          {(currentViewEmp.checklist || []).length}
                        </span>
                      </button>

                    </div>

                    {/* ─────────────────────────────────────────────────────────────
                       SUB-TAB 1: ROLE CHARTER & PROFILE OVERVIEW
                    ───────────────────────────────────────────────────────────── */}
                    {bdiSubTab === "overview" && (
                      <div className="space-y-4">
                        {/* 1. Probation Card (30 Days Track) */}
                        <div className="ems-role-spotlight-card">
                          <div className="ems-spotlight-head">
                            <div className="ems-spotlight-title">
                              <Award size={18} className="text-[#ff5a36]" />
                              <h3>Role Charter: Business Development Intern (Probation) in 30 Days</h3>
                            </div>
                            <span className="ems-spotlight-badge">Tier 01</span>
                          </div>

                          <div className="ems-spotlight-columns">
                            <div className="ems-spotlight-col">
                              <h4>Core Focus Areas &amp; Deliverables</h4>
                              <ul>
                                <li>
                                  <CheckCircle2 size={16} className="text-emerald shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">B2B Tech Lead Generation:</span>
                                  <span className="ems-deliverable-desc">Identify and qualify C-level decision-makers in logistics, healthcare, and export manufacturing.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-emerald shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">CreativeOS Discovery Demos:</span>
                                  <span className="ems-deliverable-desc">Pitch work operating system benefits and book qualified walkthroughs with solutions architects.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-emerald shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">Proposal Turnaround SLA:</span>
                                  <span className="ems-deliverable-desc">Ingest client requirements and coordinate with edge engineering leads within 24 hours.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-emerald shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">Market Intelligence:</span>
                                  <span className="ems-deliverable-desc">Curate pricing and competitor dossiers for Australian and UK remote tech agency corridors.</span>
                                </li>
                              </ul>
                            </div>

                            <div className="ems-spotlight-col">
                              <h4>Compensation &amp; Career Trajectory</h4>
                              <div className="ems-comp-box">
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <DollarSign size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Performance Bonus:</span>
                                    <strong className="text-white">LKR 10,000+</strong>
                                  </div>
                                </div>
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <TrendingUp size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Performance Commission:</span>
                                    <strong className="text-emerald">+ Commission on Closed Enterprise Sprints</strong>
                                  </div>
                                </div>
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <Award size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Probation Benchmark:</span>
                                    <strong className="text-white">30-Day Probation Assessment (Advancement to Tier 02)</strong>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 2. Full Track Card (Tier 02 - Locked) */}
                        <div className="ems-role-spotlight-card opacity-75 border-dashed relative">
                          <div className="ems-spotlight-head">
                            <div className="ems-spotlight-title">
                              <Lock size={18} className="text-[#a1a1aa]" />
                              <h3>Role Charter: Business Development Intern</h3>
                            </div>
                            <span className="ems-spotlight-badge flex items-center gap-1.5 opacity-80 border-dashed">
                              <Lock size={11} /> Tier 02 (Locked)
                            </span>
                          </div>

                          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#faf8f3] border border-[#e6e1d5] text-xs text-[#57564f] mb-4">
                            <Lock size={13} className="text-[#ff5a36] shrink-0" />
                            <span>
                              <strong>Tier 02 Track Locked:</strong> Unlocks automatically upon completing the 30-Day Probation evaluation.
                            </span>
                          </div>

                          <div className="ems-spotlight-columns select-none">
                            <div className="ems-spotlight-col">
                              <h4>Core Focus Areas &amp; Deliverables</h4>
                              <ul>
                                <li>
                                  <CheckCircle2 size={16} className="text-[#71717a] shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">B2B Tech Lead Generation:</span>
                                  <span className="ems-deliverable-desc">Drive outbound enterprise sales across Sri Lanka, Australia, and UK corridors.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-[#71717a] shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">CreativeOS Discovery Demos:</span>
                                  <span className="ems-deliverable-desc">Deliver verified product walkthroughs and articulate system advantages to clients.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-[#71717a] shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">Proposal Turnaround SLA:</span>
                                  <span className="ems-deliverable-desc">Gather technical client specifications and coordinate engineering scoping within 24 hours.</span>
                                </li>
                                <li>
                                  <CheckCircle2 size={16} className="text-[#71717a] shrink-0 mt-0.5" />
                                  <span className="ems-deliverable-title">Market Intelligence:</span>
                                  <span className="ems-deliverable-desc">Build competitive dossiers and initiate outbound strategic partnerships.</span>
                                </li>
                              </ul>
                            </div>

                            <div className="ems-spotlight-col">
                              <h4>Compensation &amp; Career Trajectory</h4>
                              <div className="ems-comp-box">
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <DollarSign size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Monthly Base Stipend:</span>
                                    <strong className="text-white">LKR 20,000 – 50,000 / Month</strong>
                                  </div>
                                </div>
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <TrendingUp size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Performance Commission:</span>
                                    <strong className="text-[#71717a]">+ Commission on Closed Enterprise Sprints</strong>
                                  </div>
                                </div>
                                <div className="ems-comp-row">
                                  <div className="ems-comp-icon">
                                    <Award size={18} />
                                  </div>
                                  <div className="ems-comp-body">
                                    <span>Promotion Pathway:</span>
                                    <strong className="text-white">Associate Business Development Executive (Upon 6-Month Review)</strong>
                                  </div>
                                </div>
                              </div>

                              <div className="ems-spotlight-actions mt-4">
                                <button
                                  type="button"
                                  disabled
                                  aria-disabled="true"
                                  className="ems-btn-secondary w-full opacity-50 cursor-not-allowed pointer-events-none select-none flex items-center justify-center gap-1.5"
                                  title="Unlocks upon completing 30-day probation"
                                >
                                  <Lock size={13} /> Tier 02 Locked (Unlocks Post-Probation)
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>


                      </div>
                    )}

                    {/* ─────────────────────────────────────────────────────────────
                       SUB-TAB 2: LIVE DEAL PIPELINE (INTERACTIVE CRM)
                    ───────────────────────────────────────────────────────────── */}
                    {bdiSubTab === "pipeline" && (
                      <div className="ems-pipeline-container">
                        <div className="ems-pipeline-header">
                          <div className="ems-pipeline-header-info">
                            <h3 className="ems-subview-title">Active B2B Sales Pipeline</h3>
                            <p className="ems-subview-desc">
                              Track enterprise and SME software prospects across Sri Lanka, Australia, and the UK.
                              Advancing a deal automatically increments your live Supervisor KPI targets!
                            </p>
                          </div>
                          <div className="ems-pipeline-header-actions">
                            {isSupervisor && (
                              <button
                                type="button"
                                onClick={() => setShowResetInternModal(true)}
                                className="ems-btn-secondary"
                                title="Supervisor controls to reset sprint targets, leads or metrics"
                              >
                                <RotateCcw size={13} /> Reset Intern Data
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setShowAddLeadModal(true)}
                              className="ems-btn-primary"
                            >
                              <Plus size={14} /> Log New Lead
                            </button>
                          </div>
                        </div>

                        {/* Subtle Notice for Supervisor Viewing Intern Profile */}
                        {isSupervisor && pendingApprovalLeads.length > 0 && (
                          <div className="ems-approval-callout-banner" style={{ background: "rgba(245, 158, 11, 0.05)", borderColor: "rgba(245, 158, 11, 0.2)" }}>
                            <div className="flex items-center justify-between gap-3 flex-wrap">
                              <div className="flex items-center gap-2">
                                <Clock size={15} className="text-amber-400" />
                                <span className="text-xs text-zinc-300">
                                  <strong>{pendingApprovalLeads.length} pending request{pendingApprovalLeads.length === 1 ? "" : "s"}</strong> from {currentViewEmp.name} awaiting supervisor authorization.
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedEmpId("emp-sup-001");
                                  setActiveTab("profile");
                                }}
                                className="ems-btn-secondary py-1 px-3 text-xs"
                              >
                                Review in Supervisor Approvals &rarr;
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="ems-pipeline-grid">
                          {(currentViewEmp.leads || []).map((lead) => {
                            const stageColors: Record<string, string> = {
                              "New Lead": "stage-blue",
                              "Contacted": "stage-purple",
                              "Follow-up Needed": "stage-amber",
                              "Demo Booked": "stage-orange",
                              "Proposal Sent": "stage-amber",
                              "Closed Won": "stage-emerald",
                              "Not Interested": "stage-danger",
                            };
                            const isPending = lead.approvalStatus === "pending";
                            const isPendingDelete = isPending && lead.pendingRequestType === "delete";
                            const isPendingEdit = isPending && lead.pendingRequestType === "edit";
                            const isPendingWon = isPending && (lead.pendingRequestType === "won" || lead.stage === "Closed Won");
                            const isWonApproved = lead.stage === "Closed Won" && !isPending;

                            let cardClass = "ems-lead-card";
                            if (isWonApproved) cardClass += " lead-card-won";
                            if (isPendingWon) cardClass += " lead-card-pending-approval";
                            if (isPendingEdit) cardClass += " lead-card-pending-edit";
                            if (isPendingDelete) cardClass += " lead-card-pending-delete";

                            return (
                              <div key={lead.id} className={cardClass}>
                                <div className="ems-lead-card-top">
                                  <div className="ems-lead-main-info">
                                    <h4 className="ems-lead-client">{lead.clientName}</h4>
                                    <span className="ems-lead-contact">{lead.contactPerson}</span>
                                  </div>
                                  <div className="ems-lead-top-actions-wrapper">
                                    <span
                                      className={`ems-stage-badge ${isPendingDelete
                                        ? "stage-danger"
                                        : isPendingEdit
                                          ? "stage-purple"
                                          : isPendingWon
                                            ? "stage-pending"
                                            : stageColors[lead.stage] || "stage-blue"
                                        }`}
                                    >
                                      {isPendingDelete
                                        ? "Deletion Pending Approval"
                                        : isPendingEdit
                                          ? "Edit Pending Approval"
                                          : isPendingWon
                                            ? "Awaiting Won Approval"
                                            : lead.stage}
                                    </span>
                                    <div className="ems-lead-card-actions">
                                      <button
                                        type="button"
                                        onClick={() => handleOpenEditLead(lead)}
                                        className="ems-lead-btn-action"
                                        title={isSupervisor ? "Edit Lead Opportunity" : "Edit Lead (Requires Supervisor Approval)"}
                                        aria-label="Edit Lead"
                                      >
                                        <Edit size={12} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteLead(lead.id)}
                                        className="ems-lead-btn-action btn-danger"
                                        title={isSupervisor ? "Delete Lead Opportunity" : "Request Supervisor Approval to Delete"}
                                        aria-label="Delete Lead"
                                      >
                                        <Trash2 size={12} />
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <div className="ems-lead-meta-row">
                                  <div className="ems-lead-chip corridor-chip">
                                    <MapPin size={12} /> {lead.corridor}
                                  </div>
                                  <div className="ems-lead-chip channel-chip">
                                    <MessageSquare size={12} /> {lead.channel}
                                  </div>
                                  {lead.dealType === "subscription" && (
                                    <div className="ems-lead-chip">
                                      Subscription Package
                                    </div>
                                  )}
                                  {lead.dealType === "physical" && (
                                    <div className="ems-lead-chip">
                                      Physical Item
                                    </div>
                                  )}
                                  <div className="ems-lead-value-badge tabular-nums">
                                    {lead.dealValue}
                                  </div>
                                  {lead.assignedBy && (
                                    <div className="ems-lead-chip ems-assigned-chip" title={`Assigned by ${lead.assignedBy}`}>
                                      <UserCheck size={12} className="text-[#ff5a36]" /> Assigned by {lead.assignedBy}
                                    </div>
                                  )}
                                </div>

                                <p className="ems-lead-notes">{lead.notes}</p>

                                {/* 1. Deletion Approval Notice */}
                                {isPendingDelete && (
                                  <div className="ems-intern-waiting-badge text-red-300 border-red-500/25 bg-red-500/10">
                                    <Clock size={12} className="text-red-400 flex-shrink-0" />
                                    <span>Deletion requested. Awaiting Supervisor ({currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) approval. Lead remains active until authorized.</span>
                                  </div>
                                )}

                                {/* 2. Edit Approval Notice */}
                                {isPendingEdit && (
                                  <div className="ems-lead-approval-panel panel-edit">
                                    <div className="ems-approval-panel-header">
                                      <div className="flex items-center gap-1.5">
                                        <Clock size={13} className="text-[#71717a]" />
                                        <span className="text-xs font-semibold text-white">Proposed Edits Pending Review</span>
                                      </div>
                                      <span className="ems-approval-edit-pill">Awaiting Sign-Off</span>
                                    </div>
                                    <div className="ems-pending-edit-diff">
                                      <div className="text-[11.5px] text-zinc-300">
                                        <strong>Proposed Changes:</strong> Client: &ldquo;{lead.pendingEditData?.clientName}&rdquo; · Value: <span className="text-emerald font-semibold">{lead.pendingEditData?.dealValue}</span> · Region: {lead.pendingEditData?.corridor} · Stage: {lead.pendingEditData?.stage}
                                      </div>
                                      {lead.pendingEditData?.notes && (
                                        <div className="text-[11px] text-zinc-400 italic mt-1">&ldquo;{lead.pendingEditData?.notes}&rdquo;</div>
                                      )}
                                    </div>
                                    <p className="ems-approval-panel-note">
                                      Submitted to Supervisor ({currentViewEmp.supervisorName || "Thimathi Dissanayaka"}). Lead will update automatically once signed off.
                                    </p>
                                  </div>
                                )}

                                {/* 3. Closed Won Approval Notice */}
                                {isPendingWon && (
                                  <div className="ems-lead-approval-panel">
                                    <div className="ems-approval-panel-header">
                                      <div className="flex items-center gap-1.5">
                                        <Clock size={13} className="text-amber-400" />
                                        <span className="text-xs font-semibold text-white">
                                          Closed Won Sign-Off Pending
                                        </span>
                                      </div>
                                      <span className="ems-approval-commission-pill">
                                        10% Commission: {formatLKR(parseDealValueToLKR(lead.dealValue) * 0.10)}
                                      </span>
                                    </div>
                                    <p className="ems-approval-panel-note">
                                      Submitted to Supervisor ({currentViewEmp.supervisorName || "Thimathi Dissanayaka"}). 10% commission will be credited upon supervisor approval.
                                    </p>
                                  </div>
                                )}

                                {/* 4. Complete Won Approved Banner */}
                                {isWonApproved && (
                                  <div className="ems-lead-verified-banner">
                                    <CheckCircle2 size={13} className="text-[#166534] flex-shrink-0" />
                                    <span>Complete Won · Approved by {lead.approvedBy || "Thimathi Dissanayaka"} · 10% Commission Assigned</span>
                                  </div>
                                )}

                                <div className="ems-lead-footer">
                                  <div className="ems-lead-followup">
                                    <Clock size={12} className="text-[#a1a1aa]" />
                                    <span>{lead.nextFollowUp}</span>
                                  </div>

                                  <div className="ems-stage-control-group">
                                    <label htmlFor={`stage-select-${lead.id}`} className="ems-stage-select-label">
                                      Stage
                                    </label>
                                    <div className="ems-stage-dropdown-box">
                                      <select
                                        id={`stage-select-${lead.id}`}
                                        value={lead.stage}
                                        onChange={(e) =>
                                          handleSetLeadStage(lead.id, e.target.value as LeadPipelineItem["stage"])
                                        }
                                        className={`ems-stage-dropdown-menu ${isPendingWon
                                          ? "stage-pending"
                                          : stageColors[lead.stage] || "stage-blue"
                                          }`}
                                        title="Choose stage from dropdown menu"
                                      >
                                        <option value="Demo Booked">Demo Booked</option>
                                        <option value="Closed Won">
                                          {isSupervisor
                                            ? "Closed Won ✓"
                                            : isPendingWon
                                              ? "Awaiting Supervisor Approval ⏳"
                                              : "Closed Won (Requires Approval)"}
                                        </option>
                                        <option value="Not Interested">Not Interested</option>
                                      </select>
                                      <ChevronDown size={13} className="ems-dropdown-arrow" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* ─────────────────────────────────────────────────────────────
                       SUB-TAB 2B: EXCEL-STYLE LEADS SPREADSHEET
                    ───────────────────────────────────────────────────────────── */}
                    {bdiSubTab === "sheet" && (
                      <InternLeadsSheet
                        leads={currentViewEmp.sheetLeads || []}
                        employeeName={currentViewEmp.name}
                        canDelete={isSupervisor}
                        savedDates={currentViewEmp.savedLeadSheetDates || []}
                        onSaveDaySheet={handleSaveLeadSheetDay}
                        onAddLeadRow={handleSheetAddLeadRow}
                        onUpdateLeadCell={handleSheetUpdateLeadCell}
                        onDeleteLeadRows={handleSheetDeleteLeadRows}
                      />
                    )}

                    {/* ─────────────────────────────────────────────────────────────
                       SUB-TAB 3: PROFESSIONAL DAY-TO-DAY WORKFLOWS & CHECKLIST
                    ───────────────────────────────────────────────────────────── */}
                    {bdiSubTab === "checklist" && (
                      <div className="ems-checklist-container">
                        {/* 1. Header & Pulse Strip */}
                        <div className="ems-checklist-header">
                          <div>
                            <div className="ems-shift-pulse-indicator">
                              <span className="ems-pulse-text">
                                LIVE DAY-TO-DAY SHIFT · COLOMBO HQ &amp; REMOTE
                              </span>
                            </div>
                            <h3 className="ems-subview-title">Daily Business Development Workflow</h3>
                            <p className="ems-subview-desc">
                              Structured routine for cold outreach, WhatsApp discovery follow-ups, client meetings, and CRM hygiene.
                              Track time-blocked deliverables and log End-of-Day (EOD) sign-offs with supervisors.
                            </p>
                          </div>

                          <div className="ems-checklist-header-right">
                            <div className="ems-checklist-progress-box">
                              <div className="ems-progress-info">
                                <span className="ems-progress-lbl">Shift Progress</span>
                                <div className="ems-progress-nums">
                                  <strong className="text-emerald tabular-nums">
                                    {activeDayCompletedCount} of {activeDayTotalCount}
                                  </strong>
                                  <span className="ems-pct-sub">
                                    {activeDayTotalCount > 0 ? `(${activeDayProgressPct}%)` : "(No tasks)"}
                                  </span>
                                </div>
                              </div>
                              <div className="ems-progress-bar-wrap">
                                <div className="ems-bar-track">
                                  <div
                                    className="ems-bar-fill"
                                    style={{ width: `${activeDayProgressPct}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            {canAddTasksForShift ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setNewTaskDate(activeTaskDate !== "all" ? activeTaskDate : todayIsoDate);
                                  setShowAddTaskModal(true);
                                }}
                                className="ems-btn-primary"
                              >
                                <Plus size={14} /> Add Task
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedTaskDate(todayIsoDate);
                                  setNewTaskDate(todayIsoDate);
                                  setShowAddTaskModal(true);
                                }}
                                className="ems-btn-secondary text-xs"
                                title="Past shifts are closed. Jump to today to add a task."
                              >
                                <Plus size={13} /> Add Task for Today
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => setShowEodModal(true)}
                              className="ems-btn-secondary"
                              title="Submit end-of-day summary to supervisor"
                            >
                              <Send size={14} /> Submit EOD
                            </button>
                          </div>
                        </div>

                        {/* ── DAY-BY-DAY CALENDAR & WEEK STRIP ── */}
                        <div className="ems-day-nav-card">
                          <div className="ems-day-nav-header">
                            <div className="ems-day-title-wrap">
                              <Calendar size={16} className="text-[#ff5a36]" />
                              <span className="ems-day-title-text font-semibold text-white">
                                {formattedActiveTaskDay}
                              </span>
                              {activeTaskDate === todayIsoDate && (
                                isActiveDayWeekend && activeDayTotalCount === 0 ? (
                                  <span className="ems-badge-past">Weekend · Off Day</span>
                                ) : isActiveDayWeekend ? (
                                  <span className="ems-badge-today">Weekend Shift</span>
                                ) : (
                                  <span className="ems-badge-today">Active Shift</span>
                                )
                              )}
                              {activeTaskDate !== "all" && activeTaskDate !== todayIsoDate && isActiveDayWeekend && (
                                <span className="ems-badge-past">Weekend · Off Day</span>
                              )}
                              {activeTaskDate !== "all" && !isActiveDayWeekend && activeTaskDate < todayIsoDate && (
                                <span className="ems-badge-past">Past Shift</span>
                              )}
                              {activeTaskDate !== "all" && !isActiveDayWeekend && activeTaskDate > todayIsoDate && (
                                <span className="ems-badge-future">Upcoming</span>
                              )}
                            </div>

                            <div className="ems-day-nav-actions">
                              <div className="ems-day-stepper">
                                <button
                                  type="button"
                                  onClick={() => navigateTaskDay(-1)}
                                  className="ems-stepper-btn"
                                  title="Previous Day"
                                >
                                  <ChevronLeft size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setSelectedTaskDate(todayIsoDate)}
                                  className={`ems-stepper-today-btn ${activeTaskDate === todayIsoDate ? "active" : ""}`}
                                >
                                  Today
                                </button>
                                <button
                                  type="button"
                                  onClick={() => navigateTaskDay(1)}
                                  className="ems-stepper-btn"
                                  title="Next Day"
                                >
                                  <ChevronRight size={14} />
                                </button>
                              </div>

                              <div className="ems-date-picker-wrap">
                                <input
                                  type="date"
                                  value={activeTaskDate !== "all" ? activeTaskDate : todayIsoDate}
                                  onChange={(e) => setSelectedTaskDate(e.target.value)}
                                  className="ems-date-input"
                                  title="Jump to date"
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() => setSelectedTaskDate(activeTaskDate === "all" ? todayIsoDate : "all")}
                                className={`ems-all-days-btn ${activeTaskDate === "all" ? "active" : ""}`}
                              >
                                {activeTaskDate === "all" ? "Day View" : "All Days"}
                              </button>
                            </div>
                          </div>

                          {/* 7-Day Week Strip */}
                          <div className="ems-week-strip">
                            {taskWeekDays.map((d) => (
                              <button
                                key={d.iso}
                                type="button"
                                onClick={() => setSelectedTaskDate(d.iso)}
                                className={`ems-week-day-btn ${d.isSelected ? "selected" : ""} ${d.isToday ? "is-today" : ""}`}
                              >
                                <span className="ems-week-day-name">{d.dayShort}</span>
                                <span className="ems-week-day-num">{d.dayNum}</span>
                                <span className="ems-week-day-status">
                                  {d.total > 0 ? (
                                    d.completed === d.total ? (
                                      <span className="text-emerald font-semibold">Done</span>
                                    ) : (
                                      <span>{d.completed}/{d.total}</span>
                                    )
                                  ) : isWeekendIsoDate(d.iso) ? (
                                    <span className="text-zinc-600">Off</span>
                                  ) : (
                                    <span className="text-zinc-600">—</span>
                                  )}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* 2. Shift Filter Pills & Quick Actions */}
                        <div className="ems-workflow-filters-bar">
                          <div className="ems-workflow-pills">
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("all")}
                              className={`ems-wf-filter-pill ${workflowFilter === "all" ? "active" : ""}`}
                            >
                              All Shifts ({activeDayTasks.length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("morning")}
                              className={`ems-wf-filter-pill ${workflowFilter === "morning" ? "active" : ""}`}
                            >
                              Morning ({activeDayTasks.filter((c) => c.shiftBlock === "morning").length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("afternoon")}
                              className={`ems-wf-filter-pill ${workflowFilter === "afternoon" ? "active" : ""}`}
                            >
                              Afternoon ({activeDayTasks.filter((c) => c.shiftBlock === "afternoon").length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("eod")}
                              className={`ems-wf-filter-pill ${workflowFilter === "eod" ? "active" : ""}`}
                            >
                              EOD Wrap ({activeDayTasks.filter((c) => c.shiftBlock === "eod").length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("urgent")}
                              className={`ems-wf-filter-pill pill-urgent ${workflowFilter === "urgent" ? "active" : ""}`}
                            >
                              <AlertCircle size={12} /> Urgent ({activeDayTasks.filter((c) => c.priority === "urgent").length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("pending")}
                              className={`ems-wf-filter-pill ${workflowFilter === "pending" ? "active" : ""}`}
                            >
                              Pending ({activeDayTasks.filter((c) => !c.completed).length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setWorkflowFilter("completed")}
                              className={`ems-wf-filter-pill pill-completed ${workflowFilter === "completed" ? "active" : ""}`}
                            >
                              Completed ({activeDayCompletedCount})
                            </button>
                          </div>

                          <div className="ems-workflow-quick-actions">
                            <button
                              type="button"
                              onClick={() => handleMarkAllTasks(true)}
                              className="ems-link-btn"
                              title="Mark all tasks as completed"
                            >
                              Mark All Done
                            </button>
                            <span className="ems-sep-dot">·</span>
                            <button
                              type="button"
                              onClick={() => handleMarkAllTasks(false)}
                              className="ems-link-btn"
                              title="Reset tasks to pending"
                            >
                              Reset
                            </button>
                            {pendingPastTasksCount > 0 && activeTaskDate !== "all" && (
                              <>
                                <span className="ems-sep-dot">·</span>
                                <button
                                  type="button"
                                  onClick={handleCarryForwardPendingTasks}
                                  className="ems-link-btn text-[#ff5a36] hover:underline"
                                  title={`Carry forward ${pendingPastTasksCount} incomplete task(s) from earlier days`}
                                >
                                  Carry Forward ({pendingPastTasksCount})
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {/* 3. Filtered Tasks List */}
                        {activeDayTasks.filter((item) => {
                          if (workflowFilter === "morning") return item.shiftBlock === "morning";
                          if (workflowFilter === "afternoon") return item.shiftBlock === "afternoon";
                          if (workflowFilter === "eod") return item.shiftBlock === "eod";
                          if (workflowFilter === "urgent") return item.priority === "urgent";
                          if (workflowFilter === "pending") return !item.completed;
                          if (workflowFilter === "completed") return item.completed;
                          return true;
                        }).length === 0 ? (
                          <div className="ems-workflow-empty-state">
                            <Calendar size={28} className="text-zinc-500 mb-2" />
                            <h4 className="text-white text-sm font-semibold m-0">
                              {isActiveDayWeekend && workflowFilter === "all"
                                ? `Weekend Off Day — ${formattedActiveTaskDay}`
                                : `No Tasks for ${formattedActiveTaskDay}`}
                            </h4>
                            <p className="text-xs text-[#a0a5a0] max-w-md text-center mt-1 mb-4">
                              {isPastShift && !isSupervisor
                                ? "This shift is closed. Employees cannot add tasks to past shifts."
                                : isActiveDayWeekend && workflowFilter === "all"
                                  ? "Standard operations run Monday–Saturday (09:00 – 18:00). No shift tasks are scheduled for Sunday."
                                  : workflowFilter === "all"
                                    ? "No tasks have been scheduled for this shift yet. Organize outreach, meetings, and follow-ups by adding a task."
                                    : `No tasks match the "${workflowFilter}" filter on this day.`}
                            </p>
                            <div className="flex gap-2 items-center flex-wrap justify-center">
                              {isActiveDayWeekend && activeTaskDate !== "all" && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedTaskDate(getNextWorkingDayIso(activeTaskDate))}
                                  className="ems-btn-secondary text-xs"
                                >
                                  Jump to Next Working Day
                                </button>
                              )}
                              {canAddTasksForShift ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setNewTaskDate(activeTaskDate !== "all" ? activeTaskDate : todayIsoDate);
                                    setShowAddTaskModal(true);
                                  }}
                                  className="ems-btn-primary"
                                >
                                  <Plus size={13} /> Add Task for {activeTaskDate === todayIsoDate ? "Today" : activeTaskDate}
                                </button>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-zinc-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-md flex items-center gap-1.5">
                                    <Lock size={12} className="text-zinc-400" /> Past Shift Closed (Read-Only)
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setSelectedTaskDate(todayIsoDate)}
                                    className="ems-btn-primary text-xs"
                                  >
                                    View Today&apos;s Active Shift
                                  </button>
                                </div>
                              )}
                              {pendingPastTasksCount > 0 && activeTaskDate !== "all" && canAddTasksForShift && (
                                <button
                                  type="button"
                                  onClick={handleCarryForwardPendingTasks}
                                  className="ems-btn-secondary"
                                >
                                  <RotateCcw size={13} /> Carry Forward ({pendingPastTasksCount}) Pending
                                </button>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="ems-checklist-list">
                            {activeDayTasks
                              .filter((item) => {
                                if (workflowFilter === "morning") return item.shiftBlock === "morning";
                                if (workflowFilter === "afternoon") return item.shiftBlock === "afternoon";
                                if (workflowFilter === "eod") return item.shiftBlock === "eod";
                                if (workflowFilter === "urgent") return item.priority === "urgent";
                                if (workflowFilter === "pending") return !item.completed;
                                if (workflowFilter === "completed") return item.completed;
                                return true;
                              })
                              .map((item) => {
                                const priorityClass =
                                  item.priority === "urgent"
                                    ? "priority-urgent"
                                    : item.priority === "high"
                                      ? "priority-high"
                                      : "priority-normal";

                                return (
                                  <div
                                    key={item.id}
                                    className={`ems-checklist-row ${item.completed ? "task-completed" : ""}`}
                                  >
                                    <div
                                      className="ems-check-box"
                                      onClick={() => handleToggleChecklist(item.id)}
                                      title={item.completed ? "Mark as pending" : "Mark as completed"}
                                    >
                                      {item.completed ? (
                                        <CheckSquare size={19} className="text-emerald" />
                                      ) : (
                                        <Square size={19} className="text-[#a0a5a0]" />
                                      )}
                                    </div>

                                    <div
                                      className="ems-check-content"
                                      onClick={() => handleToggleChecklist(item.id)}
                                    >
                                      <div className="ems-task-title-row">
                                        <span
                                          className={`ems-task-title ${item.completed ? "line-through text-[#666]" : "text-white"
                                            }`}
                                        >
                                          {item.task}
                                        </span>
                                        {item.assignedBy && (
                                          <span className="ems-priority-tag ems-assigned-task-tag" title={`Delegated by ${item.assignedBy}`}>
                                            <UserCheck size={11} className="text-[#ff5a36]" /> Assigned by {item.assignedBy}
                                          </span>
                                        )}
                                      </div>
                                      {item.notes && (
                                        <p className="ems-task-notes-text">{item.notes}</p>
                                      )}
                                    </div>

                                    <div className="ems-check-meta">
                                      {activeTaskDate === "all" && item.date && (
                                        <span className="ems-time-badge tabular-nums">
                                          <Calendar size={11} /> {item.date}
                                        </span>
                                      )}
                                      {item.priority && (
                                        <span className={`ems-priority-tag ${priorityClass}`}>
                                          {item.priority.toUpperCase()}
                                        </span>
                                      )}
                                      <span className="ems-time-badge tabular-nums">
                                        <Clock size={12} /> {item.timeSlot}
                                      </span>
                                      <span className="ems-cat-badge">{item.category}</span>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDeleteTask(item.id);
                                        }}
                                        className="ems-task-del-btn"
                                        title="Remove from workflow"
                                      >
                                        <Trash2 size={13} />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        )}

                        {/* 4. Bottom EOD Operations Handover Bar */}
                        {(() => {
                          const activeShiftDateForEod = activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
                          const activeDayEodReport = (currentViewEmp.eodReports || []).find(
                            (r) => r.date === activeShiftDateForEod
                          );

                          if (activeDayEodReport && activeDayEodReport.status === "signed_off") {
                            return (
                              <div className="ems-eod-handover-banner border-[#e4e4e7] bg-[#f8f8f7]">
                                <div className="ems-eod-banner-left">
                                  <div className="ems-eod-icon bg-white border border-[#e4e4e7] text-[#111315]">
                                    <CheckCircle2 size={18} />
                                  </div>
                                  <div>
                                    <strong className="ems-eod-title text-[#111315]">
                                      EOD Shift Report Signed Off &amp; Authorized
                                    </strong>
                                    <p className="ems-eod-desc text-zinc-300">
                                      Verified by <strong>{activeDayEodReport.signedOffBy || currentViewEmp.supervisorName}</strong>
                                      {activeDayEodReport.signedOffAt ? ` (${activeDayEodReport.signedOffAt})` : ""}.
                                      Deliverables: <strong>{activeDayEodReport.deliverablesCount}</strong> verified.
                                    </p>
                                  </div>
                                </div>
                                <div className="ems-eod-banner-right">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEodSummaryNotes(activeDayEodReport.accomplishments || "");
                                      setEodBlockersNotes(activeDayEodReport.blockers || "");
                                      setShowEodModal(true);
                                    }}
                                    className="ems-btn-secondary text-xs"
                                  >
                                    <FileText size={13} /> View / Update Report
                                  </button>
                                </div>
                              </div>
                            );
                          }

                          if (activeDayEodReport && activeDayEodReport.status === "pending_review") {
                            return (
                              <div className="ems-eod-handover-banner border-[#e4e4e7] bg-[#f8f8f7]">
                                <div className="ems-eod-banner-left">
                                  <div className="ems-eod-icon bg-white border border-[#e4e4e7] text-[#111315]">
                                    <Clock size={18} />
                                  </div>
                                  <div>
                                    <strong className="ems-eod-title text-[#111315]">
                                      EOD Shift Report Logged · Pending Supervisor Review
                                    </strong>
                                    <p className="ems-eod-desc text-zinc-300">
                                      Submitted at {activeDayEodReport.submittedAt} for{" "}
                                      <strong>
                                        {(currentViewEmp.supervisorName || "Thimathi Dissanayaka")
                                          .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                                          .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                                          .trim() || "Thimathi Dissanayaka"}
                                      </strong> (
                                      {activeDayEodReport.deliverablesCount} deliverables).
                                    </p>
                                  </div>
                                </div>
                                <div className="ems-eod-banner-right flex items-center gap-2">
                                  {isSupervisor && (
                                    <button
                                      type="button"
                                      onClick={() => handleSupervisorSignOffEodReport(currentViewEmp.id, activeDayEodReport.id)}
                                      className="ems-btn-primary text-xs py-1.5 px-3"
                                    >
                                      <CheckCircle2 size={13} /> Sign-Off Now
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEodSummaryNotes(activeDayEodReport.accomplishments || "");
                                      setEodBlockersNotes(activeDayEodReport.blockers || "");
                                      setShowEodModal(true);
                                    }}
                                    className="ems-btn-secondary text-xs"
                                  >
                                    <Edit size={13} /> Edit Report
                                  </button>
                                </div>
                              </div>
                            );
                          }

                          return (
                            <div className="ems-eod-handover-banner">
                              <div className="ems-eod-banner-left">
                                <div className="ems-eod-icon">
                                  <Sparkles size={18} className="text-[#ff5a36]" />
                                </div>
                                <div>
                                  <strong className="ems-eod-title">
                                    EOD Daily Operations Handover &amp; Supervisor Audit
                                  </strong>
                                  <p className="ems-eod-desc">
                                    Direct supervisor review with{" "}
                                    <strong>
                                      {(currentViewEmp.supervisorName || "Thimathi Dissanayaka")
                                        .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                                        .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                                        .trim() || "Thimathi Dissanayaka"}
                                    </strong>.
                                    Completed tasks automatically map to monthly KPI weightings.
                                  </p>
                                </div>
                              </div>
                              <div className="ems-eod-banner-right">
                                <button
                                  type="button"
                                  onClick={() => setShowEodModal(true)}
                                  className="ems-btn-primary"
                                >
                                  <Send size={14} /> Submit Today&apos;s Report
                                </button>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 2: SUPERVISOR KPI SCOREBOARD & 1-ON-1 REVIEWS
            ───────────────────────────────────────────────────────────── */}
            {activeTab === "kpi" && (
              <div className="ems-kpi-view">
                {/* Supervisor KPI Control Header */}
                <div className="ems-card ems-kpi-header-card">
                  <div className="ems-kpi-header-content">
                    <div>
                      <span className="ems-section-kicker">
                        {isSupervisor ? "Supervisor Evaluation Framework" : "Employee Performance Framework"}
                      </span>
                      <h2>
                        {isSupervisor
                          ? `KPI Performance Scoreboard: ${currentViewEmp.name}`
                          : "My Performance & KPI Scoreboard"}
                      </h2>
                      <p>
                        Track monthly targets, weighted output percentages, and qualitative 1-on-1 supervisor evaluations.
                        Performance ratings directly inform quarterly promotion and incentive calculations.
                      </p>
                    </div>

                    <div className="ems-kpi-header-actions">
                      {isSupervisor && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setAssigneeEmpId(currentViewEmp.id);
                              setShowAddLeadModal(true);
                            }}
                            className="ems-btn-secondary"
                            title={`Assign a new B2B sales lead directly to ${currentViewEmp.name}`}
                          >
                            <Sparkles size={14} className="text-[#ff5a36]" /> Assign Lead
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAssigneeEmpId(currentViewEmp.id);
                              setShowAddTaskModal(true);
                            }}
                            className="ems-btn-secondary"
                            title={`Assign a shift workflow task to ${currentViewEmp.name}`}
                          >
                            <CheckSquare size={14} className="text-emerald" /> Assign Task
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowAddKpiModal(true)}
                            className="ems-btn-secondary"
                          >
                            <Plus size={14} /> Add KPI Target
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowAddReviewModal(true)}
                            className="ems-btn-primary"
                          >
                            <UserCheck size={14} /> Log 1-on-1 Review
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* High Level KPI Overview Cards */}
                  <div className="ems-kpi-metric-strip">
                    <div className="ems-kpi-pill-metric">
                      <span className="lbl">Overall Composite Score</span>
                      <strong className="val text-emerald">{overallKpiScore}%</strong>
                      <small>Grade A+ (Exceeding)</small>
                    </div>
                    <div className="ems-kpi-pill-metric">
                      <span className="lbl">Active KPIs Tracked</span>
                      <strong className="val">{currentViewEmp.kpis.length} Indicators</strong>
                      <small>Weight Total: 100%</small>
                    </div>
                    <div className="ems-kpi-pill-metric">
                      <span className="lbl">Supervisor Review Cadence</span>
                      <strong className="val">Weekly 1-on-1</strong>
                      <small>Last logged: {currentViewEmp.weeklyReviews[0]?.date || "Pending"}</small>
                    </div>
                    <div className="ems-kpi-pill-metric">
                      <span className="lbl">Attendance Reliability</span>
                      <strong className="val text-emerald">100% On-Time</strong>
                      <small>22 Days Logged (0 Unexcused)</small>
                    </div>
                  </div>
                </div>

                {/* KPI Cards Grid */}
                <div className="ems-kpi-grid">
                  {currentViewEmp.kpis.map((kpi) => {
                    const pct =
                      kpi.unit.includes("Lower is better") || kpi.title.toLowerCase().includes("turnaround")
                        ? kpi.current <= kpi.target
                          ? 100
                          : Math.round((kpi.target / kpi.current) * 100)
                        : Math.round((kpi.current / kpi.target) * 100);

                    return (
                      <div key={kpi.id} className="ems-card ems-kpi-item-card">
                        <div className="ems-kpi-card-top">
                          <div className="ems-kpi-tag-row">
                            <span className={`ems-kpi-badge status-${kpi.status}`}>
                              {kpi.status.replace("_", " ").toUpperCase()}
                            </span>
                            <span className="ems-kpi-weight">Weight: {kpi.weight}%</span>
                          </div>
                          {isSupervisor && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setShowUpdateKpiModal({ kpi, empId: currentViewEmp.id });
                                  setKpiUpdateVal(kpi.current);
                                  setKpiUpdateTargetVal(kpi.target);
                                }}
                                className="ems-kpi-edit-btn"
                                title="Update Progress"
                              >
                                <Edit size={13} /> Update
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteKpi(kpi.id, kpi.title, currentViewEmp.id)}
                                className="ems-kpi-edit-btn text-red-400 hover:text-red-300"
                                title="Remove KPI"
                                aria-label={`Remove ${kpi.title}`}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          )}
                        </div>

                        <h4>{kpi.title}</h4>

                        <div className="ems-kpi-progress-wrap">
                          <div className="ems-kpi-bar-bg">
                            <div
                              className={`ems-kpi-bar-fill ${pct >= 100 ? "bar-emerald" : "bar-orange"}`}
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                          <div className="ems-kpi-progress-labels">
                            <span>
                              Current: <strong>{kpi.current}</strong> {kpi.unit}
                            </span>
                            <span className="text-white font-bold">{pct}%</span>
                          </div>
                        </div>

                        <div className="ems-kpi-target-row">
                          <span>
                            Target: <strong>{kpi.target}</strong> {kpi.unit}
                          </span>
                          <span className="ems-period">{kpi.period}</span>
                        </div>

                        {kpi.notes && <p className="ems-kpi-notes">{kpi.notes}</p>}
                      </div>
                    );
                  })}
                </div>

                {/* Supervisor 1-on-1 Reviews History Section */}
                <div className="ems-card ems-reviews-card">
                  <div className="ems-reviews-head">
                    <div className="ems-head-title">
                      <Star size={18} className="text-[#ff5a36]" />
                      <h3>Supervisor 1-on-1 Evaluation History</h3>
                    </div>
                    <span className="ems-review-count">{currentViewEmp.weeklyReviews.length} Recorded Sessions</span>
                  </div>

                  {currentViewEmp.weeklyReviews.length === 0 ? (
                    <div className="ems-empty-state">
                      <FileText size={24} className="text-white/40" />
                      <p>No 1-on-1 reviews logged yet. Supervisors can record evaluations using the button above.</p>
                    </div>
                  ) : (
                    <div className="ems-reviews-timeline">
                      {currentViewEmp.weeklyReviews.map((rev) => (
                        <div key={rev.id} className="ems-review-entry">
                          <div className="ems-review-meta">
                            <span className="ems-review-date">{rev.date}</span>
                            <div className="ems-stars-row">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={13}
                                  className={star <= rev.rating ? "text-amber-400 fill-amber-400" : "text-white/20"}
                                />
                              ))}
                              <span className="ems-rating-num">{rev.rating} / 5.0</span>
                            </div>
                            <span className="ems-reviewer-name">Reviewed by: {rev.supervisorName}</span>
                            {isSupervisor && (
                              <button
                                type="button"
                                onClick={() => handleDeleteReview(currentViewEmp.id, rev.id)}
                                className="ems-kpi-edit-btn text-red-500 hover:text-red-600 mt-2 self-start"
                                title="Remove evaluation"
                                aria-label={`Remove evaluation from ${rev.date}`}
                              >
                                <Trash2 size={13} /> Remove
                              </button>
                            )}
                          </div>

                          <div className="ems-review-body">
                            <div className="ems-rev-section">
                              <span className="ems-rev-label text-[#111315]">Demonstrated Strengths &amp; Wins:</span>
                              <p>{rev.strengths}</p>
                            </div>
                            <div className="ems-rev-section">
                              <span className="ems-rev-label text-[#111315]">Coaching &amp; Growth Focus:</span>
                              <p>{rev.improvements}</p>
                            </div>
                            <div className="ems-rev-section">
                              <span className="ems-rev-label text-[#111315]">Next Sprint Commitments:</span>
                              <p>{rev.goalsNextWeek}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 3: ADMIN ACCESS MANAGEMENT & STAFF DIRECTORY
            ───────────────────────────────────────────────────────────── */}
            {activeTab === "admin" && isAdmin && (
              <div className="ems-admin-view">
                <div className="ems-card ems-admin-header-card">
                  <div className="ems-admin-header-row">
                    <div>
                      <span className="ems-section-kicker">Master Administrator Console</span>
                      <h2>Employee Access &amp; Organization Directory</h2>
                      <p>
                        Full administrative governance: Onboard staff, configure supervisor hierarchies, manage access
                        credentials, and toggle account states.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddEmpModal(true)}
                      className="ems-btn-primary"
                    >
                      <UserPlus size={15} /> Add New Employee Profile
                    </button>
                  </div>

                  {/* Filters Bar */}
                  <div className="ems-admin-filters">
                    <div className="ems-search-box">
                      <Search size={15} className="text-white/40" />
                      <input
                        type="text"
                        placeholder="Search employee by name, ID, email, or department..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    <div className="ems-filter-role">
                      <Filter size={14} className="text-white/40" />
                      <select
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                        className="ems-select-styled"
                      >
                        <option value="all">All Roles</option>
                        <option value="admin">Administrators</option>
                        <option value="supervisor">Supervisors</option>
                        <option value="employee">Employees &amp; Interns</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Directory Table */}
                <div className="ems-table-container">
                  <table className="ems-table">
                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Role &amp; Department</th>
                        <th>Supervisor</th>
                        <th>KPI Score</th>
                        <th>Account Status</th>
                        <th>Admin Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEmployees.map((emp) => {
                        const score = calculateOverallKPIScore(emp.kpis);
                        return (
                          <tr key={emp.id} className={emp.id === selectedEmpId ? "selected-row" : ""}>
                            <td className="ems-cell-emp">
                              <div className="ems-user-cell">
                                <div className="ems-cell-avatar">
                                  {emp.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <div className="ems-cell-info">
                                  <strong>{emp.name}</strong>
                                  <span className="ems-cell-email">{emp.email}</span>
                                  <span className="ems-cell-badge">{emp.employeeId}</span>
                                </div>
                              </div>
                            </td>

                            <td>
                              <div className="ems-role-cell">
                                <span className={`ems-role-tag role-${emp.role}`}>
                                  {emp.role === "employee" ? "INTERN" : emp.role.toUpperCase()}
                                </span>
                                <span className="ems-cell-desig">{emp.designation}</span>
                                <small className="text-white/50">{emp.department}</small>
                              </div>
                            </td>

                            <td>
                              <span className="ems-supervisor-cell">
                                {(emp.supervisorName || "")
                                  .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                                  .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                                  .trim() || (emp.role === "admin" ? "Board of Directors" : "Executive Directorate")}
                              </span>
                            </td>

                            <td>
                              <div className="ems-score-cell">
                                <strong className="text-emerald">{score}%</strong>
                                <small>{(emp.kpis || []).length} KPIs Active</small>
                              </div>
                            </td>

                            <td>
                              <span className={`ems-status-pill status-${emp.status}`}>
                                {emp.status.toUpperCase()}
                              </span>
                            </td>

                            <td>
                              <div className="ems-actions-cell">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedEmpId(emp.id);
                                    setActiveTab("profile");
                                  }}
                                  className="ems-action-btn"
                                  title="View Profile Dossier"
                                >
                                  View Profile
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenEditProfile(emp)}
                                  className="ems-action-btn"
                                  title="Edit Employee Details"
                                >
                                  <Edit size={12} /> Edit
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleToggleStatus(emp.id, emp.status)}
                                  className={`ems-action-btn ${emp.status === "active" ? "btn-warn" : "btn-reactivate"}`}
                                  title={emp.status === "active" ? "Suspend Account" : "Activate Account"}
                                >
                                  {emp.status === "active" ? "Suspend" : "Activate"}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────
                TAB 4: ATTENDANCE & WORK SCHEDULE
            ───────────────────────────────────────────────────────────── */}
            {activeTab === "attendance" && (
              <div className="ems-attendance-view">
                {/* 1. Header Banner & Single Clean Punch Action */}
                <div className="ems-schedule-hero-banner">
                  <div className="ems-schedule-hero-left">
                    <span className="ems-section-kicker">Colombo Operations Schedule</span>
                    <h2 className="text-white text-lg font-bold">
                      Work Schedule &amp; Attendance Log: {currentViewEmp.name}
                    </h2>
                    <p className="text-xs text-[#a1a1aa]">
                      Standard Operating Shift: <strong>09:00 – 18:00 (Colombo · UTC+05:30)</strong> · Monday to Saturday
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2.5 py-1 rounded-md bg-white border border-[#e6e1d5] text-[#17181a] shadow-2xs font-medium flex items-center gap-1.5">
                        <Clock size={12} className="text-[#a1a1aa]" />
                        <span className="tabular-nums">
                          {!todayAttendance
                            ? "Standby · Not Clocked In Today"
                            : isCurrentlyClockedIn
                              ? `Shift Active (${todayAttendance.workMode}) · In: ${todayAttendance.checkIn} · ${formatExactShiftDuration(
                                  computeAttendanceWorkedSeconds(todayAttendance, currentClock.getTime())
                                )}`
                              : `Shift Completed · In: ${todayAttendance.checkIn} — Out: ${todayAttendance.checkOut} · ${formatExactShiftDuration(
                                  computeAttendanceWorkedSeconds(todayAttendance, currentClock.getTime())
                                )}`}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="ems-schedule-hero-right">
                    <div className="ems-clock-box-neutral">
                      <Clock size={14} className="text-[#ff5a36]" />
                      <span className="tabular-nums" suppressHydrationWarning>{liveClock24}</span>
                    </div>

                    {!isCurrentlyClockedIn && (
                      <select
                        value={clockInModeSelection}
                        onChange={(e) => setClockInModeSelection(e.target.value as any)}
                        disabled={!isClockInWindowOpen}
                        className={`bg-white text-xs font-semibold text-[#17181a] border border-[#d9d3c4] rounded-lg px-3 py-2 shadow-2xs focus:outline-none ${
                          !isClockInWindowOpen ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                        title={
                          isClockInWindowOpen
                            ? "Select work mode before Clock IN"
                            : `Clock-IN is disabled outside ${CLOCK_IN_WINDOW_LABEL} (Colombo time)`
                        }
                      >
                        <option value="Remote">Remote</option>
                        <option value="Office (Rajagiriya)">Rajagiriya HQ</option>
                      </select>
                    )}

                    {!isCurrentlyClockedIn ? (
                      <button
                        type="button"
                        onClick={() => handleQuickAttendanceCheckIn(clockInModeSelection)}
                        disabled={!isClockInWindowOpen}
                        aria-disabled={!isClockInWindowOpen}
                        className={`ems-btn-primary py-2 px-4 text-xs font-semibold ${
                          !isClockInWindowOpen
                            ? "!bg-[#d4d4d8] !border-[#d4d4d8] !text-[#71717a] !cursor-not-allowed !shadow-none"
                            : ""
                        }`}
                        title={
                          isClockInWindowOpen
                            ? `Clock IN (${CLOCK_IN_WINDOW_LABEL} Colombo time)`
                            : `Clock-IN is disabled outside ${CLOCK_IN_WINDOW_LABEL} (Colombo time)`
                        }
                      >
                        {isClockInWindowOpen ? <LogIn size={14} /> : <Lock size={14} />}
                        <span suppressHydrationWarning>
                          {isClockInWindowOpen
                            ? "Clock IN"
                            : "Clock IN (09:00–09:15 AM)"}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleRemoteClockOut}
                        className="ems-btn-secondary py-2 px-4 text-xs font-semibold border-[#ff5a36]/40 text-[#ff7a5c] hover:bg-[#ff5a36]/10"
                      >
                        <LogOut size={14} />
                        <span>Clock OUT</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* 1b. Live Browser Activity & WFH Productivity Panel */}
                {(() => {
                  const nowMs = currentClock.getTime();
                  const todayKey = formatColomboDateIso(currentClock);
                  const activeTel =
                    session?.role === "employee" &&
                    currentViewEmp.id === session.employee.id &&
                    liveActivityTelemetry?.date === todayKey
                      ? liveActivityTelemetry
                      : currentViewEmp.activityTelemetry?.date === todayKey
                        ? currentViewEmp.activityTelemetry
                        : undefined;
                  const effView = computeEffectiveActivityStatus(activeTel, nowMs);
                  const isClosedView =
                    activeTel?.trackingState === "closed" || effView.status === "closed";
                  const todayEvents = (activeTel?.recentIdleEvents || []).filter(
                    (ev) => ev.date === todayKey
                  );

                  const activeSec = activeTel?.activeSecondsToday ?? 0;
                  const idleSec = activeTel?.idleSecondsToday ?? 0;
                  const tabHiddenSec = activeTel?.tabHiddenSecondsToday ?? 0;
                  const awayBarSec = Math.min(idleSec, tabHiddenSec);
                  const pureIdleBarSec = Math.max(0, idleSec - awayBarSec);
                  const totalTrackedSec = activeSec + awayBarSec + pureIdleBarSec;
                  const activePct =
                    totalTrackedSec > 0 ? Math.round((activeSec / totalTrackedSec) * 100) : 0;
                  const awayPct =
                    totalTrackedSec > 0 ? Math.round((awayBarSec / totalTrackedSec) * 100) : 0;
                  const pureIdlePct =
                    totalTrackedSec > 0 ? Math.max(0, 100 - activePct - awayPct) : 0;
                  const interactionCount = activeTel?.interactionCountToday ?? 0;
                  const idleAlertsCount = activeTel?.idleAlertsCount ?? 0;
                  const isOwnLiveSession =
                    session?.role === "employee" && currentViewEmp.id === session.employee.id;

                  const presenceBadgeStyle =
                    effView.status === "active" || isClosedView
                      ? "bg-emerald-500/15 text-emerald-700 border-emerald-500/30"
                      : effView.status === "idle"
                        ? "bg-red-500/15 text-red-700 border-red-500/30"
                        : effView.status === "away"
                          ? "bg-amber-500/15 text-amber-800 border-amber-500/30"
                          : "bg-[#f4f4f5] text-[#57564f] border-[#d4d4d8]";

                  const presenceDotStyle =
                    effView.status === "active"
                      ? "bg-emerald-600 animate-pulse"
                      : isClosedView
                        ? "bg-emerald-600"
                        : effView.status === "idle"
                          ? "bg-red-600 animate-pulse"
                          : effView.status === "away"
                            ? "bg-amber-600"
                            : "bg-[#71717a]";

                  const focusTierLabel = !activeTel
                    ? "Awaiting Clock-IN"
                    : effView.productivityPct >= 85
                      ? "Optimal Focus"
                      : effView.productivityPct >= 65
                        ? "Moderate Focus"
                        : "Needs Attention";

                  const focusTierClass = !activeTel
                    ? "bg-[#f4f4f5] text-[#57564f] border-[#d4d4d8]"
                    : effView.productivityPct >= 85
                      ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30"
                      : effView.productivityPct >= 65
                        ? "bg-amber-500/10 text-amber-800 border-amber-500/30"
                        : "bg-red-500/10 text-red-700 border-red-500/30";

                  const supervisorDisplay =
                    currentViewEmp.supervisorName || "Assigned Supervisor";

                  return (
                    <div className="ems-schedule-card-panel mb-5">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                        <div className="space-y-1">
                          <span className="ems-section-kicker">Remote Productivity Telemetry</span>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <Activity size={16} className="text-[#ff5a36] shrink-0" />
                            <h3 className="text-[#17181a] text-sm font-bold m-0">
                              Browser Activity &amp; WFH Productivity Telemetry
                            </h3>
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border tabular-nums inline-flex items-center gap-1.5 ${presenceBadgeStyle}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${presenceDotStyle}`} />
                              <span>
                                {isClosedView
                                  ? "Shift Closed · Synced"
                                  : effView.status === "active"
                                    ? "Active Now"
                                    : effView.status === "idle"
                                      ? `Idle · ${formatDurationCompact(effView.liveIdleSeconds)}`
                                      : effView.status === "away"
                                        ? "Away (Tab Hidden)"
                                        : !activeTel
                                          ? "Awaiting Clock-IN"
                                          : "Offline"}
                              </span>
                            </span>
                          </div>
                          <p className="text-xs text-[#57564f] m-0">
                            {isClosedView
                              ? `Monitoring closed at checkout · Final WFH report synced to ${supervisorDisplay}.`
                              : !activeTel
                                ? "Monitoring starts automatically on Clock-IN and closes & syncs your final WFH productivity report to your supervisor at Clock-OUT."
                                : `Live browser session telemetry synced with ${supervisorDisplay} · Automatic check-in after 5 min of inactivity.`}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-[#e6e1d5] text-[#57564f] tabular-nums">
                            Checked In:{" "}
                            <strong className="text-[#17181a]">
                              {formatActivityTime(activeTel?.shiftCheckedInAt || activeTel?.sessionStartedAt)}
                            </strong>
                          </span>
                          {activeTel?.shiftCheckedOutAt && (
                            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-[#e6e1d5] text-[#57564f] tabular-nums">
                              Checked Out:{" "}
                              <strong className="text-[#17181a]">
                                {formatActivityTime(activeTel.shiftCheckedOutAt)}
                              </strong>
                            </span>
                          )}
                          <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-[#e6e1d5] text-[#57564f]">
                            Mode: <strong className="text-[#17181a]">{activeTel?.workMode || "Remote"}</strong>
                          </span>
                          {notifPermission === "default" ? (
                            <button
                              type="button"
                              onClick={handleRequestDesktopNotifications}
                              className="ems-btn-secondary py-1.5 px-3 text-xs"
                            >
                              <Bell size={13} />
                              <span>Enable Desktop Alerts</span>
                            </button>
                          ) : notifPermission === "granted" ? (
                            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 inline-flex items-center gap-1.5">
                              <Bell size={12} />
                              <span>Desktop Alerts Active</span>
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {!activeTel && (
                        <div className="p-3.5 rounded-xl bg-white border border-[#e6e1d5] flex items-center gap-2.5 text-xs text-[#57564f]">
                          <Clock size={15} className="text-[#ff5a36] shrink-0" />
                          <span>
                            Monitoring starts automatically on Clock-IN and closes &amp; syncs your final WFH productivity report to your supervisor at Clock-OUT.
                          </span>
                        </div>
                      )}

                      {/* Focus & Engagement Bar Strip */}
                      <div className="p-4 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#71717a]">
                              WFH Focus Score
                            </span>
                            <span className="text-lg font-bold text-[#17181a] tabular-nums">
                              {activeTel ? `${effView.productivityPct}%` : "Standby"}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${focusTierClass}`}
                            >
                              {focusTierLabel}
                            </span>
                          </div>
                          <div className="text-[11.5px] text-[#57564f] tabular-nums flex flex-wrap items-center gap-2">
                            <span>
                              Tracked Session: <strong className="text-[#17181a]">{formatDurationCompact(totalTrackedSec)}</strong>
                            </span>
                            {activeTel && (
                              <>
                                <span className="text-[#d4d4d8]">·</span>
                                <span>
                                  {isClosedView
                                    ? "Shift closed & synced to supervisor"
                                    : isOwnLiveSession
                                      ? effView.status === "active"
                                        ? "Active monitoring · Idle check-in after 5m inactivity"
                                        : effView.status === "idle"
                                          ? `Idle check-in triggered (${formatDurationCompact(effView.liveIdleSeconds)} elapsed)`
                                          : "Tab away · Return to resume active tracking"
                                      : "Live shift monitoring active"}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="h-2.5 w-full rounded-full bg-[#e6e1d5] overflow-hidden flex">
                          {totalTrackedSec > 0 && (
                            <>
                              <div
                                className="h-full bg-[#15803d] transition-all"
                                style={{ width: `${activePct}%` }}
                              />
                              <div
                                className="h-full bg-[#d97706] transition-all"
                                style={{ width: `${awayPct}%` }}
                              />
                              <div
                                className="h-full bg-[#dc2626] transition-all"
                                style={{ width: `${pureIdlePct}%` }}
                              />
                            </>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57564f] tabular-nums">
                          <div className="flex flex-wrap items-center gap-4">
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                              Active Browsing: <strong className="text-[#17181a]">{formatDurationCompact(activeSec)}</strong>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#d97706]" />
                              Away / Tab Hidden: <strong className="text-[#17181a]">{formatDurationCompact(awayBarSec)}</strong>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#dc2626]" />
                              Pure Idle: <strong className="text-[#17181a]">{formatDurationCompact(pureIdleBarSec)}</strong>
                            </span>
                          </div>
                          <span>5 min inactivity threshold</span>
                        </div>
                      </div>

                      {/* 5 Elevated Metric Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        <div className="p-3.5 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] text-[#71717a] uppercase tracking-wider font-semibold">
                              Active Browsing
                            </span>
                            <span className="w-6 h-6 rounded-md bg-emerald-500/10 text-emerald-700 inline-flex items-center justify-center">
                              <Activity size={13} />
                            </span>
                          </div>
                          <div className="text-lg font-bold text-[#17181a] tabular-nums">
                            {formatDurationCompact(activeSec)}
                          </div>
                          <div className="text-[11px] text-[#57564f]">Verified interactive time</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] text-[#71717a] uppercase tracking-wider font-semibold">
                              Idle / Inactive
                            </span>
                            <span className="w-6 h-6 rounded-md bg-red-500/10 text-red-700 inline-flex items-center justify-center">
                              <Clock size={13} />
                            </span>
                          </div>
                          <div className="text-lg font-bold text-[#17181a] tabular-nums">
                            {formatDurationCompact(idleSec)}
                          </div>
                          <div className="text-[11px] text-[#57564f]">
                            {idleAlertsCount} check-in alert{idleAlertsCount === 1 ? "" : "s"} today
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] text-[#71717a] uppercase tracking-wider font-semibold">
                              Tab Away / Hidden
                            </span>
                            <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-700 inline-flex items-center justify-center">
                              <EyeOff size={13} />
                            </span>
                          </div>
                          <div className="text-lg font-bold text-[#17181a] tabular-nums">
                            {formatDurationCompact(tabHiddenSec)}
                          </div>
                          <div className="text-[11px] text-[#57564f]">Unfocused or minimized tab</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] text-[#71717a] uppercase tracking-wider font-semibold">
                              System Interactions
                            </span>
                            <span className="w-6 h-6 rounded-md bg-[#ff5a36]/10 text-[#ff5a36] inline-flex items-center justify-center">
                              <Zap size={13} />
                            </span>
                          </div>
                          <div className="text-lg font-bold text-[#17181a] tabular-nums">
                            {interactionCount.toLocaleString()}
                          </div>
                          <div className="text-[11px] text-[#57564f] tabular-nums">
                            {activeSec >= 60
                              ? `${Math.round(interactionCount / (activeSec / 60))}/min avg`
                              : "Live tracking"}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white border border-[rgba(23,24,26,0.10)] space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] text-[#71717a] uppercase tracking-wider font-semibold">
                              Last Interaction
                            </span>
                            <span className="w-6 h-6 rounded-md bg-[#f4f4f5] text-[#17181a] inline-flex items-center justify-center">
                              <UserCheck size={13} />
                            </span>
                          </div>
                          <div className="text-lg font-bold text-[#17181a] tabular-nums">
                            {formatActivityTime(activeTel?.lastInteractionAt)}
                          </div>
                          <div className="text-[11px] text-[#57564f] tabular-nums">
                            {activeTel
                              ? effView.secondsSinceInteraction < 60
                                ? "Just now"
                                : `${formatDurationCompact(effView.secondsSinceInteraction)} ago`
                              : "No session today"}
                          </div>
                        </div>
                      </div>

                      {/* Today's Inactivity & Check-In Audit Log */}
                      <div className="pt-3 border-t border-[rgba(23,24,26,0.10)] space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#57564f]">
                              Today&apos;s Inactivity &amp; Check-In Audit Log
                            </span>
                            <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#e6e1d5] text-[#17181a] tabular-nums">
                              {todayEvents.length}
                            </span>
                          </div>
                          <span className="text-[11px] font-medium text-emerald-700 inline-flex items-center gap-1">
                            <CheckCircle2 size={12} />
                            <span>Supervisor Synced</span>
                          </span>
                        </div>

                        {todayEvents.length === 0 ? (
                          <div className="p-3 rounded-lg bg-white border border-[#e6e1d5] flex items-center gap-2 text-xs text-emerald-800">
                            <CheckCircle2 size={15} className="text-emerald-700 shrink-0" />
                            <span>
                              Zero inactivity alerts recorded today — consistent WFH portal engagement maintained.
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {todayEvents.map((ev) => (
                              <div
                                key={ev.id}
                                className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white px-3 py-2 rounded-lg border border-[#e6e1d5]"
                              >
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`text-[10.5px] font-semibold px-2 py-0.5 rounded border ${
                                      ev.endedAt
                                        ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30"
                                        : "bg-red-500/10 text-red-700 border-red-500/30"
                                    }`}
                                  >
                                    {ev.endedAt ? "Resumed" : "Ongoing"}
                                  </span>
                                  <span className="font-mono text-[#17181a]">
                                    {formatActivityTime(ev.startedAt)} &rarr;{" "}
                                    {ev.endedAt ? formatActivityTime(ev.endedAt) : "Ongoing"}
                                  </span>
                                </div>
                                <span className="text-[#57564f]">
                                  <span className="px-2 py-0.5 rounded bg-[#faf8f3] border border-[#e6e1d5] text-[11px] mr-1.5">
                                    {ev.trigger === "tab_hidden" ? "Tab Hidden" : "Inactivity 5m+"}
                                  </span>
                                  <strong className="text-[#17181a]">{formatDurationCompact(ev.durationSeconds)}</strong>
                                </span>
                                <span className="text-[11px] px-2 py-0.5 rounded bg-[#faf8f3] border border-[#e6e1d5] text-[#57564f]">
                                  {ev.reason ? `Reason: ${ev.reason}` : "Awaiting Check-In"}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* 2. Side-by-Side: Weekly Roster (Left) & Timesheet Summary (Right) */}
                <div className="ems-schedule-dual-grid">
                  {/* Left Column: Weekly Schedule */}
                  <div className="ems-schedule-card-panel">
                    <div>
                      <span className="ems-section-kicker">Weekly Cadence</span>
                      <h3 className="text-white text-sm font-bold">This Week&apos;s Operating Schedule</h3>
                      <p className="text-xs text-[#a1a1aa] mt-0.5">
                        Assigned schedule for {currentViewEmp.name} (48.0 hrs standard)
                      </p>
                    </div>

                    <div className="space-y-2">
                      {weekData.days.map((day) => (
                        <div
                          key={day.dayName}
                          className={`ems-schedule-day-row ${day.isToday ? "is-today" : ""}`}
                        >
                          <div className="ems-day-info">
                            <span className={`ems-day-title ${day.isToday ? "text-[#ff7a5c]" : ""}`}>
                              {day.dayName} {day.isToday && "(Today)"}
                            </span>
                            <span className="ems-mode-pill-neutral">{day.mode}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-xs font-mono tabular-nums ${
                                day.record ? "text-[#17181a] font-semibold" : "text-[#a1a1aa]"
                              }`}
                            >
                              {day.timeWindowText}
                            </span>
                            {day.sessionCount > 1 && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#faf8f3] border border-[#e6e1d5] text-[#57564f]">
                                {day.sessionCount} sessions
                              </span>
                            )}
                          </div>
                          <span
                            className={`text-xs tabular-nums ${day.isActiveNow
                              ? "text-[#ff7a5c] font-semibold"
                              : day.isToday
                                ? "text-white font-medium"
                                : "text-white"
                              }`}
                          >
                            {day.statusText}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Key Timesheet Metrics & Policy */}
                  <div className="ems-schedule-card-panel">
                    <div>
                      <span className="ems-section-kicker">Overview</span>
                      <h3 className="text-white text-sm font-bold">Shift &amp; Attendance Metrics</h3>
                      <p className="text-xs text-[#a1a1aa] mt-0.5">
                        Current monthly verification status
                      </p>
                    </div>

                    <div className="ems-schedule-summary-box">
                      <span className="ems-summary-label">Total Hours This Week</span>
                      <span className="ems-summary-value tabular-nums">
                        {formatExactShiftDuration(weekData.totalSecondsWorked)}
                      </span>
                      <span className="ems-summary-sub tabular-nums">
                        {weekData.totalHours.toFixed(1)} / 48.0 hrs standard (
                        {Math.min(100, Math.round((weekData.totalSecondsWorked / (48 * 3600)) * 100))}%)
                      </span>
                    </div>

                    <div className="ems-schedule-summary-box">
                      <span className="ems-summary-label">Punctuality Rate</span>
                      <span className="ems-summary-value">{weekData.punctualityRate}% On-Time</span>
                      <span className="ems-summary-sub">
                        {weekData.tardiesCount === 0
                          ? "All shifts within grace window · 0 Tardies"
                          : `${weekData.tardiesCount} Late arrivals logged`}
                      </span>
                    </div>

                    <div className="ems-schedule-summary-box">
                      <span className="ems-summary-label">Workplace Standards</span>
                      <span className="text-xs text-white font-medium leading-relaxed mt-1">
                        • 15-minute grace window until 09:15 AM Colombo time
                      </span>
                      <span className="text-xs text-[#a1a1aa] leading-relaxed">
                        • Daily EOD sign-off submitted before 18:00
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Verified Attendance History Table */}
                <div className="ems-card ems-attendance-table-card">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div>
                      <span className="ems-section-kicker">Activity Log</span>
                      <h3 className="text-base font-bold text-white">
                        Timesheet History: {currentViewEmp.name}
                      </h3>
                      <p className="text-xs text-[#a1a1aa] mt-0.5">
                        Cryptographically verified timestamps for shifts and check-ins
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-[#f3efe6] p-1 border border-[#e6e1d5] rounded-lg">
                      <button
                        type="button"
                        onClick={() => setAttendanceFilter("all")}
                        className={`text-xs px-2.5 py-1 rounded transition-colors ${attendanceFilter === "all"
                          ? "bg-[#ff5a36] text-white font-semibold"
                          : "text-[#57564f] hover:text-[#17181a]"
                          }`}
                      >
                        All ({currentViewEmp.attendance.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttendanceFilter("Remote")}
                        className={`text-xs px-2.5 py-1 rounded transition-colors ${attendanceFilter === "Remote"
                          ? "bg-[#ff5a36] text-white font-semibold"
                          : "text-[#57564f] hover:text-[#17181a]"
                          }`}
                      >
                        Remote
                      </button>
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="text-xs px-2.5 py-1 rounded transition-colors text-[#71717a] opacity-50 cursor-not-allowed pointer-events-none select-none"
                        title="Office HQ (Access Disabled)"
                      >
                        Office HQ
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="ems-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Shift Window</th>
                          <th>Check-In</th>
                          <th>Check-Out</th>
                          <th>Total Hours</th>
                          <th>Location</th>
                          <th>Punctuality</th>
                          <th>Supervisor</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAttendance.map((rec, i) => (
                          <tr key={i}>
                            <td>
                              <strong className="text-white">{rec.date}</strong>
                            </td>
                            <td className="text-xs text-[#a1a1aa]">09:00 – 18:00</td>
                            <td className="font-mono text-white font-medium tabular-nums">
                              <span>{rec.checkIn}</span>
                              {rec.sessions && rec.sessions.length > 1 && (
                                <span className="ml-1.5 text-[10px] font-sans font-semibold px-1.5 py-0.5 rounded bg-[#faf8f3] border border-[#e6e1d5] text-[#57564f]">
                                  {rec.sessions.length}x
                                </span>
                              )}
                            </td>
                            <td className="font-mono text-white tabular-nums">
                              {rec.checkOut === "Active" ? (
                                <span className="text-[#ff7a5c] font-semibold">Active Shift</span>
                              ) : (
                                rec.checkOut
                              )}
                            </td>
                            <td className="font-mono text-xs text-[#a1a1aa] tabular-nums">
                              <div>
                                {formatExactShiftDuration(
                                  computeAttendanceWorkedSeconds(rec, currentClock.getTime())
                                )}
                                {rec.checkOut === "Active" && (
                                  <span className="ml-1 text-[10px] text-[#ff7a5c]">(Live)</span>
                                )}
                              </div>
                              {rec.telemetrySummary && (
                                <div className="text-[10.5px] text-emerald-700 font-sans mt-0.5">
                                  {rec.telemetrySummary.productivityPct}% Focus ·{" "}
                                  {formatDurationCompact(rec.telemetrySummary.activeSeconds)} active
                                </div>
                              )}
                            </td>
                            <td>
                              <span className="ems-workmode-tag">{rec.workMode}</span>
                            </td>
                            <td>
                              <span
                                className={`text-xs px-2 py-0.5 rounded border font-medium ${rec.status === "late"
                                  ? "bg-[#f4f4f5] border-[#d4d4d8] text-[#111315]"
                                  : "bg-[#f8f8f7] border-[#e4e4e7] text-[#111315]"
                                  }`}
                              >
                                {rec.status === "late" ? "Late Check-in" : "On-Time ✓"}
                              </span>
                            </td>
                            <td className="text-xs text-[#71717a]">
                              {currentViewEmp.supervisorName || "Thimathi D."} ✓
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ─────────────────────────────────────────────────────────────
          MODAL: ADD NEW EMPLOYEE / INTERN
      ───────────────────────────────────────────────────────────── */}
      {showAddEmpModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowAddEmpModal(false)}>
          <div className="ems-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <h3>Onboard New Employee / Intern Profile</h3>
              <button
                type="button"
                onClick={() => setShowAddEmpModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateEmployee} className="ems-modal-form">
              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyantha Silva"
                    value={newEmpName}
                    onChange={(e) => setNewEmpName(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. priyantha@creativexlab.online"
                    value={newEmpEmail}
                    onChange={(e) => setNewEmpEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Role Privilege *</label>
                  <select
                    value={newEmpRole}
                    onChange={(e) => setNewEmpRole(e.target.value as EmployeeRole)}
                    className="ems-select-styled"
                  >
                    <option value="employee">Employee / Intern</option>
                    <option value="supervisor">Supervisor</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div className="ems-form-group">
                  <label>Initial Password</label>
                  <input
                    type="text"
                    value={newEmpPassword}
                    onChange={(e) => setNewEmpPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Designation *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Business Development Intern"
                    value={newEmpDesignation}
                    onChange={(e) => setNewEmpDesignation(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Department</label>
                  <select
                    value={newEmpDepartment}
                    onChange={(e) => setNewEmpDepartment(e.target.value)}
                    className="ems-select-styled"
                  >
                    <option value="Business Development & Sales">Business Development &amp; Sales</option>
                    <option value="Cloud Infrastructure & Edge">Cloud Infrastructure &amp; Edge</option>
                    <option value="AI Systems & Machine Learning">AI Systems &amp; Machine Learning</option>
                    <option value="Creative Design & UI/UX">Creative Design &amp; UI/UX</option>
                    <option value="Executive Leadership">Executive Leadership</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Direct Supervisor(s)</label>
                  <input
                    type="text"
                    value={newEmpSupervisor}
                    onChange={(e) => setNewEmpSupervisor(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Contract Type</label>
                  <input
                    type="text"
                    value={newEmpContract}
                    onChange={(e) => setNewEmpContract(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAddEmpModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Save &amp; Create Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: ADD SUPERVISOR 1-ON-1 REVIEW
      ───────────────────────────────────────────────────────────── */}
      {showAddReviewModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowAddReviewModal(false)}>
          <div className="ems-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <h3>Record 1-on-1 Review for {currentViewEmp.name}</h3>
              <button
                type="button"
                onClick={() => setShowAddReviewModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddReview} className="ems-modal-form">
              <div className="ems-form-group">
                <label>Overall Sprint Rating (1 to 5 Stars)</label>
                <div className="ems-rating-selector">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className={`ems-star-btn ${star <= reviewRating ? "active" : ""}`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="ems-star-label">{reviewRating} / 5 Stars</span>
                </div>
              </div>

              <div className="ems-form-group">
                <label>Demonstrated Strengths &amp; Accomplishments *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Fast lead turnaround speed, professional phone calls with Australian clients..."
                  value={reviewStrengths}
                  onChange={(e) => setReviewStrengths(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label>Coaching &amp; Improvement Points</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Ensure CRM notes are completed immediately following the client call..."
                  value={reviewImprovements}
                  onChange={(e) => setReviewImprovements(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label>Goals &amp; Targets for Next Week</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Schedule 4 new discovery meetings for CreativeOS..."
                  value={reviewGoals}
                  onChange={(e) => setReviewGoals(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAddReviewModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Save &amp; Log Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: ADD NEW KPI TARGET
      ───────────────────────────────────────────────────────────── */}
      {showAddKpiModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowAddKpiModal(false)}>
          <div className="ems-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <h3>Assign New KPI Target to {currentViewEmp.name}</h3>
              <button
                type="button"
                onClick={() => setShowAddKpiModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddKpi} className="ems-modal-form">
              <div className="ems-form-group">
                <label>KPI Indicator Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. B2B Outbound Calls Completed"
                  value={kpiTitle}
                  onChange={(e) => setKpiTitle(e.target.value)}
                />
              </div>

              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Target Value *</label>
                  <input
                    type="number"
                    required
                    value={kpiTarget}
                    onChange={(e) => setKpiTarget(Number(e.target.value))}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Current Progress</label>
                  <input
                    type="number"
                    value={kpiCurrent}
                    onChange={(e) => setKpiCurrent(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="ems-form-row">
                <div className="ems-form-group">
                  <label>Measurement Unit</label>
                  <input
                    type="text"
                    placeholder="e.g. Qualified Leads, Demos, %"
                    value={kpiUnit}
                    onChange={(e) => setKpiUnit(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Weight (%)</label>
                  <input
                    type="number"
                    value={kpiWeight}
                    onChange={(e) => setKpiWeight(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="ems-form-group">
                <label>Evaluation Period</label>
                <input
                  type="text"
                  value={kpiPeriod}
                  onChange={(e) => setKpiPeriod(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label>Supervisor Guidance Notes</label>
                <textarea
                  rows={2}
                  placeholder="Instructions for achieving this KPI..."
                  value={kpiNotes}
                  onChange={(e) => setKpiNotes(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAddKpiModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Assign KPI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: UPDATE KPI PROGRESS
      ───────────────────────────────────────────────────────────── */}
      {showUpdateKpiModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowUpdateKpiModal(null)}>
          <div className="ems-modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <Target size={18} className="text-[#ff5a36]" />
                <h3>{isSupervisor ? "Assign Target & Progress" : `Update Progress: ${showUpdateKpiModal.kpi.title}`}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowUpdateKpiModal(null)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleUpdateKpiProgress} className="ems-modal-form">
              <div className="p-2.5 rounded-lg bg-[#faf8f3] border border-[#e6e1d5] mb-3 text-xs">
                <div className="text-[10px] uppercase font-semibold text-[#a1a1aa] tracking-wider">Indicator</div>
                <div className="text-white font-semibold mt-0.5">{showUpdateKpiModal.kpi.title}</div>
                <div className="text-[#71717a] mt-0.5">
                  Unit: {showUpdateKpiModal.kpi.unit || "Units"} · Target intern: {currentViewEmp.name}
                </div>
              </div>

              {isSupervisor && (
                <div className="ems-form-group">
                  <label>
                    Target Value ({showUpdateKpiModal.kpi.unit || "Units"}) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={kpiUpdateTargetVal || showUpdateKpiModal.kpi.target}
                    onChange={(e) => setKpiUpdateTargetVal(Math.max(1, Number(e.target.value)))}
                    className="ems-input"
                  />
                  <small className="text-[#71717a] text-[11px] block mt-1">
                    Supervisor assigned benchmark target for this sprint cycle.
                  </small>
                </div>
              )}

              <div className="ems-form-group">
                <label>
                  Current Progress ({showUpdateKpiModal.kpi.unit || "Units"}) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="0"
                    required
                    value={kpiUpdateVal}
                    onChange={(e) => setKpiUpdateVal(Math.max(0, Number(e.target.value)))}
                    className="ems-input flex-1"
                  />
                  {isSupervisor && (
                    <button
                      type="button"
                      onClick={() => setKpiUpdateVal(0)}
                      className="ems-btn-secondary px-2.5 text-xs text-[#a1a1aa] hover:text-white"
                      title="Reset current progress to 0"
                    >
                      <RotateCcw size={11} className="inline mr-1" /> Reset to 0
                    </button>
                  )}
                </div>
              </div>

              <div className="ems-modal-actions mt-4">
                <button
                  type="button"
                  onClick={() => setShowUpdateKpiModal(null)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  {isSupervisor ? "Save & Assign Target" : "Save Progress"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: ADD NEW B2B LEAD (BDI PIPELINE)
      ───────────────────────────────────────────────────────────── */}
      {showAddLeadModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowAddLeadModal(false)}>
          <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <Plus size={18} className="text-[#ff5a36]" />
                <h3>Log New B2B Sales Opportunity</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddLeadModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddNewLead} className="ems-modal-form">
              {isSupervisor && (
                <div className="ems-form-group ems-supervisor-assignment-box">
                  <label className="ems-assignee-label">
                    <UserCheck size={14} className="text-[#ff5a36]" />
                    Assign Opportunity To Intern / BD Staff *
                  </label>
                  <select
                    value={assigneeEmpId}
                    onChange={(e) => setAssigneeEmpId(e.target.value)}
                    className="ems-assignee-select"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} — {emp.designation} ({emp.employeeId})
                      </option>
                    ))}
                  </select>
                  <span className="ems-field-hint">
                    Direct assignment from Supervisor / Admin. The lead will appear in the chosen employee&apos;s pipeline and automatically increment their outbound KPI target.
                  </span>
                </div>
              )}

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Client / Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex HealthTech Solutions"
                    value={newLeadClient}
                    onChange={(e) => setNewLeadClient(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Contact Person &amp; Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Rohan Jayasuriya (CTO)"
                    value={newLeadContact}
                    onChange={(e) => setNewLeadContact(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Acquisition Channel</label>
                  <select
                    value={newLeadChannel}
                    onChange={(e) => setNewLeadChannel(e.target.value as LeadPipelineItem["channel"])}
                  >
                    <option value="LinkedIn">LinkedIn Outbound</option>
                    <option value="WhatsApp">WhatsApp Direct</option>
                    <option value="Email">Cold Email Campaign</option>
                    <option value="Referral">Inbound Referral</option>
                    <option value="Phone">Executive Phone Call</option>
                  </select>
                </div>
                <div className="ems-form-group">
                  <label>Target Corridor</label>
                  <select
                    value={newLeadCorridor}
                    onChange={(e) => setNewLeadCorridor(e.target.value as LeadPipelineItem["corridor"])}
                  >
                    <option value="Sri Lanka SME">Sri Lanka Enterprise &amp; SME</option>
                    <option value="Australia">Australia Nearshore (Sydney / Melbourne)</option>
                    <option value="United Kingdom">United Kingdom (London / FinTech)</option>
                    <option value="Global">Global / US Corridor</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Opportunity Category (KPI Sync)</label>
                  <select
                    value={newLeadDealType}
                    onChange={(e) => setNewLeadDealType(e.target.value as NonNullable<LeadPipelineItem["dealType"]>)}
                  >
                    <option value="project">B2B Software / Project</option>
                    <option value="subscription">Subscription Package</option>
                    <option value="physical">Physical Item / Hardware</option>
                  </select>
                </div>
                <div className="ems-form-group">
                  <label>Estimated Sprint Deal Value</label>
                  <input
                    type="text"
                    placeholder="e.g. LKR 850,000 or AUD 4,200"
                    value={newLeadValue}
                    onChange={(e) => setNewLeadValue(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-group">
                <label>Lead Notes &amp; Pain Points</label>
                <textarea
                  rows={2}
                  placeholder="Brief client context, tech stack requirements, or scheduled talk track..."
                  value={newLeadNotes}
                  onChange={(e) => setNewLeadNotes(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Log Lead &amp; Increment KPI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDIT B2B LEAD (BDI PIPELINE)
      ───────────────────────────────────────────────────────────── */}
      {showEditLeadModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowEditLeadModal(false)}>
          <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <Edit size={18} className="text-[#ff5a36]" />
                <h3>{isSupervisor ? "Edit B2B Sales Opportunity" : "Request Edit: Sales Opportunity"}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditLeadModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveEditLead} className="ems-modal-form">
              {!isSupervisor && (
                <div className="text-xs text-[#3f3f46] bg-[#f8f8f7] border border-[#e4e4e7] p-2.5 rounded-md flex items-center gap-2 mb-3">
                  <ShieldAlert size={15} className="text-[#71717a] flex-shrink-0" />
                  <span>
                    As an intern, your submitted edits will be dispatched to Supervisor ({currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) for approval before taking effect.
                  </span>
                </div>
              )}
              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Client / Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex HealthTech Solutions"
                    value={editLeadClient}
                    onChange={(e) => setEditLeadClient(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Contact Person &amp; Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Rohan Jayasuriya (CTO)"
                    value={editLeadContact}
                    onChange={(e) => setEditLeadContact(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Acquisition Channel</label>
                  <select
                    value={editLeadChannel}
                    onChange={(e) => setEditLeadChannel(e.target.value as LeadPipelineItem["channel"])}
                  >
                    <option value="LinkedIn">LinkedIn Outbound</option>
                    <option value="WhatsApp">WhatsApp Direct</option>
                    <option value="Email">Cold Email Campaign</option>
                    <option value="Referral">Inbound Referral</option>
                    <option value="Phone">Executive Phone Call</option>
                  </select>
                </div>
                <div className="ems-form-group">
                  <label>Target Corridor</label>
                  <select
                    value={editLeadCorridor}
                    onChange={(e) => setEditLeadCorridor(e.target.value as LeadPipelineItem["corridor"])}
                  >
                    <option value="Sri Lanka SME">Sri Lanka Enterprise &amp; SME</option>
                    <option value="Australia">Australia Nearshore (Sydney / Melbourne)</option>
                    <option value="United Kingdom">United Kingdom (London / FinTech)</option>
                    <option value="Global">Global / US Corridor</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Estimated Sprint Deal Value</label>
                  <input
                    type="text"
                    placeholder="e.g. LKR 850,000 or AUD 4,200"
                    value={editLeadValue}
                    onChange={(e) => setEditLeadValue(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Pipeline Stage</label>
                  <select
                    value={editLeadStage}
                    onChange={(e) => setEditLeadStage(e.target.value as LeadPipelineItem["stage"])}
                  >
                    <option value="New Lead">New Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Follow-up Needed">Follow-up Needed</option>
                    <option value="Demo Booked">Demo Booked</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Closed Won">
                      {isSupervisor ? "Closed Won (Approved 10% Incentive)" : "Closed Won (Requests Supervisor Sign-Off)"}
                    </option>
                    <option value="Not Interested">Not Interested</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-group">
                <label>Next Follow-Up / Schedule</label>
                <input
                  type="text"
                  placeholder="e.g. Tomorrow · Follow-up Call or Today · Pending Outreach"
                  value={editLeadFollowUp}
                  onChange={(e) => setEditLeadFollowUp(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label>Lead Notes &amp; Pain Points</label>
                <textarea
                  rows={2}
                  placeholder="Brief client context, tech stack requirements, or scheduled talk track..."
                  value={editLeadNotes}
                  onChange={(e) => setEditLeadNotes(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowEditLeadModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  {isSupervisor ? "Save Changes" : "Submit Edits for Supervisor Approval"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EDIT EMPLOYEE PROFILE (REALTIME SYNC)
      ───────────────────────────────────────────────────────────── */}
      {showEditProfileModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowEditProfileModal(false)}>
          <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <Edit size={18} className="text-[#ff5a36]" />
                <h3>Edit Employee Profile Details</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditProfileModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveEditProfile} className="ems-modal-form">
              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editProfileName}
                    onChange={(e) => setEditProfileName(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Designation / Role Title *</label>
                  <input
                    type="text"
                    required
                    value={editProfileDesignation}
                    onChange={(e) => setEditProfileDesignation(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={editProfileDepartment}
                    onChange={(e) => setEditProfileDepartment(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Direct Supervisor(s)</label>
                  <input
                    type="text"
                    value={editProfileSupervisor}
                    onChange={(e) => setEditProfileSupervisor(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Work Location &amp; Hours</label>
                  <input
                    type="text"
                    value={editProfileWorkLocation}
                    onChange={(e) => setEditProfileWorkLocation(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Contact Phone</label>
                  <input
                    type="text"
                    value={editProfilePhone}
                    onChange={(e) => setEditProfilePhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Contract Agreement</label>
                  <input
                    type="text"
                    value={editProfileContract}
                    onChange={(e) => setEditProfileContract(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Assigned Corridors / Territory</label>
                  <input
                    type="text"
                    value={editProfileTerritory}
                    onChange={(e) => setEditProfileTerritory(e.target.value)}
                  />
                </div>
              </div>

              <div className="ems-form-group">
                <label>Operational Focus / Bio</label>
                <textarea
                  rows={2}
                  placeholder="Responsibilities, current mission, or key focus areas..."
                  value={editProfileBio}
                  onChange={(e) => setEditProfileBio(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowEditProfileModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Save &amp; Sync to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: ADD DAILY OPERATIONAL TASK (WORKFLOW)
      ───────────────────────────────────────────────────────────── */}
      {showAddTaskModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowAddTaskModal(false)}>
          <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <CheckSquare size={18} className="text-emerald" />
                <h3>Add Day-to-Day Operational Task</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddTaskModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddNewTask} className="ems-modal-form">
              {isSupervisor && (
                <div className="ems-form-group ems-supervisor-assignment-box">
                  <label className="ems-assignee-label">
                    <UserCheck size={14} className="text-emerald" />
                    Assign Workflow Task To Intern / Staff *
                  </label>
                  <select
                    value={assigneeEmpId}
                    onChange={(e) => setAssigneeEmpId(e.target.value)}
                    className="ems-assignee-select"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} — {emp.designation} ({emp.employeeId})
                      </option>
                    ))}
                  </select>
                  <span className="ems-field-hint">
                    Delegated task will appear in this employee&apos;s daily shift checklist with a supervisory delegation badge.
                  </span>
                </div>
              )}

              <div className="ems-form-group">
                <label>Task Deliverable / Action *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule discovery demo with Melbourne SaaS agency CTO"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label className="flex items-center justify-between">
                  <span>Scheduled Shift Date *</span>
                  {!isSupervisor && (
                    <span className="text-[10px] text-zinc-400 font-normal">Past dates restricted for employees</span>
                  )}
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="date"
                    required
                    min={!isSupervisor ? todayIsoDate : undefined}
                    value={
                      newTaskDate ||
                      (!isSupervisor && activeTaskDate < todayIsoDate
                        ? todayIsoDate
                        : (activeTaskDate !== "all" ? activeTaskDate : todayIsoDate))
                    }
                    onChange={(e) => {
                      if (!isSupervisor && e.target.value < todayIsoDate) {
                        showToast("Employees cannot select past dates for new tasks.");
                        setNewTaskDate(todayIsoDate);
                      } else {
                        setNewTaskDate(e.target.value);
                      }
                    }}
                    className="ems-input flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => setNewTaskDate(todayIsoDate)}
                    className="ems-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tomorrow = new Date();
                      tomorrow.setDate(tomorrow.getDate() + 1);
                      setNewTaskDate(formatLocalDate(tomorrow));
                    }}
                    className="ems-btn-secondary px-3 py-1.5 text-xs whitespace-nowrap"
                  >
                    Tomorrow
                  </button>
                </div>
                {!isSupervisor && (
                  <small className="text-[#71717a] text-[11px] block mt-1">
                    Employees can only schedule tasks for the active shift today or upcoming future dates.
                  </small>
                )}
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Scheduled Shift Time</label>
                  <input
                    type="text"
                    placeholder="e.g. 11:30 AM"
                    value={newTaskTime}
                    onChange={(e) => setNewTaskTime(e.target.value)}
                  />
                </div>
                <div className="ems-form-group">
                  <label>Category</label>
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value as DailyChecklistItem["category"])}
                  >
                    <option value="Outreach">Outreach (Cold &amp; Inbound)</option>
                    <option value="Follow-up">Client Follow-up</option>
                    <option value="Client Meeting">Client Meeting</option>
                    <option value="Client Call">Executive Client Call</option>
                    <option value="Research">Market Intel &amp; Research</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-grid-2">
                <div className="ems-form-group">
                  <label>Task Priority Level</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as "urgent" | "high" | "normal")}
                  >
                    <option value="normal">Normal / Routine</option>
                    <option value="high">High Priority</option>
                    <option value="urgent">Urgent / Critical Action</option>
                  </select>
                </div>
                <div className="ems-form-group">
                  <label>Target Shift Block</label>
                  <select
                    value={newTaskShift}
                    onChange={(e) => setNewTaskShift(e.target.value as "morning" | "afternoon" | "eod")}
                  >
                    <option value="morning">Morning Shift (09:00 – 12:00)</option>
                    <option value="afternoon">Afternoon Execution (12:00 – 17:00)</option>
                    <option value="eod">EOD Wrap &amp; Handover (17:00 – 18:00)</option>
                  </select>
                </div>
              </div>

              <div className="ems-form-group">
                <label>Operational Notes &amp; Success Criteria</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Client requested Next.js 15 SSR overview and pricing estimates..."
                  value={newTaskNotes}
                  onChange={(e) => setNewTaskNotes(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowAddTaskModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Add to Daily Workflow
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: SUBMIT EOD REPORT TO SUPERVISORS
      ───────────────────────────────────────────────────────────── */}
      {showEodModal && (
        <div className="ems-modal-backdrop" onClick={() => setShowEodModal(false)}>
          <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
            <div className="ems-modal-header">
              <div className="ems-modal-title-with-icon">
                <Send size={18} className="text-[#ff5a36]" />
                <h3>End-of-Day (EOD) Operations Handover &amp; Audit</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEodModal(false)}
                className="ems-modal-close"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitEodReport} className="ems-modal-form">
              <div className="ems-eod-summary-grid">
                <div className="ems-eod-stat-box">
                  <span className="lbl">Shift Date</span>
                  <strong className="val text-white tabular-nums">
                    {activeTaskDate !== "all" ? activeTaskDate : todayIsoDate}
                  </strong>
                  <small>Active Shift Reporting</small>
                </div>
                <div className="ems-eod-stat-box">
                  <span className="lbl">Deliverables Verified</span>
                  <strong className="val text-emerald tabular-nums">
                    {(currentViewEmp.checklist || []).filter((c) => {
                      const d = resolveChecklistItemDate(c, todayIsoDate);
                      const target = activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
                      return c.completed && d === target;
                    }).length} /{" "}
                    {(currentViewEmp.checklist || []).filter((c) => {
                      const d = resolveChecklistItemDate(c, todayIsoDate);
                      const target = activeTaskDate !== "all" ? activeTaskDate : todayIsoDate;
                      return d === target;
                    }).length}
                  </strong>
                  <small>Tasks Completed For Shift</small>
                </div>
                <div className="ems-eod-stat-box">
                  <span className="lbl">Assigned Reviewers</span>
                  <strong className="val text-white">
                    {(currentViewEmp.supervisorName || "Thimathi Dissanayaka")
                      .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                      .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                      .trim() || "Strategic Leadership"}
                  </strong>
                  <small>Strategic Sales &amp; Systems Leads</small>
                </div>
              </div>

              <div className="ems-form-group">
                <label>Key Accomplishments &amp; Client Milestones Today *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Sent revised milestone quote to Meridian Logistics Lanka; initiated outreach with 15 Australian tech agencies; prepped discovery walkthrough for Highland Teas."
                  value={eodSummaryNotes}
                  onChange={(e) => setEodSummaryNotes(e.target.value)}
                />
              </div>

              <div className="ems-form-group">
                <label>Blockers / High-Priority Plan for Tomorrow Morning Shift</label>
                <input
                  type="text"
                  placeholder="e.g. Awaiting client feedback on AEST timing; prep demo sandbox for London scaleup."
                  value={eodBlockersNotes}
                  onChange={(e) => setEodBlockersNotes(e.target.value)}
                />
              </div>

              <div className="ems-modal-actions">
                <button
                  type="button"
                  onClick={() => setShowEodModal(false)}
                  className="ems-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="ems-btn-primary">
                  Sign Off &amp; Submit EOD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: SUPERVISOR RESET INTERN DATA
      ───────────────────────────────────────────────────────────── */}
      {showResetInternModal && (() => {
        const modalTargetIntern =
          employees.find((e) => e.id === resetTargetEmpId) ||
          employees.find((e) => e.role === "employee") ||
          employees.find((e) => e.id === "emp-bdi-001") ||
          currentViewEmp;
        const candidateInterns = employees.filter((e) => e.role === "employee");

        return (
          <div className="ems-modal-backdrop" onClick={() => setShowResetInternModal(false)}>
            <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
              <div className="ems-modal-header">
                <div className="ems-modal-title-with-icon">
                  <RotateCcw size={18} className="text-[#ff5a36]" />
                  <h3>Supervisor Control: Reset Intern Sprint Data</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResetInternModal(false)}
                  className="ems-modal-close"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={(e) => handleSupervisorResetSubmit(e, false)} className="ems-modal-form">
                {/* Target Supervised Intern Banner / Selector */}
                <div className="p-3 rounded-lg bg-[#faf8f3] border border-[#e6e1d5] mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-[#a1a1aa] uppercase tracking-wider">Supervised Intern Target</div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      {modalTargetIntern.name} <span className="font-mono text-xs text-zinc-400">({modalTargetIntern.employeeId})</span>
                    </div>
                    <div className="text-xs text-[#71717a] mt-0.5">{modalTargetIntern.designation}</div>
                  </div>
                  {candidateInterns.length > 1 ? (
                    <select
                      value={modalTargetIntern.id}
                      onChange={(e) => setResetTargetEmpId(e.target.value)}
                      className="bg-white border border-[#d9d3c4] text-[#17181a] text-xs rounded-lg px-2.5 py-1.5 focus:outline-none"
                    >
                      {candidateInterns.map((ci) => (
                        <option key={ci.id} value={ci.id}>
                          {ci.name} ({ci.employeeId})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#e6e1d5] text-[#3f3f3b] font-medium">
                      Active Intern
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#a0a5a0] mb-3 leading-relaxed">
                  As supervisor, you can reset sprint metrics, sales leads, or daily tasks for{" "}
                  <strong className="text-white">{modalTargetIntern.name}</strong> ({modalTargetIntern.employeeId}) to prepare for a new month or sprint cycle.
                </p>

                <div className="ems-form-group">
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-white">
                    <input
                      type="checkbox"
                      checked={resetOptionKpis}
                      onChange={(e) => setResetOptionKpis(e.target.checked)}
                      className="rounded border-[#d9d3c4] bg-white text-[#ff5a36] focus:ring-0"
                    />
                    <span>Reset Monthly KPI Metrics (Leads Logged &amp; Demos Scheduled to 0)</span>
                  </label>
                  <small className="text-[#71717a] text-xs block pl-6">
                    Sets Monthly Leads Logged to 0 and Discovery Demos Scheduled to 0 for {modalTargetIntern.name}.
                  </small>
                  {resetOptionKpis && (
                    <div className="pl-6 pt-3 pb-1">
                      <div className="text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                        Assign New Sprint Targets (Optional)
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                            Monthly Leads Target
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={resetLeadsTarget}
                            onChange={(e) => setResetLeadsTarget(Math.max(1, Number(e.target.value)))}
                            className="bg-white border border-[#d9d3c4] text-[#17181a] text-xs rounded-lg px-2.5 py-1.5 w-full focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                            Discovery Demos Target
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={resetDemosTarget}
                            onChange={(e) => setResetDemosTarget(Math.max(1, Number(e.target.value)))}
                            className="bg-white border border-[#d9d3c4] text-[#17181a] text-xs rounded-lg px-2.5 py-1.5 w-full focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="ems-form-group">
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-white">
                    <input
                      type="checkbox"
                      checked={resetOptionPipeline}
                      onChange={(e) => setResetOptionPipeline(e.target.checked)}
                      className="rounded border-[#d9d3c4] bg-white text-[#ff5a36] focus:ring-0"
                    />
                    <span>Reset B2B Sales Pipeline (Set Active Pipeline Value &amp; Incentive to LKR 0)</span>
                  </label>
                  <small className="text-[#71717a] text-xs block pl-6">
                    Clears all current pipeline leads for {modalTargetIntern.name}, resetting pipeline value and incentive commissions to 0.
                  </small>
                </div>

                <div className="ems-form-group">
                  <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-white">
                    <input
                      type="checkbox"
                      checked={resetOptionChecklist}
                      onChange={(e) => setResetOptionChecklist(e.target.checked)}
                      className="rounded border-[#d9d3c4] bg-white text-[#ff5a36] focus:ring-0"
                    />
                    <span>Reset Daily Outreach Tasks Checklist</span>
                  </label>
                  <small className="text-[#71717a] text-xs block pl-6">
                    Marks all daily tasks as uncompleted for a fresh shift.
                  </small>
                </div>

                <div className="ems-modal-actions mt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => handleSupervisorResetSubmit(undefined, true)}
                    className="ems-btn-secondary border-red-500/40 text-red-400 hover:bg-red-500/10"
                  >
                    Full Reset (All to 0)
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowResetInternModal(false)}
                      className="ems-btn-secondary"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="ems-btn-primary">
                      Apply Reset
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        );
      })()}

      {/* ─────────────────────────────────────────────────────────────
          RIGHT-SIDE DRAWER: HR PROFILE & GOVERNANCE DOSSIER
      ───────────────────────────────────────────────────────────── */}
      {showProfileDrawer && session && currentViewEmp && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
          onClick={() => setShowProfileDrawer(false)}
        >
          <div
            className="relative w-full max-w-4xl h-full overflow-y-auto bg-[#f6f3eb] border-l border-[#e6e1d5] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#e6e1d5]">
              <div className="flex items-center gap-2.5">
                <Briefcase size={17} className="text-[#ff5a36]" />
                <h3 className="text-base font-semibold text-[#17181a] m-0">
                  Employee HR Profile &amp; Governance Dossier
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileDrawer(false)}
                className="ems-modal-close"
                aria-label="Close Profile Drawer"
              >
                &times;
              </button>
            </div>

            <div className="ems-hr-profile-hero">
              <div className="ems-hr-identity-header">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="ems-hr-avatar-wrap">
                    <div className="ems-hr-avatar">
                      {currentViewEmp.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  </div>

                  <div className="ems-hr-meta-main">
                    <div className="ems-hr-title-wrap">
                      <h2>{currentViewEmp.name}</h2>
                      <span className="ems-hr-badge-id">{currentViewEmp.employeeId}</span>
                      <span className="ems-hr-status-pill">
                        {currentViewEmp.role === "employee" ? "Active · Internship" : "Full-Time Active"}
                      </span>
                      <span className="ems-hr-band-pill">
                        {currentViewEmp.role === "admin"
                          ? "Executive Tier · L5"
                          : currentViewEmp.role === "supervisor"
                            ? "Band L3 · Management"
                            : "Band L1 · Associate"}
                      </span>
                    </div>

                    <div className="ems-hr-designation-line">
                      <span className="ems-hr-designation-text">{currentViewEmp.designation}</span>
                      <span className="text-white/30">·</span>
                      <span className="ems-hr-department-text">{currentViewEmp.department}</span>
                    </div>

                    <div className="ems-hr-contact-strip">
                      <div className="ems-hr-contact-item">
                        <Mail size={13} className="text-[#a1a1aa]" />
                        <a href={`mailto:${currentViewEmp.email}`} className="ems-hr-contact-item text-link">
                          {currentViewEmp.email}
                        </a>
                      </div>
                      {currentViewEmp.phone && (
                        <div className="ems-hr-contact-item">
                          <Phone size={13} className="text-[#a1a1aa]" />
                          <a href={`tel:${currentViewEmp.phone.replace(/\s+/g, '')}`} className="ems-hr-contact-item text-link">
                            {currentViewEmp.phone}
                          </a>
                        </div>
                      )}
                      <div className="ems-hr-contact-item">
                        <MapPin size={13} className="text-[#a1a1aa]" />
                        <span>Colombo Operations Center (UTC+05:30)</span>
                      </div>
                      <div className="ems-hr-contact-item">
                        <Calendar size={13} className="text-[#a1a1aa]" />
                        <span>
                          {(() => {
                            if (!currentViewEmp.joiningDate) return "Active Standing";
                            const start = new Date(currentViewEmp.joiningDate);
                            const now = new Date();
                            const diffMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
                            if (diffMonths < 1) {
                              const diffDays = Math.max(1, Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
                              return `${diffDays} days active (Joined ${currentViewEmp.joiningDate})`;
                            }
                            const years = Math.floor(diffMonths / 12);
                            const months = diffMonths % 12;
                            if (years === 0) return `${months} mos active (Joined ${currentViewEmp.joiningDate})`;
                            if (months === 0) return `${years} yr${years > 1 ? "s" : ""} tenure (Joined ${currentViewEmp.joiningDate})`;
                            return `${years} yr${years > 1 ? "s" : ""} ${months} mo${months > 1 ? "s" : ""} tenure (Joined ${currentViewEmp.joiningDate})`;
                          })()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ems-hr-appraisal-box">
                  <div className="ems-hr-appraisal-top">
                    <div>
                      <div className="ems-hr-appraisal-val">{overallKpiScore}%</div>
                      <div className="ems-hr-appraisal-lbl">Appraisal KPI Score</div>
                    </div>
                    <div className="ems-hr-appraisal-grade">
                      <strong>{overallKpiScore >= 100 ? "Grade A+" : overallKpiScore >= 85 ? "Grade A" : "Grade B"}</strong>
                      <small>{overallKpiScore >= 100 ? "Exceeding Expectations" : "Target Achieved"}</small>
                    </div>
                  </div>
                  <div className="ems-hr-appraisal-footer">
                    <span>Q4 2026 Appraisal Cycle</span>
                    <span className="ems-hr-appraisal-tag">Evaluation Active</span>
                  </div>
                </div>
              </div>

              <div className="ems-hr-exec-grid">
                <div className="ems-hr-exec-panel">
                  <div className="ems-hr-exec-panel-head">
                    <div className="ems-hr-exec-panel-title">
                      <Building size={14} />
                      <span>Organizational &amp; Employment Structure</span>
                    </div>
                    <span className="ems-hr-exec-panel-tag">
                      {currentViewEmp.role === "admin" ? "CC-EXEC-01" : "CC-BD-04"}
                    </span>
                  </div>
                  <div className="ems-hr-exec-rows">
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Reporting Line</span>
                      <div className="ems-hr-exec-value">
                        {(() => {
                          let cleanedSupervisor = (currentViewEmp.supervisorName || "")
                            .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
                            .replace(/Dinithi/gi, "Thimathi Dissanayaka")
                            .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
                            .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
                            .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
                            .trim();
                          if (currentViewEmp.id === "emp-bdi-001" && (!cleanedSupervisor || cleanedSupervisor.toLowerCase().includes("dinithi"))) {
                            cleanedSupervisor = "Thimathi Dissanayaka (Head Of Engineering and Business Development)";
                          }
                          return cleanedSupervisor ? (
                            <>
                              <div>{cleanedSupervisor}</div>
                              <span className="ems-hr-exec-sub">
                                {currentViewEmp.role === "admin"
                                  ? "Creativex Technology Board of Directors"
                                  : "Strategic Leadership & Solutions Engineering"}
                              </span>
                            </>
                          ) : (
                            <div>
                              {currentViewEmp.role === "admin"
                                ? "Creativex Technology Board of Directors"
                                : "Strategic Leadership & Solutions Engineering"}
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Department &amp; Unit</span>
                      <div className="ems-hr-exec-value">
                        <div>{currentViewEmp.department}</div>
                        <span className="ems-hr-exec-sub">Colombo Operations Hub</span>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Employment Agreement</span>
                      <div className="ems-hr-exec-value">
                        <div>{currentViewEmp.contractType}</div>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Operating Schedule</span>
                      <div className="ems-hr-exec-value">
                        <div>09:00 – 18:00 (Colombo Time)</div>
                        <span className="ems-hr-exec-sub">Monday to Saturday · Standard 48h/wk</span>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Work Location</span>
                      <div className="ems-hr-exec-value">
                        <div>{currentViewEmp.workLocation}</div>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Assigned Corridors</span>
                      <div className="ems-hr-exec-value">
                        <div>{currentViewEmp.allocatedTerritory || "Sri Lanka SMEs, Australia & UK Tech"}</div>
                        <span className="ems-hr-exec-sub">Outbound B2B Discovery &amp; Solution Scoping</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ems-hr-exec-panel">
                  <div className="ems-hr-exec-panel-head">
                    <div className="ems-hr-exec-panel-title">
                      <ShieldCheck size={14} />
                      <span>Compensation, Governance &amp; Clearances</span>
                    </div>
                    <span className="ems-hr-exec-panel-tag">Clearance Level 2</span>
                  </div>
                  <div className="ems-hr-exec-rows">
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Remuneration Model</span>
                      <div className="ems-hr-exec-value">
                        <div>
                          {currentViewEmp.role === "employee"
                            ? "Monthly Corporate Stipend + 10% Closed-Won Commission"
                            : currentViewEmp.role === "supervisor"
                              ? "Executive Monthly Salary + Team Overrides"
                              : "Executive Director Remuneration"}
                        </div>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Disbursement Cycle</span>
                      <div className="ems-hr-exec-value">
                        <div>Monthly Direct Wire · Disbursed on 28th</div>
                        <span className="ems-hr-exec-sub">LKR / Direct Bank Transfer</span>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Leave Entitlement</span>
                      <div className="ems-hr-exec-value">
                        <div>
                          {currentViewEmp.role === "employee"
                            ? "Study & Exam Leave (3 Days Available)"
                            : "14 Annual (11 Avail) · 7 Casual (5 Avail)"}
                        </div>
                      </div>
                    </div>
                    <div className="ems-hr-exec-row">
                      <span className="ems-hr-exec-label">Sign-Off &amp; Authority</span>
                      <div className="ems-hr-exec-value">
                        <div>
                          {currentViewEmp.role === "supervisor"
                            ? "Up to LKR 2,500,000 Milestone Authority"
                            : currentViewEmp.role === "admin"
                              ? "Unrestricted Executive Board Authority"
                              : "Milestone Intake & Discovery Scoping"}
                        </div>
                        <span className="ems-hr-exec-sub">
                          Escalation: Executive Office · Same-Day Resolution
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="ems-hr-clearance-section">
                    <div className="ems-hr-clearance-head">Active Clearances &amp; Legal Undertakings</div>
                    <div className="ems-hr-clearance-grid">
                      <div className="ems-hr-clearance-item">
                        <CheckCircle2 size={14} />
                        <div className="ems-hr-clearance-text">
                          <strong>Corporate NDA</strong>
                          <span>Active on File</span>
                        </div>
                      </div>
                      <div className="ems-hr-clearance-item">
                        <CheckCircle2 size={14} />
                        <div className="ems-hr-clearance-text">
                          <strong>IP Assignment</strong>
                          <span>100% Creativex Technology</span>
                        </div>
                      </div>
                      <div className="ems-hr-clearance-item">
                        <CheckCircle2 size={14} />
                        <div className="ems-hr-clearance-text">
                          <strong>PDPA Level 2</strong>
                          <span>Operator Clearance</span>
                        </div>
                      </div>
                      <div className="ems-hr-clearance-item">
                        <CheckCircle2 size={14} />
                        <div className="ems-hr-clearance-text">
                          <strong>Workstation</strong>
                          <span>Encrypted Profile</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          MODAL: EMPLOYEE INACTIVITY CHECK-IN POPUP
      ───────────────────────────────────────────────────────────── */}
      {showIdleAlertModal && session?.role === "employee" && (() => {
        const effIdle = computeEffectiveActivityStatus(
          liveActivityTelemetry || undefined,
          currentClock.getTime()
        );
        const idleElapsed = Math.max(
          ACTIVITY_IDLE_THRESHOLD_SECONDS,
          effIdle.liveIdleSeconds || ACTIVITY_IDLE_THRESHOLD_SECONDS
        );
        const quickReasons = [
          "Working in Portal",
          "Client Call / WhatsApp",
          "External Research / Pitch Prep",
          "Short Break",
        ];

        return (
          <div className="ems-modal-backdrop">
            <div className="ems-modal-card modal-md" onClick={(e) => e.stopPropagation()}>
              <div className="ems-modal-header">
                <div className="flex items-center gap-2">
                  <BellRing size={18} className="text-[#ff5a36]" />
                  <h3>Inactivity Check-In Required</h3>
                </div>
              </div>

              <div className="ems-modal-form space-y-4">
                <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300/80 text-xs text-amber-950 leading-relaxed">
                  <strong>No system interaction detected for {formatDurationCompact(idleElapsed)}.</strong>{" "}
                  Your assigned supervisor ({currentViewEmp.supervisorName || "Thimathi Dissanayaka"}) has been notified of this idle period in real time.
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-[#faf8f3] border border-[#e6e1d5]">
                    <div className="text-[11px] uppercase tracking-wider text-[#71717a] font-semibold">
                      Active Today
                    </div>
                    <div className="text-base font-bold text-[#17181a] tabular-nums mt-0.5">
                      {formatDurationCompact(liveActivityTelemetry?.activeSecondsToday ?? 0)}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#faf8f3] border border-[#e6e1d5]">
                    <div className="text-[11px] uppercase tracking-wider text-[#71717a] font-semibold">
                      Idle Duration
                    </div>
                    <div className="text-base font-bold text-red-700 tabular-nums mt-0.5">
                      {formatDurationCompact(idleElapsed)}
                    </div>
                  </div>
                </div>

                <div className="ems-form-group">
                  <label>WFH Activity Reason (Logged for Supervisor Review)</label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {quickReasons.map((reason) => (
                      <button
                        key={reason}
                        type="button"
                        onClick={() => setIdleAwayReason(reason)}
                        className={`text-xs px-2.5 py-1.5 rounded-md border transition-colors ${
                          idleAwayReason === reason
                            ? "bg-[#ff5a36] text-white border-[#ff5a36] font-semibold"
                            : "bg-white text-[#57564f] border-[#e6e1d5] hover:text-[#17181a]"
                        }`}
                      >
                        {reason}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Optional note on what you were working on..."
                    value={idleAwayReason}
                    onChange={(e) => setIdleAwayReason(e.target.value)}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleResumeFromIdle}
                    className="ems-btn-primary"
                  >
                    <Activity size={14} />
                    <span>Resume Active Session</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

