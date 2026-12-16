import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  initialDrives,
  initialFacultyMonitors,
  initialMarks,
  initialStudentProfile,
  initialUpdates,
} from "../data/mockPlacementData";
import type {
  DriveStatus,
  FacultyMonitor,
  PlacementDrive,
  PlacementUpdate,
  StudentProfile,
  SubjectMark,
  UpdateCategory,
} from "../types/placement";

interface PlacementState {
  student: StudentProfile;
  marks: SubjectMark[];
  drives: PlacementDrive[];
  updates: PlacementUpdate[];
  monitors: FacultyMonitor[];
}

const initialState: PlacementState = {
  student: initialStudentProfile,
  marks: initialMarks,
  drives: initialDrives,
  updates: initialUpdates,
  monitors: initialFacultyMonitors,
};

const placementSlice = createSlice({
  name: "placement",
  initialState,
  reducers: {
    applyToDrive: (state, action: PayloadAction<string>) => {
      const drive = state.drives.find((d) => d.id === action.payload);
      if (!drive || drive.studentStatus !== "Not Applied") {
        return;
      }
      drive.studentStatus = "Applied";
      drive.applicantCount += 1;
    },
    assignDriveMonitor: (
      state,
      action: PayloadAction<{
        driveId: string;
        monitorId: string | null;
        notes?: string;
      }>
    ) => {
      const drive = state.drives.find((d) => d.id === action.payload.driveId);
      if (!drive) {
        return;
      }

      if (!action.payload.monitorId) {
        drive.assignedMonitorId = null;
        drive.assignedMonitorName = null;
      } else {
        const monitor = state.monitors.find(
          (m) => m.id === action.payload.monitorId
        );
        if (monitor) {
          drive.assignedMonitorId = monitor.id;
          drive.assignedMonitorName = monitor.name;
        }
      }

      if (action.payload.notes !== undefined) {
        drive.monitorNotes = action.payload.notes;
      }
    },
    updateDriveStatus: (
      state,
      action: PayloadAction<{ driveId: string; status: DriveStatus }>
    ) => {
      const drive = state.drives.find((d) => d.id === action.payload.driveId);
      if (drive) {
        drive.status = action.payload.status;
      }
    },
    addPlacementDrive: (
      state,
      action: PayloadAction<{
        company: string;
        role: string;
        packageLpa: number;
        driveDate: string;
        venue: string;
        minCgpa: number;
        maxBacklogs: number;
        departments: string[];
        monitorId: string | null;
        monitorNotes: string;
      }>
    ) => {
      const monitor = action.payload.monitorId
        ? state.monitors.find((m) => m.id === action.payload.monitorId) ?? null
        : null;

      const newDrive: PlacementDrive = {
        id: `DRV-${100 + state.drives.length + 1}`,
        company: action.payload.company,
        role: action.payload.role,
        packageLpa: action.payload.packageLpa,
        driveDate: action.payload.driveDate,
        venue: action.payload.venue,
        minCgpa: action.payload.minCgpa,
        maxBacklogs: action.payload.maxBacklogs,
        departments: action.payload.departments,
        status: "Upcoming",
        assignedMonitorId: monitor?.id ?? null,
        assignedMonitorName: monitor?.name ?? null,
        monitorNotes:
          action.payload.monitorNotes.trim() ||
          (monitor
            ? `Assigned to ${monitor.name} for drive supervision.`
            : "Awaiting faculty monitor assignment."),
        applicantCount: 0,
        studentStatus: "Not Applied",
      };

      state.drives.unshift(newDrive);
    },
    addPlacementUpdate: (
      state,
      action: PayloadAction<{
        title: string;
        message: string;
        category: UpdateCategory;
        postedBy: string;
        driveId?: string;
      }>
    ) => {
      const newUpdate: PlacementUpdate = {
        id: `UPD-${Date.now()}`,
        driveId: action.payload.driveId || undefined,
        title: action.payload.title,
        message: action.payload.message,
        category: action.payload.category,
        postedBy: action.payload.postedBy,
        postedAt: "Just now",
      };
      state.updates.unshift(newUpdate);
    },
  },
});

export const {
  applyToDrive,
  assignDriveMonitor,
  updateDriveStatus,
  addPlacementDrive,
  addPlacementUpdate,
} = placementSlice.actions;

export default placementSlice.reducer;
