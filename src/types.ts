// ======================================================
// Crime Intelligence OS - Shared Types
// ======================================================

/* =====================================================
   FIR (First Information Report)
===================================================== */

export interface FIR {
  id: string;

  firNumber: string;

  category:
    | "THEFT"
    | "ROBBERY"
    | "HOMICIDE"
    | "CYBER_CRIME"
    | "FRAUD"
    | "NARCOTICS"
    | "SMUGGLING";

  severity:
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "CRITICAL";

  status:
    | "OPEN"
    | "UNDER_INVESTIGATION"
    | "CLOSED";

  description: string;

  dateOfOccurrence: string;

  placeOfOccurrence: string;

  district: string;

  policeStationId: string;

  investigatingOfficerId: string;

  investigatingOfficerName: string;

  sections: string[];

  accusedNames: string[];

  latitude: number;

  longitude: number;
}

/* =====================================================
   Suspect
===================================================== */

export interface Suspect {
  id: string;

  name: string;

  alias: string;

  gender:
    | "MALE"
    | "FEMALE"
    | "OTHER";

  age: number;

  address: string;

  district: string;

  phoneNumbers: string[];

  identifyingMarks: string;

  gangAffiliation: string;

  status:
    | "ACTIVE"
    | "WANTED"
    | "IN_CUSTODY"
    | "UNDER_SURVEILLANCE"
    | "RELEASED";

  riskScore: number;

  criminalRecordCount: number;

  linkedCaseIds: string[];

  lastKnownLatitude: number;

  lastKnownLongitude: number;

  photoUrl?: string;

  notes?: string;
}

/* =====================================================
   Evidence
===================================================== */

export interface Evidence {
  id: string;

  caseId: string;

  title: string;

  type:
    | "DOCUMENT"
    | "IMAGE"
    | "VIDEO"
    | "AUDIO"
    | "WEAPON"
    | "FORENSIC"
    | "DIGITAL"
    | "OTHER";

  description: string;

  collectedBy: string;

  collectedDate: string;

  location: string;

  forensicStatus:
    | "PENDING"
    | "UNDER_ANALYSIS"
    | "COMPLETED";

  chainOfCustody: string[];

  remarks?: string;
}
/* =====================================================
   Officer
===================================================== */

export interface Officer {
  id: string;

  name: string;

  badgeNumber: string;

  rank: string;

  stationId: string;

  department: string;

  phone: string;

  email: string;

  status:
    | "ACTIVE"
    | "ON_PATROL"
    | "OFF_DUTY"
    | "SUSPENDED";

  latitude?: number;

  longitude?: number;

  profileImage?: string;
}

/* =====================================================
   Vehicle
===================================================== */

export interface Vehicle {
  id: string;

  plateNumber: string;

  make: string;

  model: string;

  year: number;

  type:
    | "PATROL"
    | "SUV"
    | "BIKE"
    | "VAN"
    | "TRUCK";

  ownerName: string;

  stationId: string;

  assignedOfficerId?: string;

  status:
    | "AVAILABLE"
    | "ON_PATROL"
    | "UNDER_MAINTENANCE"
    | "SEIZED";

  latitude?: number;

  longitude?: number;

  photoUrl?: string;
}

/* =====================================================
   Police Station
===================================================== */

export interface PoliceStation {
  id: string;

  name: string;

  district: string;

  address: string;

  latitude: number;

  longitude: number;

  contactNumber: string;

  email: string;

  activeOfficersCount: number;

  jurisdictionArea: string[];

  status:
    | "ACTIVE"
    | "UNDER_MAINTENANCE";

  totalCases?: number;

  totalVehicles?: number;
}
/* =====================================================
   Criminal Network Link
===================================================== */

export interface NetworkLink {
  source: string;

  target: string;

  relationship:
    | "ASSOCIATE"
    | "GANG_MEMBER"
    | "FAMILY"
    | "FINANCIAL"
    | "COMMUNICATION"
    | "UNKNOWN";

  strength: number;

  confidence?: number;

  lastDetected?: string;
}

/* =====================================================
   Intelligence Alert
===================================================== */

export interface IntelligenceAlert {
  id: string;

  title: string;

  description: string;

  severity:
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "CRITICAL";

  category:
    | "CRIME"
    | "CYBER"
    | "NARCOTICS"
    | "TERROR"
    | "FRAUD"
    | "GENERAL";

  createdAt: string;

  acknowledged: boolean;

  recommendedAction?: string;
}

/* =====================================================
   AI Chat
===================================================== */

export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

/* =====================================================
   Dashboard Analytics
===================================================== */

export interface ChartData {
  name: string;

  value: number;
}

export interface AnalyticsSummary {
  totalFIRs: number;

  totalSuspects: number;

  totalOfficers: number;

  totalStations: number;

  categoryChart: ChartData[];

  statusChart: ChartData[];

  monthlyTrendChart: ChartData[];

  suspectRiskChart: ChartData[];

  resolvedCases?: number;

  pendingCases?: number;

  criticalAlerts?: number;

  averageRiskScore?: number;
}
/* =====================================================
   Network Graph
===================================================== */

export interface NetworkGraphNode {
  id: string;

  name: string;

  alias: string;

  gang: string;

  status:
    | "ACTIVE"
    | "WANTED"
    | "IN_CUSTODY"
    | "UNDER_SURVEILLANCE"
    | "RELEASED";

  riskScore: number;

  x?: number;

  y?: number;

  latitude?: number;

  longitude?: number;

  photoUrl?: string;
}

export interface NetworkGraphResponse {
  nodes: NetworkGraphNode[];

  links: NetworkLink[];
}

/* =====================================================
   Dashboard Summary
===================================================== */

export interface DashboardSummary {
  totalCases: number;

  activeCases: number;

  solvedCases: number;

  totalSuspects: number;

  wantedSuspects: number;

  totalOfficers: number;

  activePatrols: number;

  intelligenceAlerts: number;
}

/* =====================================================
   AI Intelligence
===================================================== */

export interface AIRecommendation {
  id: string;

  title: string;

  description: string;

  priority:
    | "LOW"
    | "MEDIUM"
    | "HIGH"
    | "CRITICAL";

  confidence: number;

  generatedAt: string;
}

/* =====================================================
   Generic API Response
===================================================== */

export interface ApiResponse<T> {
  success: boolean;

  message?: string;

  data: T;
}

export interface PaginatedResponse<T> {
  items: T[];

  total: number;

  page: number;

  pageSize: number;

  totalPages: number;
}

/* =====================================================
   Utility Types
===================================================== */

export type RiskLevel =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type EntityStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "WANTED"
  | "IN_CUSTODY";

/* =====================================================
   End of Shared Types
===================================================== */