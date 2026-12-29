import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Cpu,
  Database,
  Globe,
  Layers,
  Play,
  RefreshCw,
  Server,
  Shield,
} from 'lucide-react';
import { cinematicSound } from '../../utils/cinematicSound';

export interface ArchitectureNode {
  id: string;
  name: string;
  role: string;
  type: 'client' | 'gateway' | 'service' | 'queue' | 'db' | 'ai';
  protocol: string;
  latency: string;
  tech: string;
  status: 'ACTIVE' | 'OPTIMAL' | 'SYNCED';
  details: string;
}

interface SystemArchitectureFlowProps {
  projectId: string;
  projectName: string;
}

export const SystemArchitectureFlow: React.FC<SystemArchitectureFlowProps> = ({
  projectId,
  projectName,
}) => {
  const [activeNode, setActiveNode] = useState<ArchitectureNode | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [throughput, setThroughput] = useState<number>(420);
  const [avgLatency, setAvgLatency] = useState<number>(18);

  // Define tailored distributed topologies for each project
  const getNodesForProject = (id: string): ArchitectureNode[] => {
    switch (id) {
      case 'campusnet':
        return [
          {
            id: 'client',
            name: 'React Frontend',
            role: 'Client App Layer',
            type: 'client',
            protocol: 'HTTPS / WSS',
            latency: '24ms',
            tech: 'React 19 + TypeScript',
            status: 'OPTIMAL',
            details: 'Role-based SPA with instant WebSocket state updates and responsive UI.',
          },
          {
            id: 'gateway',
            name: 'API Gateway & Auth',
            role: 'Security & Router',
            type: 'gateway',
            protocol: 'JWT / Argon2',
            latency: '6ms',
            tech: 'RBAC Authorization',
            status: 'ACTIVE',
            details: 'Validates tokens, checks institutional role permissions, and limits rate.',
          },
          {
            id: 'service',
            name: 'NestJS Core API',
            role: 'Microservice Engine',
            type: 'service',
            protocol: 'REST / GraphQL',
            latency: '14ms',
            tech: 'NestJS + Prisma ORM',
            status: 'ACTIVE',
            details: 'Coordinates academic hubs, milestones, QR verification, and messaging.',
          },
          {
            id: 'queue',
            name: 'BullMQ & Redis',
            role: 'Asynchronous Broker',
            type: 'queue',
            protocol: 'TCP / Redis Stream',
            latency: '3ms',
            tech: 'Redis Pub/Sub',
            status: 'OPTIMAL',
            details: 'Queues PDF certificate generation, push notifications, and background tasks.',
          },
          {
            id: 'ai',
            name: 'FastAPI AI Engine',
            role: 'Intelligence Pipeline',
            type: 'ai',
            protocol: 'Async REST / JSON',
            latency: '38ms',
            tech: 'Python + Scikit-Learn',
            status: 'ACTIVE',
            details: 'Calculates skill-gap analysis, mentor matching vectors, and similarity scoring.',
          },
          {
            id: 'db',
            name: 'PostgreSQL DB',
            role: 'Relational Persistence',
            type: 'db',
            protocol: 'Postgres wire / SSL',
            latency: '5ms',
            tech: 'PostgreSQL 16',
            status: 'SYNCED',
            details: 'ACID transactional data store with indexed foreign keys and audit logs.',
          },
        ];

      case 'ridetotrack':
        return [
          {
            id: 'mobile',
            name: 'Flutter GPS Client',
            role: 'Telemetry Ingest Edge',
            type: 'client',
            protocol: 'WSS / HTTP/2',
            latency: '32ms',
            tech: 'Flutter + Dart GPS',
            status: 'OPTIMAL',
            details: 'Continuously polls hardware GPS sensor with battery-conserving filtering.',
          },
          {
            id: 'stream',
            name: 'FastAPI Stream Ingest',
            role: 'High-Throughput Backend',
            type: 'service',
            protocol: 'Async ASGI / REST',
            latency: '11ms',
            tech: 'Python FastAPI',
            status: 'ACTIVE',
            details: 'Accepts high-frequency coordinate payloads and validates timestamp signatures.',
          },
          {
            id: 'safety',
            name: 'Safety Evaluator',
            role: 'Geofence & Alert Rule',
            type: 'ai',
            protocol: 'Internal Bus',
            latency: '4ms',
            tech: 'Geofencing Algorithms',
            status: 'ACTIVE',
            details: 'Monitors transit route corridors and triggers boundary deviation alerts.',
          },
          {
            id: 'cloud',
            name: 'Railway Cloud Container',
            role: 'Infrastructure Runtime',
            type: 'gateway',
            protocol: 'Docker Engine',
            latency: '8ms',
            tech: 'Docker + Swagger',
            status: 'SYNCED',
            details: 'Auto-scaling container with automated OpenAPI live documentation endpoints.',
          },
        ];

      case 'paytrack':
        return [
          {
            id: 'client',
            name: 'Responsive Client',
            role: 'User Financial Portal',
            type: 'client',
            protocol: 'HTTPS / JSON',
            latency: '19ms',
            tech: 'TypeScript + Charts',
            status: 'OPTIMAL',
            details: 'Real-time dashboard for ICICI & Slice tracking with utilization charts.',
          },
          {
            id: 'ledger',
            name: 'Ledger Engine',
            role: 'Financial Calculations',
            type: 'service',
            protocol: 'Internal WASM/TS',
            latency: '2ms',
            tech: 'Pure TS Business Logic',
            status: 'ACTIVE',
            details: 'Calculates amortized due amounts, utilization ratios, and billing cycles.',
          },
          {
            id: 'firebase',
            name: 'Firebase Cloud DB',
            role: 'Real-Time Sync Store',
            type: 'db',
            protocol: 'Firestore SDK / TLS',
            latency: '26ms',
            tech: 'Cloud Firestore NoSQL',
            status: 'SYNCED',
            details: 'Multi-device cloud synchronization with encrypted payment transaction history.',
          },
          {
            id: 'scheduler',
            name: 'Due Reminder Dispatcher',
            role: 'Autonomous Alerts',
            type: 'queue',
            protocol: 'Cron Worker',
            latency: '9ms',
            tech: 'Cloud Notifications',
            status: 'ACTIVE',
            details: 'Tracks upcoming liability dates and surfaces proactive settlement notices.',
          },
        ];

      case 'aicareerhub':
        return [
          {
            id: 'client',
            name: 'Interactive UI',
            role: 'Career Toolkit Shell',
            type: 'client',
            protocol: 'Client-side DOM',
            latency: '1ms',
            tech: 'Vanilla JS + HTML5',
            status: 'OPTIMAL',
            details: 'Interactive resume upload, role predictor, and interview simulator.',
          },
          {
            id: 'ats',
            name: 'ATS Keyword Parser',
            role: 'Text Analysis Engine',
            type: 'service',
            protocol: 'Regex + In-Memory',
            latency: '12ms',
            tech: 'NLP Token Extraction',
            status: 'ACTIVE',
            details: 'Scans resumes for keyword density, technical competencies, and ATS compliance.',
          },
          {
            id: 'matcher',
            name: 'Career Role Tree',
            role: 'Role Prediction Logic',
            type: 'ai',
            protocol: 'Decision Heuristics',
            latency: '8ms',
            tech: 'Rule-Based ML Models',
            status: 'ACTIVE',
            details: 'Evaluates candidate capability scores against job profile requirements.',
          },
          {
            id: 'speech',
            name: 'Speech Synthesis API',
            role: 'Voice Interviewer',
            type: 'gateway',
            protocol: 'Browser Web Speech',
            latency: '4ms',
            tech: 'Web Speech Synthesis',
            status: 'OPTIMAL',
            details: 'Renders dynamic audio questions aloud for realistic technical mock interviews.',
          },
        ];

      default:
        // Default standard architecture for CIVICONE / MediGuru
        return [
          {
            id: 'client',
            name: 'Modern Web Client',
            role: 'User Interface Layer',
            type: 'client',
            protocol: 'HTTPS / TLS',
            latency: '20ms',
            tech: 'TypeScript / JavaScript',
            status: 'OPTIMAL',
            details: 'Accessible, responsive user interface with strict input validation.',
          },
          {
            id: 'workflow',
            name: 'Workflow Router',
            role: 'Business Logic Pipeline',
            type: 'service',
            protocol: 'Internal Bus',
            latency: '15ms',
            tech: 'Component State Engine',
            status: 'ACTIVE',
            details: 'Handles state progression, user actions, and error boundaries.',
          },
          {
            id: 'data',
            name: 'Validated Store',
            role: 'Persistence & Schema',
            type: 'db',
            protocol: 'Encrypted Storage',
            latency: '10ms',
            tech: 'Structured Schema',
            status: 'SYNCED',
            details: 'Maintains records, categorization hierarchy, and data consistency.',
          },
        ];
    }
  };

  const nodes = getNodesForProject(projectId);

  // Trigger packet simulation animation across nodes
  const triggerSimulation = () => {
    if (isSimulating) return;
    cinematicSound.playDronePulse();
    setIsSimulating(true);
    setActiveStepIndex(0);

    // Randomize slight telemetry jitter
    setThroughput(Math.floor(Math.random() * 200 + 450));
    setAvgLatency(Math.floor(Math.random() * 8 + 14));

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step >= nodes.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsSimulating(false);
          setActiveStepIndex(-1);
          cinematicSound.playConfirmChirp();
        }, 400);
      } else {
        setActiveStepIndex(step);
        cinematicSound.playMechanicalClick();
      }
    }, 450);
  };

  const getNodeIcon = (type: ArchitectureNode['type']) => {
    switch (type) {
      case 'client':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'gateway':
        return <Shield className="w-4 h-4 text-amber-400" />;
      case 'service':
        return <Server className="w-4 h-4 text-blue-400" />;
      case 'queue':
        return <Layers className="w-4 h-4 text-purple-400" />;
      case 'ai':
        return <Cpu className="w-4 h-4 text-amber-400" />;
      case 'db':
        return <Database className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="w-full rounded-2xl bg-[#0B0C10] border border-[#27272A] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden group/arch">
      {/* Background Micro-Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#F59E0B_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

      {/* Header Bar: Status & Simulation Trigger */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#22242B]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-[11px] font-mono font-bold tracking-wider text-white uppercase">
            LIVE SYSTEM TOPOLOGY
          </span>
          <span className="text-[10px] font-mono text-[#8B949E] hidden sm:inline">
            // {projectName}
          </span>
        </div>

        {/* Telemetry Pills + Simulation Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-[#9CA3AF] px-2 py-1 rounded bg-[#14161C] border border-[#262832]">
            <span>REQ: <span className="text-amber-400 font-bold">{throughput}/s</span></span>
            <span className="text-[#3E424E]">&bull;</span>
            <span>PING: <span className="text-emerald-400 font-bold">{avgLatency}ms</span></span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerSimulation();
            }}
            disabled={isSimulating}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold transition-all ${
              isSimulating
                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50'
                : 'bg-gradient-to-r from-amber-400 to-amber-500 text-black hover:from-amber-300 hover:to-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
            }`}
          >
            {isSimulating ? (
              <>
                <RefreshCw className="w-3 h-3 animate-spin text-amber-300" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Simulate Flow</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Nodes Pipeline Grid */}
      <div className="relative z-10 my-2">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5">
          {nodes.map((node, index) => {
            const isStepActive = activeStepIndex === index;
            const isSelected = activeNode?.id === node.id;

            return (
              <div
                key={node.id}
                onClick={(e) => {
                  e.stopPropagation();
                  cinematicSound.playMechanicalClick();
                  setActiveNode(node);
                }}
                className={`relative p-3 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between text-left ${
                  isStepActive
                    ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.35)] scale-[1.02]'
                    : isSelected
                    ? 'bg-[#181A22] border-amber-400/80 shadow-md'
                    : 'bg-[#12141A] border-[#252830] hover:border-amber-500/40 hover:bg-[#161820]'
                }`}
              >
                {/* Active Step Pulse Indicator */}
                {isStepActive && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-90" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                  </span>
                )}

                {/* Node Top Row: Type Icon + Step Number */}
                <div className="flex items-center justify-between mb-2">
                  <div className="p-1 rounded-md bg-[#1B1D26] border border-[#2B2E3C]">
                    {getNodeIcon(node.type)}
                  </div>
                  <span className="text-[10px] font-mono text-[#8B949E]">
                    0{index + 1}
                  </span>
                </div>

                {/* Node Title & Role */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-white tracking-wide truncate">
                    {node.name}
                  </h4>
                  <p className="text-[10px] font-mono text-amber-400/80 truncate">
                    {node.role}
                  </p>
                </div>

                {/* Node Bottom Telemetry */}
                <div className="mt-2 pt-2 border-t border-[#1F222C] flex items-center justify-between text-[9px] font-mono text-[#7D8590]">
                  <span className="truncate">{node.protocol}</span>
                  <span className="text-emerald-400 font-semibold">{node.latency}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Node Telemetry Inspector */}
      <div className="relative z-10 mt-3 pt-3 border-t border-[#1F222C]">
        <AnimatePresence mode="wait">
          {activeNode ? (
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="p-3 rounded-xl bg-[#14161E] border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{activeNode.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-400/10 text-amber-400 border border-amber-400/30">
                    {activeNode.tech}
                  </span>
                </div>
                <p className="text-[11px] text-[#A0AEC0] leading-snug">
                  {activeNode.details}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 text-[10px] text-[#718096]">
                <div>
                  <span className="text-[#A0AEC0]">PROTOCOL: </span>
                  <span className="text-white font-bold">{activeNode.protocol}</span>
                </div>
                <div>
                  <span className="text-[#A0AEC0]">LATENCY: </span>
                  <span className="text-emerald-400 font-bold">{activeNode.latency}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="p-2.5 rounded-xl bg-[#12131A] border border-[#22242E] flex items-center justify-between text-[11px] font-mono text-[#8B949E]">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Click any node to inspect architecture protocols &amp; telemetry</span>
              </span>
              <span className="text-amber-400 font-semibold text-[10px]">
                {nodes.length} DISTRIBUTED NODES
              </span>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
