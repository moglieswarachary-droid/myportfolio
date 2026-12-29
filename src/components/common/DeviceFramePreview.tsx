import React, { useState, useEffect } from 'react';
import {
  Battery,
  CheckCircle2,
  CreditCard,
  Lock,
  Navigation,
  QrCode,
  Radio,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

interface DeviceFramePreviewProps {
  projectId: string;
  projectName: string;
}

export const DeviceFramePreview: React.FC<DeviceFramePreviewProps> = ({
  projectId,
}) => {
  // Mobile telemetry states (for RideToTrack)
  const [isLiveTracking, setIsLiveTracking] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(36);
  const [safetyStatus, setSafetyStatus] = useState<'SECURE' | 'BOUNDARY_WARNING'>('SECURE');
  const [pingCount, setPingCount] = useState<number>(142);

  // PayTrack states
  const [selectedCard, setSelectedCard] = useState<'ICICI' | 'SLICE'>('ICICI');
  const [paidStatus, setPaidStatus] = useState<boolean>(false);

  // CampusNet states
  const [activeRole, setActiveRole] = useState<'STUDENT' | 'MENTOR' | 'ADMIN'>('STUDENT');
  const [matchScore] = useState<number>(94);

  // AI Career Hub states
  const [atsScore] = useState<number>(88);
  const [targetRole] = useState<string>('Full-Stack AI/ML Engineer');

  // Subtle live speed fluctuation for RideToTrack
  useEffect(() => {
    if (projectId !== 'ridetotrack' || !isLiveTracking) return;
    const interval = setInterval(() => {
      setSpeed((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const newSpeed = Math.max(28, Math.min(prev + delta, 52));
        return newSpeed;
      });
      setPingCount((prev) => prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, [projectId, isLiveTracking]);

  // Render Mobile Titanium Frame for RideToTrack
  if (projectId === 'ridetotrack') {
    return (
      <div className="w-full rounded-2xl bg-[#090A0E] border border-[#27272A] p-4 sm:p-5 flex flex-col items-center justify-between relative overflow-hidden">
        {/* Device Mode Tag */}
        <div className="w-full flex items-center justify-between pb-3 mb-2 border-b border-[#1F222B] text-xs font-mono">
          <span className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Smartphone className="w-3.5 h-3.5" />
            <span>FLUTTER MOBILE CLIENT PREVIEW</span>
          </span>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>GPS ENGINE ACTIVE</span>
          </span>
        </div>

        {/* Mobile Phone Mockup Frame */}
        <div className="w-full max-w-[340px] rounded-[38px] border-[5px] border-[#2A2D38] bg-[#0E1017] shadow-[0_20px_60px_rgba(0,0,0,0.85)] p-3 relative overflow-hidden">
          {/* Dynamic Island */}
          <div className="w-24 h-4 rounded-full bg-black mx-auto mb-2.5 flex items-center justify-end px-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          {/* Status Bar */}
          <div className="flex items-center justify-between px-3 text-[10px] font-mono text-[#8B949E] mb-2">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-[#D7E2EA]" />
              <Battery className="w-3.5 h-3.5 text-emerald-400" />
            </div>
          </div>

          {/* App Header */}
          <div className="px-2 py-1.5 rounded-xl bg-[#151821] border border-[#232734] flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-amber-400 text-black">
                <Navigation className="w-3.5 h-3.5" />
              </div>
              <div>
                <h5 className="text-[11px] font-bold text-white font-mono leading-tight">
                  RideToTrack
                </h5>
                <p className="text-[9px] text-[#8B949E] font-mono">Telemetry Hub</p>
              </div>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {safetyStatus}
            </span>
          </div>

          {/* Simulated Radar / Map Viewport */}
          <div className="h-40 rounded-2xl bg-[#090C12] border border-[#232838] relative overflow-hidden flex flex-col justify-between p-2.5">
            {/* Radar Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E2638_1px,transparent_1px),linear-gradient(to_bottom,#1E2638_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

            {/* Radar Sweep Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-cyan-500/30 animate-ping opacity-25" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-amber-400/40" />

            {/* Centered Beacon Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-90" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
              </span>
              <span className="mt-1 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-amber-300 font-bold border border-amber-500/40 whitespace-nowrap">
                VEHICLE // ACTIVE
              </span>
            </div>

            {/* Telemetry Overlays */}
            <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#D7E2EA] bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
              <span>LAT: 12.7483° N</span>
              <span>LON: 78.3619° E</span>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#D7E2EA] bg-black/75 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
              <span className="text-amber-400 font-bold">{speed} KM/H</span>
              <span className="text-[#8B949E]">PING #{pingCount}</span>
            </div>
          </div>

          {/* Interactive Controls Row */}
          <div className="grid grid-cols-2 gap-2 mt-2.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                cinematicSound.playMechanicalClick();
                setIsLiveTracking(!isLiveTracking);
              }}
              className="py-1.5 px-2 rounded-xl bg-[#191D28] border border-[#2B3142] text-[10px] font-mono text-white hover:border-amber-400 transition-colors flex items-center justify-center gap-1.5"
            >
              <Radio className={`w-3 h-3 ${isLiveTracking ? 'text-emerald-400 animate-pulse' : 'text-gray-500'}`} />
              <span>{isLiveTracking ? 'Tracking ON' : 'Paused'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                cinematicSound.playAlertBeep();
                setSafetyStatus(safetyStatus === 'SECURE' ? 'BOUNDARY_WARNING' : 'SECURE');
              }}
              className="py-1.5 px-2 rounded-xl bg-[#191D28] border border-[#2B3142] text-[10px] font-mono text-amber-300 hover:border-amber-400 transition-colors flex items-center justify-center gap-1.5"
            >
              <ShieldAlert className="w-3 h-3 text-amber-400" />
              <span>Toggle Alert</span>
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="w-full pt-3 mt-3 border-t border-[#1F222B] text-center text-[10px] font-mono text-[#8B949E]">
          Interactive Flutter prototype simulation with live coordinate telemetry
        </div>
      </div>
    );
  }

  // Render Modern Browser Glass Frame for Web Platforms
  return (
    <div className="w-full rounded-2xl bg-[#090A0E] border border-[#27272A] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
      {/* Browser Window Chrome Top */}
      <div className="w-full flex items-center justify-between pb-3 mb-3 border-b border-[#22242B] text-xs font-mono">
        <div className="flex items-center gap-2">
          {/* Traffic Lights */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] inline-block" />
          </div>

          {/* Simulated URL bar with SSL lock */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#13151D] border border-[#232634] text-[10px] text-[#8B949E] min-w-[220px]">
            <Lock className="w-2.5 h-2.5 text-emerald-400" />
            <span className="text-[#D7E2EA] font-mono truncate">
              https://{projectId}.dev/app/dashboard
            </span>
          </div>
        </div>

        <span className="text-[10px] font-mono text-amber-400/90 font-bold px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
          INTERACTIVE UI PREVIEW
        </span>
      </div>

      {/* Simulated Live UI Content based on project */}
      <div className="w-full rounded-xl bg-[#10121A] border border-[#222532] p-4 min-h-[220px] flex flex-col justify-between">
        {/* Project 1: CampusNet */}
        {projectId === 'campusnet' && (
          <div className="space-y-3">
            {/* Tab switchers */}
            <div className="flex items-center justify-between border-b border-[#1E212E] pb-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                {(['STUDENT', 'MENTOR', 'ADMIN'] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cinematicSound.playMechanicalClick();
                      setActiveRole(role);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-colors ${
                      activeRole === role
                        ? 'bg-amber-400 text-black'
                        : 'text-[#8B949E] hover:text-white bg-[#161822]'
                    }`}
                  >
                    {role} HUB
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-emerald-400 hidden sm:inline font-mono">
                Verified Portal
              </span>
            </div>

            {/* Hub Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-white font-bold">AI Mentor Matcher</span>
                  <span className="text-amber-400 font-bold">{matchScore}% MATCH</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#222636] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-300"
                    style={{ width: `${matchScore}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#8B949E] font-mono">
                  Matched via Research Domain &amp; Skill Vectors
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#8B949E] block">
                    CERTIFICATE STATUS
                  </span>
                  <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>QR HASH VERIFIED</span>
                  </span>
                </div>
                <div className="p-1.5 rounded-lg bg-black border border-amber-500/30">
                  <QrCode className="w-6 h-6 text-amber-400" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Project 3: PayTrack */}
        {projectId === 'paytrack' && (
          <div className="space-y-3">
            {/* Account Switcher */}
            <div className="flex items-center justify-between border-b border-[#1E212E] pb-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                {(['ICICI', 'SLICE'] as const).map((card) => (
                  <button
                    key={card}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cinematicSound.playMechanicalClick();
                      setSelectedCard(card);
                    }}
                    className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-colors ${
                      selectedCard === card
                        ? 'bg-amber-400 text-black'
                        : 'text-[#8B949E] hover:text-white bg-[#161822]'
                    }`}
                  >
                    {card} ACCOUNT
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-amber-400 font-mono">
                Bill Due: 15th Oct
              </span>
            </div>

            {/* Financial Card Widget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#1C1F2B] to-[#12141D] border border-amber-500/30 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#8B949E]">
                  <span>{selectedCard === 'ICICI' ? 'Sapphiro Credit' : 'Slice Spark'}</span>
                  <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-lg font-bold text-white font-mono">
                  ₹{selectedCard === 'ICICI' ? '18,450.00' : '9,280.00'}
                </div>
                <div className="text-[10px] font-mono text-[#8B949E] flex items-center justify-between">
                  <span>Utilization: 24%</span>
                  <span className="text-emerald-400">OPTIMAL</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#8B949E] block">
                    UPCOMING DUE STATUS
                  </span>
                  <span className={`text-xs font-mono font-bold mt-1 inline-block ${paidStatus ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {paidStatus ? '✓ SETTLED & ARCHIVED' : '• PAYMENT PENDING (4 DAYS)'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    cinematicSound.playConfirmChirp();
                    setPaidStatus(!paidStatus);
                  }}
                  className="mt-2 py-1 px-2.5 rounded-lg bg-[#202534] border border-[#2E354A] text-[10px] font-mono text-white hover:border-amber-400 transition-colors w-fit"
                >
                  {paidStatus ? 'Mark Unpaid' : 'Simulate Settlement'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Project 6: AI Career Hub */}
        {projectId === 'aicareerhub' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#1E212E] pb-2 text-xs font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>ATS Resume Scanner &amp; Role Predictor</span>
              </span>
              <span className="text-emerald-400 font-bold text-[10px]">
                PREDICTION ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#8B949E]">ATS Score Benchmark</span>
                  <span className="text-emerald-400 font-bold text-sm">{atsScore}/100</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#222636] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full"
                    style={{ width: `${atsScore}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#8B949E] font-mono">
                  High keyword relevance across Python, FastAPI &amp; React
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] space-y-1">
                <span className="text-[10px] font-mono text-[#8B949E] block">
                  PREDICTED BEST MATCH
                </span>
                <span className="text-xs font-mono font-bold text-white block">
                  {targetRole}
                </span>
                <span className="text-[9px] font-mono text-amber-400 px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 inline-block mt-1">
                  Confidence: 96.4%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Project 4 & 5: CIVICONE / MediGuru */}
        {(projectId === 'civicone' || projectId === 'mediguru') && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#1E212E] pb-2 text-xs font-mono">
              <span className="text-white font-bold">
                {projectId === 'civicone' ? 'Civic Service Pipeline' : 'Clinical Health Vitals'}
              </span>
              <span className="text-emerald-400 text-[10px] font-mono">
                System Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] space-y-1">
                <span className="text-[10px] font-mono text-[#8B949E] block">
                  {projectId === 'civicone' ? 'CITIZEN INQUIRY PIPELINE' : 'PATIENT VITALS MONITOR'}
                </span>
                <span className="text-xs font-mono font-bold text-white block">
                  {projectId === 'civicone' ? 'Status: Under Active Processing' : 'Heart Rate: 72 BPM (Resting)'}
                </span>
                <span className="text-[9px] font-mono text-emerald-400">
                  {projectId === 'civicone' ? '• ETA: 24 Hours' : '• Normal Sinus Rhythm'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#161924] border border-[#252A3B] space-y-1">
                <span className="text-[10px] font-mono text-[#8B949E] block">
                  INTERACTION LOG
                </span>
                <span className="text-xs font-mono text-white font-medium">
                  {projectId === 'civicone' ? 'Validated Citizen ID: #KUP-2026' : 'Medical File: Encrypted'}
                </span>
                <span className="text-[9px] font-mono text-[#8B949E]">
                  Cross-device synchronized
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="w-full pt-3 mt-3 border-t border-[#22242B] flex items-center justify-between text-[10px] font-mono text-[#8B949E]">
        <span>Web Application Runtime Environment</span>
        <span className="text-amber-400 font-bold">REACT + TYPESCRIPT</span>
      </div>
    </div>
  );
};
