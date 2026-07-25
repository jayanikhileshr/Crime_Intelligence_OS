import {
  FIR,
  Suspect,
  PoliceStation,
  Evidence,
  IntelligenceAlert,
  Officer,
  Vehicle,
  NetworkLink,
} from "./types";

import firs from "./components/data/firs.json";
import suspects from "./components/data/suspects.json";
import stations from "./components/data/stations.json";
import evidence from "./components/data/evidence.json";
import alerts from "./components/data/alerts.json";

class DataStore {

  public firs: FIR[] = [];

  public suspects: Suspect[] = [];

  public stations: PoliceStation[] = [];

  public evidence: Evidence[] = [];

  public alerts: IntelligenceAlert[] = [];

  public officers: Officer[] = [];

  public vehicles: Vehicle[] = [];

  public networkLinks: NetworkLink[] = [];

  private initialized = false;

  constructor() {
    this.initialize();
  }

  initialize() {

    if (this.initialized) return;

    this.initialized = true;

this.firs = firs as unknown as FIR[];
this.suspects = suspects as unknown as Suspect[];
this.stations = stations as unknown as PoliceStation[];
this.evidence = evidence as unknown as Evidence[];
this.alerts = alerts as unknown as IntelligenceAlert[];
        // -------------------------
    // Dummy Officers
    // -------------------------

    this.officers = this.stations.map((station, index) => ({
      id: `OFF-${index + 1}`,
      name: `Inspector ${station.name.split(" ")[0]}`,
      badgeNumber: `TN-${1000 + index}`,
      rank: "Inspector",
      stationId: station.id,
      department: "Crime Branch",
      phone: `98765${String(index).padStart(5, "0")}`,
      email: `officer${index + 1}@crimeos.gov.in`,
      status: "ACTIVE",
      latitude: station.latitude,
      longitude: station.longitude,
    }));

    // -------------------------
    // Dummy Vehicles
    // -------------------------

    this.vehicles = this.stations.map((station, index) => ({
      id: `VEH-${index + 1}`,
      plateNumber: `TN-${10 + index}-AB-${1000 + index}`,
      make: "Mahindra",
      model: "Bolero",
      year: 2023,
      type: "SUV",
      ownerName: station.name,
      stationId: station.id,
      assignedOfficerId: this.officers[index]?.id,
      status: "AVAILABLE",
      latitude: station.latitude,
      longitude: station.longitude,
    }));

    // -------------------------
    // Network Links
    // -------------------------

    this.networkLinks = [];

    for (
      let i = 0;
      i < this.suspects.length - 1;
      i++
    ) {
      this.networkLinks.push({
        source: this.suspects[i].id,
        target: this.suspects[i + 1].id,
        relationship: "ASSOCIATE",
        strength: Math.floor(Math.random() * 40) + 60,
        confidence: Math.floor(Math.random() * 20) + 80,
        lastDetected: new Date().toISOString(),
      });
    }
        // -------------------------
    // Helper Methods
    // -------------------------

  }

  getFIR(id: string) {
    return this.firs.find((f) => f.id === id);
  }

  getSuspect(id: string) {
    return this.suspects.find((s) => s.id === id);
  }

  getStation(id: string) {
    return this.stations.find((s) => s.id === id);
  }

  getEvidence(id: string) {
    return this.evidence.find((e) => e.id === id);
  }

  getOfficer(id: string) {
    return this.officers.find((o) => o.id === id);
  }

  getVehicle(id: string) {
    return this.vehicles.find((v) => v.id === id);
  }
}

export const dataStore = new DataStore();