import { FIR, Suspect, Officer, PoliceStation, Vehicle, Evidence, NetworkLink, IntelligenceAlert } from "./types";

class DataStore {
  public stations: PoliceStation[] = [];
  public officers: Officer[] = [];
  public suspects: Suspect[] = [];
  public firs: FIR[] = [];
  public vehicles: Vehicle[] = [];
  public evidence: Evidence[] = [];
  public networkLinks: NetworkLink[] = [];
  public alerts: IntelligenceAlert[] = [];
  
  private initialized = false;

  constructor() {
    this.initialize();
  }

  public initialize() {
    if (this.initialized) return;

    // 1. Generate 50 Police Stations across major cities in India
    const cityData = [
      { city: "Delhi", prefix: "DL", lat: 28.6139, lng: 77.2090 },
      { city: "Mumbai", prefix: "MH", lat: 19.0760, lng: 72.8777 },
      { city: "Bengaluru", prefix: "KA", lat: 12.9716, lng: 77.5946 },
      { city: "Kolkata", prefix: "WB", lat: 22.5726, lng: 88.3639 },
      { city: "Chennai", prefix: "TN", lat: 13.0827, lng: 80.2707 },
      { city: "Hyderabad", prefix: "TS", lat: 17.3850, lng: 78.4867 },
      { city: "Pune", prefix: "MH", lat: 18.5204, lng: 73.8567 },
      { city: "Ahmedabad", prefix: "GJ", lat: 23.0225, lng: 72.5714 }
    ];

    const areas = ["Central", "North", "South-East", "East", "West", "Cyber-Cell", "Crime-Branch", "Anti-Narcotics", "Intelligence-Unit", "Industrial-Belt"];
    
    for (let i = 0; i < 50; i++) {
      const cityItem = cityData[i % cityData.length];
      const area = areas[Math.floor(i / cityData.length) % areas.length];
      const stationName = `${cityItem.city} ${area} Police Station`;
      const id = `PS-${100 + i}`;
      this.stations.push({
        id,
        name: stationName,
        district: `${cityItem.city} ${area}`,
        jurisdictionArea: `${area} district, covering ~${(10 + (i % 5) * 4).toFixed(1)} sq km`,
        contactNumber: `+91 ${cityItem.prefix}-${3000 + i}-${2000 + i}`,
        latitude: cityItem.lat + (Math.sin(i) * 0.08),
        longitude: cityItem.lng + (Math.cos(i) * 0.08),
        stationHeadName: this.getRandomIndianName("OFFICER", i),
        activeOfficersCount: 15 + (i % 10),
      });
    }

    // 2. Generate 100 Police Officers
    const officerSpecializations: Array<Officer["specialization"]> = ["CYBER", "HOMICIDE", "FORENSICS", "ANTI_GANG", "INTELLIGENCE", "GENERAL"];
    const officerRanks: Array<Officer["rank"]> = ["DCP", "ACP", "INSPECTOR", "SUB_INSPECTOR", "CONSTABLE"];

    for (let i = 0; i < 100; i++) {
      const station = this.stations[i % this.stations.length];
      const id = `OFF-${200 + i}`;
      const rank = i === 0 ? "COMMISSIONER" : officerRanks[i % officerRanks.length];
      const name = this.getRandomIndianName("OFFICER", i);
      this.officers.push({
        id,
        name,
        badgeNumber: `${station.id.replace("PS-", "")}B${800 + i}`,
        rank,
        stationId: station.id,
        stationName: station.name,
        activeCasesCount: 2 + (i % 6),
        solvedCasesCount: 45 + (i * 2) % 150,
        specialization: officerSpecializations[i % officerSpecializations.length],
        status: i % 15 === 0 ? "OFF_DUTY" : i % 25 === 0 ? "ON_LEAVE" : "ON_DUTY",
      });
    }

    // 3. Generate 500 Suspects
    const gangs = ["None", "D-Company", "Neeraj Bawana Gang", "Lawrence Bishnoi Crime Syndicate", "Ravi Pujari Cartel", "Kala Jathedi Gang", "Sandeep Shaurya Cartel", "West Coast Cyber Ring"];
    const identifyingMarksList = [
      "Deep scar over left eyebrow",
      "Tribal tattoo on right forearm",
      "Slight limp in left leg",
      "Stitch marks on upper lip",
      "Mole on right cheek",
      "Tattoo of dragon on neck",
      "Missing tip of index finger",
      "Prosthetic front tooth",
      "Burnt skin patch on left hand",
      "Gothic lettering tattoo on chest",
      "Gold ring on left nostril",
      "None"
    ];

    const aliases = ["Bunty", "Chhota Rajan", "Kalu", "Spider", "Doctor", "Software", "Techie", "Satta", "Golden", "Bullet", "Sniper", "Bhai", "Don", "Phantom", "Shadow", "Speedy", "Tiger", "Fox"];

    for (let i = 0; i < 500; i++) {
      const id = `SUS-${300 + i}`;
      const name = this.getRandomIndianName("SUSPECT", i);
      const isGang = i % 4 === 0;
      const gangAffiliation = isGang ? gangs[i % gangs.length] : "None";
      const status: Suspect["status"] = i % 8 === 0 ? "WANTED" : i % 12 === 0 ? "IN_CUSTODY" : i % 15 === 0 ? "UNDER_TRIAL" : i % 25 === 0 ? "DECEASED" : "ACTIVE";
      const criminalRecordCount = i % 5 === 0 ? 4 + (i % 6) : i % 3 === 0 ? 1 + (i % 2) : 0;
      const riskScore = status === "WANTED" ? 75 + (i % 25) : status === "IN_CUSTODY" ? 40 + (i % 30) : 10 + (i % 60);

      this.suspects.push({
        id,
        name,
        alias: i % 3 === 0 ? aliases[i % aliases.length] : "None",
        gender: i % 15 === 0 ? "FEMALE" : "MALE",
        age: 20 + (i % 45),
        height: `${5 + Math.floor((i % 12) / 4)}'${2 + (i % 10)}"`,
        identifyingMarks: identifyingMarksList[i % identifyingMarksList.length],
        gangAffiliation,
        status,
        phoneNumbers: [`+91 98765 ${10000 + i}`, `+91 91234 ${20000 + i}`].slice(0, 1 + (i % 2)),
        vehiclesOwned: [],
        criminalRecordCount,
        riskScore,
        photoSeed: `suspect_${i}`,
        associatedCaseIds: [],
        associatedOfficerId: this.officers[i % this.officers.length].id,
        fingerprintId: `FP-99${i}-A`,
        dnaProfileId: `DNA-88${i}-X`,
        address: `${10 + (i % 150)}, Block B, ${this.stations[i % this.stations.length].district}, India`
      });
    }

    // 4. Generate 200 Vehicles
    const carMakes = [
      { make: "Mahindra", models: ["Scorpio", "Thar", "XUV700", "Bolero"], colors: ["White", "Black", "Silver"] },
      { make: "Maruti", models: ["Swift", "Baleno", "Brezza", "Ertiga"], colors: ["Red", "Silver", "Gray", "Blue"] },
      { make: "Hyundai", models: ["i20", "Creta", "Verna", "Venue"], colors: ["White", "Black", "Sleek Silver"] },
      { make: "Honda", models: ["City", "Civic", "Amaze"], colors: ["Silver", "Metallic Gray", "White"] },
      { make: "Tata", models: ["Harrier", "Nexon", "Safari", "Punch"], colors: ["Dark Edition Black", "Red", "White"] },
      { make: "Toyota", models: ["Fortuner", "Innova", "Glanza"], colors: ["White", "Super Black", "Metallic Gray"] }
    ];

    for (let i = 0; i < 200; i++) {
      const makeItem = carMakes[i % carMakes.length];
      const model = makeItem.models[i % makeItem.models.length];
      const color = makeItem.colors[i % makeItem.colors.length];
      const ownerSuspect = i % 3 === 0 ? this.suspects[i % this.suspects.length] : null;
      const ownerName = ownerSuspect ? ownerSuspect.name : this.getRandomIndianName("CITIZEN", i);
      const statePrefix = this.stations[i % this.stations.length].name.split(" ")[0].substring(0, 2).toUpperCase();
      const numCode = 10 + (i % 80);
      const charCode = String.fromCharCode(65 + (i % 26)) + String.fromCharCode(65 + ((i + 5) % 26));
      const plateNumber = `${statePrefix}-${numCode}-${charCode}-${1000 + i}`;
      const status: Vehicle["status"] = i % 15 === 0 ? "WANTED" : i % 25 === 0 ? "STOLEN" : i % 35 === 0 ? "FLAGGED" : "CLEAN";

      const vehicle: Vehicle = {
        id: `VEH-${400 + i}`,
        plateNumber,
        make: makeItem.make,
        model,
        color,
        ownerName,
        ownerSuspectId: ownerSuspect?.id,
        status,
        lastSeenLocation: `${this.stations[i % this.stations.length].district} Highway Checkpoint`,
        lastSeenTime: new Date(Date.now() - (i % 72) * 3600000).toISOString()
      };

      this.vehicles.push(vehicle);
      if (ownerSuspect) {
        ownerSuspect.vehiclesOwned.push(plateNumber);
      }
    }

    // 5. Generate 1000 FIRs (Cases)
    const crimes = [
      {
        category: "CYBER_CRIME",
        sections: ["IPC 420 (Cheating)", "IT Act Sec 66D"],
        title: "High-value Spear-Phishing Financial Theft",
        templates: [
          "Complainant reported receiving a deceptive spear-phishing email masquerading as corporate banking services, leading to unauthorized transfer of Rs. {amount} Lakhs into multiple compromised accounts. IP trace points to VPN exit nodes. Suspect is believed to be part of a structured cyber gang.",
          "Unauthorized intrusion and ransomware deployment detected on {target} server network. Attackers demanded Rs. {amount} Lakhs in cryptocurrency. Encrypted data files include sensitive payroll records. Initial trace indicates phishing route."
        ]
      },
      {
        category: "NARCOTICS",
        sections: ["NDPS Act Sec 21", "NDPS Act Sec 22"],
        title: "Interception of Illicit Narcotics Consignment",
        templates: [
          "Acting on intelligence alerts, police intercepted a {vehicle} vehicle bearing plate {plate}. Search yielded {weight} kg of premium quality contraband concealed inside the vehicle's side panels. Driver was detained. Consignment was traced to an interstate drug syndicate.",
          "Raid conducted at an abandoned warehouse in {district} resulted in seizure of contraband valued at Rs. {amount} Lakhs. Two individuals associated with {gang} were apprehended on site while preparing distribution pouches."
        ]
      },
      {
        category: "HOMICIDE",
        sections: ["IPC 302 (Murder)", "IPC 120B (Criminal Conspiracy)"],
        title: "Fatal Weapon Attack / Suspected Conspiratorial Murder",
        templates: [
          "Victim found deceased with multiple sharp-weapon lacerations at a private residence in {district}. Crime scene analysis suggests struggle. CCTV footage captured a masked individual fleeing the premise in a {vehicle} vehicle shortly after the incident.",
          "Fatal shooting reported near {district} marketplace. Victim succumbed to gun wounds on scene. Two suspects linked to {gang} were spotted fleeing on a motorbike. Ballistic analysis reveals use of unlicensed 7.65mm pistol."
        ]
      },
      {
        category: "THEFT",
        sections: ["IPC 379 (Theft)", "IPC 380"],
        title: "Armed Robbery / Central High-Value Theft",
        templates: [
          "Armed break-in reported at local commercial vault. Three armed assailants overpowered guard personnel, bypassed alarm grids, and decamped with jewelry valued at Rs. {amount} Lakhs. Physical evidence includes latent fingerprint lifts.",
          "Vehicle theft of a {vehicle} (Plate: {plate}) from residential parking. The owner reported parking the vehicle overnight. Surveillance cameras captured a suspect using an electronic jammer to clone key transponders."
        ]
      },
      {
        category: "FRAUD",
        sections: ["IPC 420 (Cheating)", "IPC 468 (Forgery)"],
        title: "Multi-State Ponzi Scheme / Document Forgery Fraud",
        templates: [
          "Multiple victim complaints received regarding a fraudulent investment scheme operating under the guise of high-yield bonds. Promoters decamped with cumulative deposits of Rs. {amount} Crores. Forged regulatory certification documents recovered.",
          "Identity theft and credit card fraud scheme uncovered. Suspects utilized forged Aadhaar cards and biometric duplicators to open dummy banking lines, withdrawing Rs. {amount} Lakhs in cash advance terminals."
        ]
      },
      {
        category: "SMUGGLING",
        sections: ["Customs Act Sec 135"],
        title: "Interception of Smuggled Gold / Wildlife Contraband",
        templates: [
          "Security sweep at transit cargo terminal led to intercept of an undeclared cargo package containing {weight} kg of gold bars in false bottom crates. Consignment was linked to a global smuggling ring operating under fake business names.",
          "Intelligence-led raid at coastal dock intercepted a motorized skiff smuggling high-value prohibited goods. Two suspects jumped overboard, but the vessel was secured. Cargo inventory revealed contraband valued at Rs. {amount} Lakhs."
        ]
      }
    ];

    const severities: FIR["severity"][] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    const statuses: FIR["status"][] = ["INVESTIGATION", "CHARGE_SHEETED", "CLOSED_UNTRACED", "CONVICTED", "ACQUITTED"];

    for (let i = 0; i < 1000; i++) {
      const crimeItem = crimes[i % crimes.length];
      const station = this.stations[i % this.stations.length];
      const officer = this.officers[i % this.officers.length];
      const id = `FIR-${1000 + i}`;
      const firNumber = `FIR/${station.id.replace("PS-", "")}/2026/${100 + i}`;

      // Date calculations
      const daysAgo = i % 90;
      const occurrenceDate = new Date(Date.now() - (daysAgo + 1) * 24 * 3600 * 1000 - (i % 12) * 3600 * 1000);
      const reportDate = new Date(occurrenceDate.getTime() + (i % 24) * 3600 * 1000 + (i % 60) * 60 * 1000);

      // Suspect linking
      const numAccused = (i % 3) + 1;
      const accusedSuspects: Suspect[] = [];
      for (let j = 0; j < numAccused; j++) {
        const susIndex = (i * 3 + j) % this.suspects.length;
        const sus = this.suspects[susIndex];
        accusedSuspects.push(sus);
        sus.associatedCaseIds.push(id);
      }

      const accusedNames = accusedSuspects.map(s => s.name);
      
      // Template interpolation
      const template = crimeItem.templates[i % crimeItem.templates.length];
      const amount = (10 + (i % 90) * 4.5).toFixed(1);
      const weight = (2 + (i % 25) * 1.8).toFixed(1);
      const vehicleObj = this.vehicles[(i * 2) % this.vehicles.length];
      const gangName = accusedSuspects[0].gangAffiliation !== "None" ? accusedSuspects[0].gangAffiliation : "unidentified gang syndicate";
      
      let description = template
        .replace(/{amount}/g, amount)
        .replace(/{weight}/g, weight)
        .replace(/{vehicle}/g, `${vehicleObj.color} ${vehicleObj.make} ${vehicleObj.model}`)
        .replace(/{plate}/g, vehicleObj.plateNumber)
        .replace(/{target}/g, `${station.district} Infrastructure Portal`)
        .replace(/{district}/g, station.district)
        .replace(/{gang}/g, gangName);

      const status: FIR["status"] = i % 10 === 0 ? "CLOSED_UNTRACED" : i % 8 === 0 ? "CONVICTED" : i % 25 === 0 ? "ACQUITTED" : i % 3 === 0 ? "CHARGE_SHEETED" : "INVESTIGATION";
      const severity = severityFromCategory(crimeItem.category, i);

      this.firs.push({
        id,
        firNumber,
        dateOfOccurrence: occurrenceDate.toISOString(),
        dateOfReporting: reportDate.toISOString(),
        placeOfOccurrence: `${50 + (i % 100)} Road Cross, ${station.district}`,
        district: station.district,
        state: station.name.includes("Delhi") ? "Delhi" : station.name.includes("Mumbai") ? "Maharashtra" : station.name.includes("Bengaluru") ? "Karnataka" : station.name.includes("Kolkata") ? "West Bengal" : "Tamil Nadu",
        policeStationId: station.id,
        policeStationName: station.name,
        sections: crimeItem.sections,
        complainantName: this.getRandomIndianName("CITIZEN", i + 500),
        accusedNames,
        description,
        status,
        severity,
        investigatingOfficerId: officer.id,
        investigatingOfficerName: officer.name,
        category: crimeItem.category as FIR["category"],
      });
    }

    // 6. Generate 150 Evidence records linked to cases
    const evidenceTypes = [
      { type: "WEAPON", title: "Improvised 7.65mm Pistol", desc: "Unlicensed semi-automatic firearm, found discarded in drainage pipeline 200m south of crime scene. Serial number filed off. Recovered with empty magazine." },
      { type: "FINGERPRINT", title: "Latent Fingerprints (Left Thumb)", desc: "Latent print lifted from glass cash-counter surface using silver-powder dusting. High matching correlation with suspect record." },
      { type: "DNA", title: "Blood Splatter Swab Sample", desc: "Cotton swab collection of liquid blood residue from entryway door frame. DNA profile isolated for database matching." },
      { type: "DIGITAL_MEDIA", title: "Surveillance CCTV Footage Excerpt", desc: "1080p surveillance recording backup from intersection camera ID-456. Captured getaway vehicle matching target profile." },
      { type: "DOCUMENT", title: "Forged Financial Stamp Paper", desc: "Counterfeit Rs. 500 non-judicial stamp paper bearing forged signature of sub-registrar. Recovered during trunk search." },
      { type: "CDR_LOG", title: "Cellular Call Detail Record Dump", desc: "CDR logs for target IMSI indicating 14 incoming and 8 outgoing calls to accomplice numbers immediately during the crime window." }
    ];

    for (let i = 0; i < 150; i++) {
      const caseItem = this.firs[i % this.firs.length];
      const evTypeItem = evidenceTypes[i % evidenceTypes.length];
      const officer = this.officers[i % this.officers.length];
      const collectedDate = new Date(new Date(caseItem.dateOfOccurrence).getTime() + 4 * 3600 * 1000); // 4 hours later

      this.evidence.push({
        id: `EVI-${500 + i}`,
        caseId: caseItem.id,
        title: `${evTypeItem.title} - ${caseItem.firNumber.split("/")[1]}`,
        type: evTypeItem.type as Evidence["type"],
        description: evTypeItem.desc,
        collectedBy: officer.name,
        collectedDate: collectedDate.toISOString(),
        chainOfCustody: [
          `Collected by ${officer.name} (Badge: ${officer.badgeNumber}) at ${collectedDate.toLocaleTimeString()}`,
          `Logged into evidence vault by Custodian Inspector Sharma at ${new Date(collectedDate.getTime() + 2 * 3600 * 1000).toLocaleTimeString()}`
        ],
        storageLocation: `Vault Room B, Locker #${30 + (i % 20)}`,
        analysisStatus: i % 3 === 0 ? "COMPLETED" : i % 5 === 0 ? "IN_PROGRESS" : "PENDING",
        aiSummary: undefined
      });
    }

    // 7. Generate 200 Suspect Network Links
    const linkTypes: Array<NetworkLink["type"]> = ["ACCOMPLICE", "GANG_MEMBER", "FAMILY", "FINANCIAL_LINK", "ENEMY"];
    
    for (let i = 0; i < 200; i++) {
      const sourceIndex = (i * 7) % this.suspects.length;
      let targetIndex = (i * 13 + 3) % this.suspects.length;
      if (sourceIndex === targetIndex) {
        targetIndex = (targetIndex + 1) % this.suspects.length;
      }
      
      const source = this.suspects[sourceIndex];
      const target = this.suspects[targetIndex];
      const linkType = source.gangAffiliation !== "None" && target.gangAffiliation === source.gangAffiliation ? "GANG_MEMBER" : linkTypes[i % linkTypes.length];
      const weight = 1 + (i % 5);

      this.networkLinks.push({
        source: source.id,
        target: target.id,
        type: linkType,
        weight,
      });
    }

    // 8. Generate Alerts Intelligence Feed
    this.alerts = [
      {
        id: "AL-1",
        title: "Interstate Syndicate Comms Intercepted",
        description: "AI signal processing flagged coordinated encrypted communications between suspect Lawrence Bishnoi Syndicate nodes in Pune and Bengaluru. Immediate patrol vigilance advised.",
        severity: "HIGH",
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        source: "SIGINT Intelligence Terminal",
        category: "ALERT"
      },
      {
        id: "AL-2",
        title: "Plate Recognition Match: Stolen Vehicle Spotted",
        description: "ANPR Camera #89 (Delhi Outer Ring Highway) detected Wanted Vehicle (Honda City Blue, Plate: DL-12-AE-3450) travelling north at 85 km/h. Linked to Armed Theft case FIR-1004.",
        severity: "CRITICAL",
        timestamp: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
        source: "ANPR Traffic Feed #89",
        category: "MATCH"
      },
      {
        id: "AL-3",
        title: "Crime Probability Surge: Sector 4 Gwalior",
        description: "Predictive engine indicates a 22% increase in robbery probability in Bengaluru Sector 4 between 2200 hrs and 0300 hrs, fueled by active dark-phase pattern correlations.",
        severity: "MEDIUM",
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        source: "Predictive Analytics Engine",
        category: "PROBABILITY"
      },
      {
        id: "AL-4",
        title: "Suspect Network Geofence Trigger",
        description: "Suspect Bunty (ID: SUS-305) registered mobile tower activity within 200m of co-conspirator residence. Violates custodial bail geofencing parameters.",
        severity: "HIGH",
        timestamp: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
        source: "Cellular Location Engine",
        category: "ALERT"
      },
      {
        id: "AL-5",
        title: "AI-Generated Similarity Grouping",
        description: "Engine mapped structural MO overlap (87%) across 3 active spear-phishing fraud FIRs in Bengaluru, suggesting an active local network syndicate.",
        severity: "MEDIUM",
        timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
        source: "Similarity Analysis Engine",
        category: "MATCH"
      }
    ];

    this.initialized = true;
    console.log("DataStore fully seeded with 50 stations, 100 officers, 500 suspects, 1000 FIRs, 200 vehicles, 150 evidence items.");
  }

