import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  Polyline,
  ZoomControl,
  ScaleControl,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  Shield,
  RotateCcw,
  AlertTriangle,
  Activity,
  Clock3,
  Users,
} from "lucide-react";

import { PoliceStation, FIR } from "../types";

interface TacticalMapProps {
  stations: PoliceStation[];
  activeCase?: FIR | null;
  onSelectStation?: (station: PoliceStation) => void;
}

const policeIcon = new L.DivIcon({
  className: "",
  html: `
    <div
      style="
        width:18px;
        height:18px;
        border-radius:50%;
        background:#2563EB;
        border:3px solid white;
        box-shadow:0 0 15px rgba(37,99,235,.45);
      ">
    </div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const activeCrimeIcon = new L.DivIcon({
  className: "",
  html: `
    <div
      style="
        width:22px;
        height:22px;
        border-radius:50%;
        background:#EF4444;
        border:4px solid white;
        box-shadow:0 0 20px rgba(239,68,68,.6);
      ">
    </div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const patrolIcon = new L.DivIcon({
  className: "",
  html: `
    <div
      style="
        width:14px;
        height:14px;
        border-radius:50%;
        background:#10B981;
        border:2px solid white;
      ">
    </div>
  `,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function ChangeView({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom, {
      animate: true,
    });
  }, [center, zoom, map]);

  return null;
}

export default function TacticalMap({
  stations,
  activeCase,
  onSelectStation,
}: TacticalMapProps) {
  const [selectedStation, setSelectedStation] =
    useState<PoliceStation | null>(null);

  const [zoom, setZoom] = useState(6);

  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const indiaCenter: [number, number] = [
    22.9734,
    78.6569,
  ];

  const activeStation = useMemo(() => {
    if (!activeCase) return null;

    return (
      stations.find(
        (station) =>
          station.id === activeCase.policeStationId
      ) ?? null
    );
  }, [activeCase, stations]);

  const totalOfficers = useMemo(() => {
    return stations.reduce(
      (sum, station) =>
        sum + station.activeOfficersCount,
      0
    );
  }, [stations]);

  const highRiskStations = useMemo(() => {
    return stations.filter(
      (station) =>
        station.activeOfficersCount >= 40
    );
  }, [stations]);

  const patrolRoutes = useMemo(() => {
    if (stations.length < 2) return [];

    return stations
      .slice(0, stations.length - 1)
      .map((station, index) => [
        [station.latitude, station.longitude],
        [
          stations[index + 1].latitude,
          stations[index + 1].longitude,
        ],
      ]);
  }, [stations]);
    return (
    <div className="relative w-full h-[620px] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl"
          animate={{
            x: [0, 50, -20, 0],
            y: [0, 30, -20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
          }}
        />

        <motion.div
          className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-3xl"
          animate={{
            x: [0, -40, 20, 0],
            y: [0, -20, 40, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="absolute top-0 left-0 right-0 z-[1000] p-5">
        <div className="backdrop-blur-xl bg-white/80 dark:bg-zinc-900/70 rounded-2xl border border-white/20 shadow-xl p-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Tactical Command Center
                </h2>

                <p className="text-sm opacity-70">
                  Real-Time Police Deployment Map
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">

              <div className="flex items-center gap-2">
                <Clock3 className="w-4 h-4 text-blue-600" />
                <span className="font-medium">
                  {currentTime}
                </span>
              </div>

              <button
                onClick={() => setZoom(6)}
                className="rounded-xl border px-4 py-2 hover:bg-blue-50 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

            </div>

          </div>

          <div className="grid grid-cols-3 gap-4 mt-5">

            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/30 p-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-sm">
                  Active Officers
                </span>
              </div>

              <p className="text-2xl font-bold mt-2">
                {totalOfficers}
              </p>
            </div>

            <div className="rounded-xl bg-red-50 dark:bg-red-950/30 p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="text-sm">
                  High Risk Stations
                </span>
              </div>

              <p className="text-2xl font-bold mt-2">
                {highRiskStations.length}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 p-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600" />
                <span className="text-sm">
                  Police Stations
                </span>
              </div>

              <p className="text-2xl font-bold mt-2">
                {stations.length}
              </p>
            </div>

          </div>

        </div>
      </div>

      <MapContainer
        center={indiaCenter}
        zoom={zoom}
        zoomControl={false}
        className="h-full w-full z-0"
      >
        <ChangeView
          center={
            activeStation
              ? [activeStation.latitude, activeStation.longitude]
              : indiaCenter
          }
          zoom={zoom}
        />

        <ZoomControl position="bottomright" />
        <ScaleControl />

        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
                {patrolRoutes.map((route, index) => (
          <Polyline
            key={index}
            positions={route as [number, number][]}
            pathOptions={{
              color: "#10B981",
              weight: 3,
              opacity: 0.65,
              dashArray: "8 8",
            }}
          />
        ))}

        {stations.map((station) => (
          <React.Fragment key={station.id}>
            <Circle
              center={[station.latitude, station.longitude]}
              radius={station.activeOfficersCount * 120}
              pathOptions={{
                color:
                  station.activeOfficersCount >= 40
                    ? "#EF4444"
                    : "#2563EB",
                fillColor:
                  station.activeOfficersCount >= 40
                    ? "#EF4444"
                    : "#2563EB",
                fillOpacity: 0.12,
                weight: 1.5,
              }}
            />

            <Marker
              position={[station.latitude, station.longitude]}
              icon={policeIcon}
              eventHandlers={{
                click: () => {
                  setSelectedStation(station);
                  onSelectStation?.(station);
                  setZoom(10);
                },
              }}
            >
              <Popup>
                <div className="min-w-[220px] space-y-2">
                  <h3 className="font-semibold text-base">
                    {station.name}
                  </h3>

                  <div className="text-sm">
                    <strong>District:</strong>{" "}
                    {station.district}
                  </div>

                  <div className="text-sm">
                    <strong>Officers:</strong>{" "}
                    {station.activeOfficersCount}
                  </div>

                  <div className="text-sm">
                    <strong>Status:</strong>{" "}
                    {station.activeOfficersCount >= 40
                      ? "High Alert"
                      : "Operational"}
                  </div>
                </div>
              </Popup>
            </Marker>

            <Marker
              position={[
                station.latitude + 0.02,
                station.longitude + 0.02,
              ]}
              icon={patrolIcon}
            />
          </React.Fragment>
        ))}

        {activeCase && (
          <Marker
            position={[
              activeCase.latitude,
              activeCase.longitude,
            ]}
            icon={activeCrimeIcon}
          >
            <Popup>
              <div className="min-w-[250px] space-y-2">
                <h3 className="font-semibold text-red-600">
                  Active Incident
                </h3>

                <div className="text-sm">
                  <strong>Case:</strong> {activeCase.id}
                </div>

                <div className="text-sm">
                  <strong>Title:</strong> {activeCase.title}
                </div>

                <div className="text-sm">
                  <strong>Priority:</strong>{" "}
                  {activeCase.priority}
                </div>

                <div className="text-sm">
                  <strong>Status:</strong>{" "}
                  {activeCase.status}
                </div>
              </div>
            </Popup>
          </Marker>
        )}
                {selectedStation && (
          <div className="absolute bottom-6 left-6 z-[1000] w-80 rounded-2xl border border-white/20 bg-white/90 dark:bg-zinc-900/85 backdrop-blur-xl shadow-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">
                Station Intelligence
              </h3>

              <button
                onClick={() => setSelectedStation(null)}
                className="text-sm px-2 py-1 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Station</span>
                <span className="font-medium">
                  {selectedStation.name}
                </span>
              </div>

              <div className="flex justify-between">
                <span>District</span>
                <span className="font-medium">
                  {selectedStation.district}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Officers</span>
                <span className="font-medium">
                  {selectedStation.activeOfficersCount}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Status</span>

                <span
                  className={
                    selectedStation.activeOfficersCount >= 40
                      ? "text-red-500 font-semibold"
                      : "text-emerald-500 font-semibold"
                  }
                >
                  {selectedStation.activeOfficersCount >= 40
                    ? "High Alert"
                    : "Operational"}
                </span>
              </div>
            </div>
          </div>
        )}

      </MapContainer>
    </div>
  );
}