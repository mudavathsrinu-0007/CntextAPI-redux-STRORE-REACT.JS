export type UserRole = "student" | "faculty";

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

export interface StudentProfile {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  department: string;
  semester: number;
  cgpa: number;
  attendance: number;
  backlogs: number;
}

export interface SubjectMark {
  id: string;
  code: string;
  subject: string;
  semester: number;
  internal: number;
  external: number;
  total: number;
  grade: "O" | "A+" | "A" | "B+" | "B";
  credits: number;
}

export type DriveStatus = "Upcoming" | "Ongoing" | "Completed";

export type ApplicationStatus =
  | "Not Applied"
  | "Applied"
  | "Shortlisted"
  | "Selected"
  | "Rejected";

export interface PlacementDrive {
  id: string;
  company: string;
  role: string;
  packageLpa: number;
  driveDate: string;
  venue: string;
  minCgpa: number;
  maxBacklogs: number;
  departments: string[];
  status: DriveStatus;
  assignedMonitorId: string | null;
  assignedMonitorName: string | null;
  monitorNotes: string;
  applicantCount: number;
  studentStatus: ApplicationStatus;
}

export type UpdateCategory = "Drive Alert" | "Result" | "Schedule" | "General";

export interface PlacementUpdate {
  id: string;
  driveId?: string;
  title: string;
  message: string;
  category: UpdateCategory;
  postedBy: string;
  postedAt: string;
}

export interface FacultyMonitor {
  id: string;
  name: string;
  department: string;
  email: string;
  specialization: string;
}
