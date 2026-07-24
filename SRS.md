# Software Requirements Specification (SRS)
## Crime Intelligence OS (CIOS)
### *The AI Operating System for Modern Law Enforcement.*

---

### 1. Executive Summary
**Crime Intelligence OS (CIOS)** is a state-of-the-art, full-stack investigative operating system designed specifically for state police departments, national security agencies, and commissioner bureaus. Unlike traditional, passive CRUD record systems, CIOS functions as an active cognitive partner. It transforms raw incident briefs (FIRs), call detail records (CDRs), ballistic telemetry, and syndicate databases into real-time operational maps, organization charts, and automated court-ready dossiers. By harnessing Google Gemini's advanced text-understanding and vector correlation models, CIOS eliminates administrative backlogs, solves cross-jurisdictional crime clusters, and optimizes physical patrol squad dispatch.

---

### 2. Problem Statement
Modern law enforcement agencies operate in high-pressure environments plagued by:
- **Data Silos**: Cross-jurisdictional records (FIRs) remain locked in localized, non-searchable databases.
- **M.O. Blindness**: Syndicate crime rings (e.g., cell towers, money mules) exploit the lack of temporal or geographical correlation models across state boundaries.
- **Administrative Backlogs**: Officers spend up to 40% of active shifts drafting custody dossiers, court briefs, and interrogation strategies manually.
- **Static Dispatching**: Squad car patrolling occurs on historical, rigid schedules rather than adaptive, predictive real-time probabilities.

---

### 3. Existing System
Current systems like CCTNS (Crime and Criminal Tracking Network & Systems) act as basic databases:
- Require manual, exact keyword matching for queries (no semantic search).
- Rely on manual inspection of text narratives to spot related cases.
- Lack integrated visualization layers (e.g., SVG-based dynamic connection meshes, live vector checkposts).
- Expose sensitive intelligence data to unauthorized access due to lack of strict clearance-level segmentation.

---

### 4. Proposed System
CIOS introduces an immersive, full-stack dashboard with a futuristic, glass-morphic visual language:
- **Natural Language Search**: Real-time database queries parsed using Gemini models into strict database query filters.
- **Interactive Battle-Map**: A responsive coordinate HUD visualizing active checking posts, patrol sectors, and incident rings.
- **Floating AI Copilot**: A persistent chat terminal that retains context and can analyze case files on demand.
- **Automated Intelligence Dossier Generator**: Generates trial-ready briefs, suspect profiles, and interrogation outlines in seconds.
- **Dynamic Patrol Grid**: Recommends real-time, high-priority squad routing based on localized crime density logs.

---

### 5. User Personas
#### Persona A: Commissioner Roy (Strategic Bureau)
- **Role**: Commissioner of NCR Division.
- **Goal**: Identify syndicate networks, compile regional trends, and coordinate inter-district raids.
- **Pain Point**: Overwhelmed by raw numbers; needs immediate, high-level summaries.

#### Persona B: Sub-Inspector Patil (Investigative Field Unit)
- **Role**: Primary Case Officer.
- **Goal**: Draft bulletproof interrogation outlines, link active suspects to unsolved break-ins, and inspect latent physical evidence.
- **Pain Point**: Spends hours writing reports; lacks immediate cross-district intelligence.

---

### 6. Functional Requirements
- **FR-1**: Natural Language Search must parse unstructured queries and return filtered FIR matches.
- **FR-2**: Real-time Interactive Tactical Map showing crime nodes, patrol sectors, and checkposts.
- **FR-3**: Automated FIR Summarizer parsing raw narratives into bulleted investigative summaries.
- **FR-4**: Case Similarity Engine calculating correlation score (%) based on Modus Operandi overlaps.
- **FR-5**: Criminal Relationship Network Graph demonstrating gang accomplice links and financial transactions.
- **FR-6**: Automated Suspect Dossier compiler formatting biometrics, addresses, and vehicles.
- **FR-7**: Real-time predictive Patrol Routing showing optimized waypoint dispatches.
- **FR-8**: Forensic CDR and ballistic report analyzer highlighting matches with high-risk suspects.