  private getRandomIndianName(type: "OFFICER" | "SUSPECT" | "CITIZEN", index: number): string {
    const firstNamesMale = [
      "Amit", "Rajesh", "Vikram", "Sanjay", "Anil", "Arjun", "Karan", "Sunil", "Vijay", "Deepak",
      "Rohan", "Rahul", "Naveen", "Abhishek", "Ramesh", "Suresh", "Manoj", "Ajay", "Devendra", "Sachin",
      "Nikhil", "Pankaj", "Ashok", "Sandeep", "Harish", "Anoop", "Jitendra", "Pradeep", "Mahesh", "Dinesh",
      "Gaurav", "Manish", "Vivek", "Surendra", "Bhupendra", "Yash", "Raghav", "Aditya", "Akash", "Mohit"
    ];

    const lastNames = [
      "Sharma", "Verma", "Singh", "Kumar", "Joshi", "Patel", "Reddy", "Nair", "Rao", "Gupta",
      "Mehta", "Choudhary", "Pandey", "Mishra", "Deshmukh", "Banerjee", "Chatterjee", "Roy", "Yadav", "Trivedi",
      "Bose", "Sen", "Pillai", "Shetty", "Gowda", "Kulkarni", "Prasad", "Shukla", "Awasthi", "Saxena",
      "Malhotra", "Kapoor", "Bhasin", "Gill", "Bahl", "Sodhi", "Grover", "Naidu", "Menon", "Krishnan"
    ];

    const officerPrefixes = ["Insp.", "Sub-Insp.", "Asst. Comm.", "DCP", "Inspector General"];

    const fName = firstNamesMale[index % firstNamesMale.length];
    const lName = lastNames[(index * 3) % lastNames.length];
    return `${fName} ${lName}`;
  }
}

function severityFromCategory(cat: string, index: number): FIR["severity"] {
  if (cat === "HOMICIDE") return index % 4 === 0 ? "CRITICAL" : "HIGH";
  if (cat === "NARCOTICS") return "HIGH";
  if (cat === "CYBER_CRIME") return index % 3 === 0 ? "CRITICAL" : "MEDIUM";
  if (cat === "FRAUD") return "MEDIUM";
  if (cat === "SMUGGLING") return "HIGH";
  return "LOW";
}

export const dataStore = new DataStore();