---

### 7. Non-Functional Requirements
- **NFR-1 (Security)**: Data-at-rest and Data-in-transit encryption. Strict Role-Based Access Control (RBAC).
- **NFR-2 (Performance)**: Map render frames must execute above 60fps; AI summarizer responses must stream or load in under 3.5 seconds.
- **NFR-3 (Visual Identity)**: Dark, high-contrast HUD aesthetic styled with premium Inter & JetBrains Mono typography, utilizing blurred card layers.

---

### 8. User Roles
- **Role A (Superintendent)**: Full write/modify clearance. Can change checking post positions and initiate regional dispatches.
- **Role B (Investigator)**: Read/Write clearance. Can input FIRs, run suspect dossiers, and generate AI outlines.
- **Role C (Field Agent)**: Read-Only clearance. Accesses map-coordinates, checking post updates, and patrol dispatches on mobile terminals.

---

### 9. Use Cases
```
  +------------------+         +----------------------------+
  |  Investigating   | ------> |  Run Natural Language Query |
  |     Officer      |         +----------------------------+
  +------------------+                       |
           |                                 v
           |                   +----------------------------+
           | ------>           | Generate AI Court Dossier  |
           |                   +----------------------------+
           |                                 |
           v                                 v
  +------------------+         +----------------------------+
  |  Regional        | ------> | Re-Route Patrol Fleet Grid |
  |  Commissioner    |         +----------------------------+
  +------------------+
```

---

### 10. System Modules
- **Core OS Dashboard Layout**: Hosts map HUD, floating copilot, and chronological timeline.
- **FIR Registry & Search Engine**: Holds natural language semantic matching pipelines.
- **Criminal Suspect Directory**: Tracks biometric data (Latent prints & DNA sequences).
- **AI Intelligence Suite**: Handles predictive patrolling, forensics, and trend analysis.
- **Macro Analytics Hub**: Features Area, Donut, and Bar charts for executive summaries.

---

### 11. Database Design
Below is the strict relational schema defined for PostgreSQL & Prisma matching CIOS requirements:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model PoliceStation {
  id        String   @id @default(uuid())
  name      String   @unique
  district  String
  latitude  Float
  longitude Float
  officers  Officer[]
  firs      FIR[]
}

model Officer {
  id           String        @id @default(uuid())
  name         String
  badgeNumber  String        @unique
  rank         String
  stationId    String
  station      PoliceStation @relation(fields: [stationId], references: [id])
  firsAssigned FIR[]
}

model Suspect {
  id                    String   @id @default(uuid())
  name                  String
  alias                 String   @default("None")
  age                   Int
  height                String
  identifyingMarks      String
  gangAffiliation       String   @default("None")
  status                String   // WANTED, IN_CUSTODY, FREE
  riskScore             Int      @default(0)
  address               String
  phoneNumbers          String[]
  vehiclesOwned         String[]
  fingerprintId         String   @unique
  dnaProfileId          String   @unique
  criminalRecordCount   Int      @default(0)
}

model FIR {
  id                         String        @id @default(uuid())
  firNumber                  String        @unique
  policeStationId            String
  policeStation              PoliceStation @relation(fields: [policeStationId], references: [id])
  complainantName            String
  dateOfOccurrence           DateTime
  dateOfReporting            DateTime
  placeOfOccurrence          String
  sections                   String[]
  description                String
  status                     String        // INVESTIGATION, CHARGE_SHEETED, CONVICTED
  severity                   String        // LOW, MEDIUM, HIGH, CRITICAL
  investigatingOfficerId     String
  investigatingOfficer       Officer       @relation(fields: [investigatingOfficerId], references: [id])
  accusedNames               String[]
}
```

---

### 12. API Design
#### 12.1 Get FIR Listings
- **Endpoint**: `/api/firs`
- **Method**: `GET`
- **Params**: `search`, `category`, `status`, `severity`
- **Response**: `{ firs: FIR[] }`

#### 12.2 Post Natural Language Query
- **Endpoint**: `/api/ai/nl-search`
- **Method**: `POST`
- **Body**: `{ query: string }`
- **Response**: `{ results: FIR[], explanation: string }`

#### 12.3 Post Case Summary Trigger
- **Endpoint**: `/api/ai/summarize-fir`
- **Method**: `POST`
- **Body**: `{ text: string }`
- **Response**: `{ summary: string }`

---

### 13. AI Modules (Google Gemini Engineering)
CIOS integrates 8 specialized server-side generative models:
- **Investigation Copilot (`/api/ai/chat`)**: Dual-turn system guiding interrogation strategies.
- **Similarity Engine (`/api/ai/similarity`)**: Compiles geo-spatial overlaps.
- **FIR Summarizer (`/api/ai/summarize-fir`)**: Reduces narrative overload into clean dossiers.
- **Report Generator (`/api/ai/generate-report`)**: Produces trial-ready court-room briefings.
- **Patrol Route Optimizer (`/api/ai/patrol-recommend`)**: Generates dynamically calculated coordinates.
- **Crime Trend Analyzer (`/api/ai/trend-analysis`)**: Synthesizes monthly intelligence briefings.
- **Evidence Summarizer (`/api/ai/summarize-evidence`)**: Audits latent forensic evidence.
- **Natural Language Search Translator (`/api/ai/nl-search`)**: Deconstructs query parameters.

---

### 14. Security Features
- **Strict Role Separation**: Field agents cannot access intelligence summaries.
- **Data Anonymization**: Suspect contact profiles are masked on basic search nodes.
- **Secure Key Access**: All Gemini API keys are retrieved server-side; zero public client exposition.

---

### 15. Technology Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion (motion/react), Lucide Icons, Recharts.
- **Backend**: Node.js, Express, tsx.
- **AI Integrations**: @google/genai TypeScript SDK.

---

### 16. Folder Structure
```
/
├── .env.example
├── server.ts                 # Express entry-point & API routes
├── SRS.md                    # Software Requirements Specification (this file)
├── src/
│   ├── App.tsx               # Main Dashboard Router & framework
│   ├── index.css             # Tailwind setup & Typography Imports
│   ├── types.ts              # Core TypeScript Interfaces
│   ├── dataStore.ts          # Procedural Data Generator
│   └── components/
│       ├── Sidebar.tsx       # Mini-expandable navigation sidebar
│       ├── TacticalMap.tsx   # Custom SVG Radar battle map
│       ├── AICopilot.tsx     # Persistent floating assistant panel
│       ├── IntelligenceFeed.tsx # Real-time alerts feed list
│       ├── NetworkGraph.tsx  # Interactive suspect organization layout
│       ├── CaseTimeline.tsx  # Dynamic case history vertical line
│       ├── FIRRegistry.tsx   # Core Cases log & search interface
│       ├── SuspectDossier.tsx # Suspect Mugshots & biometric details
│       ├── AIIntelEngine.tsx  # AI dispatch, forensics, and trend tool
│       └── AnalyticsPanel.tsx # Macro summary charts
```

---

### 17. Development Roadmap
- **Phase 1 (Interface Design)**: Done. Developed custom HUD interface, radar map sweeps, organization networks, and persistent AI copilot chat with voice indicators.
- **Phase 2 (Database Migration)**: Map the current procedural `dataStore.ts` to real Prisma PostgreSQL database.
- **Phase 3 (Mobile Dispatch App)**: Create companion PWA for patrol cruiser cars.

---

### 18. Deployment Architecture
CIOS compiles into highly optimized client files served via static Express server configurations inside Docker-wrapped Cloud Run instances. This guarantees auto-scaling under peak crime incident filings.

---

### 19. Future Scope
- **Real-Time ANPR API**: Feed live stream camera plates straight into checkpost vectors.
- **Facial Recognition matching**: Connect forensic camera triggers to suspect dossiers instantly.
