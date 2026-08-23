import type { ReactNode } from "react";
import {
  Award,
  Binary,
  Bot,
  BrainCircuit,
  Cpu,
  Database,
  FileCheck2,
  Fingerprint,
  GraduationCap,
  Lock,
  Radio,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Primitives — pure CSS 3D, no libraries                              */
/* ------------------------------------------------------------------ */

/** Tilted orbital ring with optional travelling nodes. */
function Orbit({
  inset = "0%",
  tiltX = 74,
  tiltY = 0,
  tiltZ = 0,
  dur = 26,
  reverse = false,
  ring = "border-primary/25",
  dot = "bg-primary",
  dots = 1,
}: {
  inset?: string;
  tiltX?: number;
  tiltY?: number;
  tiltZ?: number;
  dur?: number;
  reverse?: boolean;
  ring?: string;
  dot?: string;
  dots?: number;
}) {
  return (
    <div
      className="absolute preserve-3d"
      style={{
        inset,
        transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${tiltZ}deg)`,
      }}
      aria-hidden
    >
      <div
        className={cn("absolute inset-0 rounded-full border animate-spin-slow", ring)}
        style={{ animationDuration: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {Array.from({ length: dots }, (_, i) => {
          const a = (i / dots) * Math.PI * 2;
          return (
            <span
              key={i}
              className={cn("absolute h-1.5 w-1.5 rounded-full shadow-[0_0_10px_var(--cyan)]", dot)}
              style={{
                left: `${(50 + 50 * Math.cos(a)).toFixed(2)}%`,
                top: `${(50 + 50 * Math.sin(a)).toFixed(2)}%`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/** Glass / holographic sphere with specular highlight. */
function Orb({
  inset = "32%",
  children,
  tint = "var(--cyan)",
  z = 0,
}: {
  inset?: string;
  children?: ReactNode;
  tint?: string;
  z?: number;
}) {
  return (
    <div
      className="absolute grid place-items-center rounded-full"
      style={{
        inset,
        transform: `translateZ(${z}px)`,
        background: `radial-gradient(circle at 32% 26%, color-mix(in oklab, ${tint} 45%, transparent), color-mix(in oklab, var(--surface) 92%, transparent) 62%)`,
        boxShadow: `inset 0 1px 0 color-mix(in oklab, ${tint} 45%, transparent), 0 0 48px -6px color-mix(in oklab, ${tint} 45%, transparent)`,
        border: `1px solid color-mix(in oklab, ${tint} 30%, transparent)`,
      }}
      aria-hidden
    >
      <span className="absolute inset-2 rounded-full border border-primary/15" />
      {children}
    </div>
  );
}

/** Floating holographic glass panel positioned in 3D space. */
function Panel({
  className,
  style,
  children,
  delay = 0,
}: {
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
  delay?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn("absolute glass animate-float rounded-md px-2 py-1.5", className)}
      style={{ animationDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
}

function Chip({ icon: Icon, label }: { icon: typeof Cpu; label: string }) {
  return (
    <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
      <Icon className="h-3 w-3 text-primary" aria-hidden />
      {label}
    </span>
  );
}

/** Wire-frame cube built from six translated faces. */
function CubeFrame({ size = 56, children }: { size?: number; children?: ReactNode }) {
  const faces = [
    { t: `translateZ(${size}px)` },
    { t: `rotateY(180deg) translateZ(${size}px)` },
    { t: `rotateY(90deg) translateZ(${size}px)` },
    { t: `rotateY(-90deg) translateZ(${size}px)` },
    { t: `rotateX(90deg) translateZ(${size}px)` },
    { t: `rotateX(-90deg) translateZ(${size}px)` },
  ];
  return (
    <div className="absolute inset-0 grid place-items-center preserve-3d" aria-hidden>
      <div className="relative preserve-3d" style={{ width: size * 2, height: size * 2 }}>
        {faces.map((f, i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-sm border border-primary/30 bg-primary/5"
            style={{ transform: f.t, backdropFilter: "blur(2px)" }}
          />
        ))}
        {children}
      </div>
    </div>
  );
}

const stage = "absolute inset-0 preserve-3d";

/* ------------------------------------------------------------------ */
/* HERO — AI Security Core                                             */
/* ------------------------------------------------------------------ */

export function HeroCoreObject() {
  return (
    <div className={stage}>
      <Orbit inset="0%" tiltX={72} dur={30} dots={3} />
      <Orbit inset="10%" tiltX={68} tiltZ={40} dur={38} reverse ring="border-accent/25" dot="bg-accent" dots={2} />
      <Orbit inset="20%" tiltX={80} tiltY={30} dur={24} ring="border-violet/25" dot="bg-violet" dots={2} />
      <Orb inset="33%" z={10}>
        <ShieldCheck className="relative h-9 w-9 text-primary" aria-hidden />
      </Orb>
      <Panel className="left-0 top-8" style={{ transform: "translateZ(60px)" }}>
        <Chip icon={Cpu} label="MODEL" />
      </Panel>
      <Panel className="right-0 top-1/3" style={{ transform: "translateZ(46px)" }} delay={1.1}>
        <Chip icon={Database} label="DATA" />
      </Panel>
      <Panel className="bottom-6 left-4" style={{ transform: "translateZ(70px)" }} delay={2.1}>
        <Chip icon={Lock} label="SECURE" />
      </Panel>
      <span
        aria-hidden
        className="absolute bottom-2 right-2 font-mono text-[9px] leading-relaxed text-primary/50"
        style={{ transform: "translateZ(30px)" }}
      >
        01001101
        <br />
        11010010
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ABOUT — biometric identity orb                                      */
/* ------------------------------------------------------------------ */

export function IdentityOrbObject() {
  return (
    <div className={stage}>
      <Orbit inset="4%" tiltX={78} dur={34} ring="border-accent/25" dot="bg-accent" dots={2} />
      <Orbit inset="16%" tiltX={64} tiltZ={-35} dur={28} reverse dots={2} />
      <Orb inset="28%" tint="var(--lime)" z={8}>
        <Fingerprint className="relative h-10 w-10 text-accent" aria-hidden />
        <span
          aria-hidden
          className="absolute inset-x-3 h-px bg-gradient-to-r from-transparent via-accent to-transparent animate-scan"
        />
        <span aria-hidden className="absolute inset-4 rounded-full border border-dashed border-accent/30" />
      </Orb>
      <Panel className="left-1 top-1/4" style={{ transform: "translateZ(54px)" }}>
        <Chip icon={ScanLine} label="ID VERIFIED" />
      </Panel>
      <Panel className="bottom-8 right-0" style={{ transform: "translateZ(48px)" }} delay={1.5}>
        <Chip icon={ShieldCheck} label="TRUST 99%" />
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SKILLS — cyber skill network                                        */
/* ------------------------------------------------------------------ */

const skillNodes = [
  { icon: Terminal, label: "PYTHON" },
  { icon: BrainCircuit, label: "AI/ML" },
  { icon: Database, label: "DATA" },
  { icon: ShieldCheck, label: "SEC" },
  { icon: Bot, label: "AUTO" },
  { icon: Binary, label: "LINUX" },
];

export function SkillNetworkObject() {
  return (
    <div className={stage}>
      <Orbit inset="8%" tiltX={70} dur={40} ring="border-border" dot="bg-primary" dots={1} />
      <div className="absolute inset-0 preserve-3d animate-spin-slow" style={{ animationDuration: "52s" }} aria-hidden>
        {skillNodes.map(({ icon, label }, i) => {
          const a = (i / skillNodes.length) * Math.PI * 2;
          return (
            <div
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2 glass rounded-md px-2 py-1"
              style={{
                left: `${(50 + 40 * Math.cos(a)).toFixed(2)}%`,
                top: `${(50 + 40 * Math.sin(a)).toFixed(2)}%`,
                transform: `translate(-50%,-50%) translateZ(${(20 + i * 6).toFixed(0)}px)`,
              }}
            >
              <Chip icon={icon} label={label} />
            </div>
          );
        })}
      </div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
        {skillNodes.map((_, i) => {
          const a = (i / skillNodes.length) * Math.PI * 2;
          return (
            <line
              key={i}
              x1="100"
              y1="100"
              x2={(100 + 80 * Math.cos(a)).toFixed(2)}
              y2={(100 + 80 * Math.sin(a)).toFixed(2)}
              stroke="var(--cyan)"
              strokeWidth="0.6"
              strokeDasharray="3 5"
              className="animate-dash"
            />
          );
        })}
      </svg>
      <Orb inset="36%" z={16}>
        <Cpu className="relative h-8 w-8 text-primary" aria-hidden />
      </Orb>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PROJECTS — holographic server cube                                  */
/* ------------------------------------------------------------------ */

export function ProjectServerObject() {
  return (
    <div className={stage}>
      <Orbit inset="2%" tiltX={76} dur={44} ring="border-border" dots={2} />
      <CubeFrame size={56}>
        <span
          aria-hidden
          className="absolute inset-x-3 top-4 space-y-1.5"
          style={{ transform: "translateZ(58px)" }}
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="block h-1.5 rounded-sm bg-primary/50 animate-pulse-node"
              style={{ width: `${70 - i * 12}%`, animationDelay: `${i * 0.35}s` }}
            />
          ))}
        </span>
      </CubeFrame>
      <Panel className="left-0 top-6 font-mono" style={{ transform: "translateZ(90px)" }}>
        <Chip icon={Terminal} label="DEPLOY" />
      </Panel>
      <Panel className="bottom-6 right-0" style={{ transform: "translateZ(80px)" }} delay={1.4}>
        <Chip icon={Workflow} label="CI/CD" />
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CERTIFICATIONS — digital certificate vault                          */
/* ------------------------------------------------------------------ */

export function CertVaultObject() {
  return (
    <div className={stage}>
      <Orbit inset="6%" tiltX={72} dur={32} ring="border-amber/30" dot="bg-amber" dots={3} />
      <Orbit inset="18%" tiltX={66} tiltZ={45} dur={40} reverse />
      <div
        className="absolute inset-[28%] glass-strong grid place-items-center rounded-lg"
        style={{ transform: "translateZ(34px)", boxShadow: "var(--glow-soft)" }}
        aria-hidden
      >
        <FileCheck2 className="h-9 w-9 text-primary" aria-hidden />
        <span className="absolute inset-x-3 bottom-4 space-y-1">
          {[0, 1].map((i) => (
            <span key={i} className="block h-1 rounded-sm bg-primary/30" style={{ width: `${80 - i * 25}%` }} />
          ))}
        </span>
      </div>
      <Panel className="right-2 top-1/4" style={{ transform: "translateZ(62px)" }}>
        <Chip icon={Lock} label="VERIFIED" />
      </Panel>
      <Panel className="bottom-8 left-0" style={{ transform: "translateZ(52px)" }} delay={1.7}>
        <Chip icon={Award} label="CREDENTIAL" />
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* EDUCATION — neural knowledge network                                */
/* ------------------------------------------------------------------ */

const neuralNodes = [
  [30, 40],
  [30, 100],
  [30, 160],
  [100, 65],
  [100, 135],
  [170, 100],
];

export function KnowledgeObject() {
  return (
    <div className={stage}>
      <Orbit inset="4%" tiltX={74} dur={36} ring="border-violet/25" dot="bg-violet" dots={2} />
      <svg viewBox="0 0 200 200" className="absolute inset-[8%] h-[84%] w-[84%]" aria-hidden>
        {neuralNodes.map(([x1, y1], i) =>
          neuralNodes.slice(i + 1).map(([x2, y2], j) => (
            <line
              key={`${i}-${j}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--violet)"
              strokeWidth="0.5"
              strokeDasharray="4 6"
              className="animate-dash"
              opacity="0.5"
            />
          )),
        )}
        {neuralNodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="4.5"
            fill="var(--cyan)"
            className="animate-pulse-node"
            style={{ animationDelay: `${i * 0.4}s`, transformOrigin: `${x}px ${y}px` }}
          />
        ))}
      </svg>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glass grid h-16 w-16 place-items-center rounded-xl"
        style={{ transform: "translate(-50%,-50%) translateZ(50px)" }}
        aria-hidden
      >
        <GraduationCap className="h-7 w-7 text-primary" aria-hidden />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ACHIEVEMENTS — cyber achievement core                               */
/* ------------------------------------------------------------------ */

export function AchievementObject() {
  return (
    <div className={stage}>
      <Orbit inset="2%" tiltX={70} dur={30} ring="border-amber/30" dot="bg-amber" dots={4} />
      <Orbit inset="14%" tiltX={62} tiltZ={-40} dur={38} reverse ring="border-accent/25" dot="bg-accent" dots={2} />
      <Orb inset="32%" tint="var(--amber)" z={14}>
        <Award className="relative h-9 w-9 text-amber" aria-hidden />
      </Orb>
      {[
        { cls: "left-2 top-10", d: 0 },
        { cls: "right-3 bottom-12", d: 1.2 },
        { cls: "right-6 top-6", d: 2.2 },
      ].map(({ cls, d }) => (
        <Panel key={cls} className={cls} style={{ transform: "translateZ(56px)" }} delay={d}>
          <Chip icon={Sparkles} label="MILESTONE" />
        </Panel>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SPECIALIZATIONS — multi-domain technology sphere                    */
/* ------------------------------------------------------------------ */

const domains = ["AI", "DATA", "PYTHON", "SECURITY", "AUTOMATION"];

export function DomainSphereObject() {
  return (
    <div className={stage}>
      {[0, 36, 72, 108, 144].map((deg, i) => (
        <Orbit
          key={deg}
          inset="6%"
          tiltX={80}
          tiltY={deg}
          dur={34 + i * 4}
          reverse={i % 2 === 1}
          ring={i % 2 ? "border-accent/20" : "border-primary/20"}
          dot={i % 2 ? "bg-accent" : "bg-primary"}
          dots={1}
        />
      ))}
      <div className="absolute inset-0 preserve-3d animate-spin-slow" style={{ animationDuration: "60s" }} aria-hidden>
        {domains.map((d, i) => {
          const a = (i / domains.length) * Math.PI * 2;
          return (
            <span
              key={d}
              className="absolute glass rounded px-1.5 py-0.5 font-mono text-[9px] tracking-[0.16em] text-primary"
              style={{
                left: `${(50 + 44 * Math.cos(a)).toFixed(2)}%`,
                top: `${(50 + 30 * Math.sin(a)).toFixed(2)}%`,
                transform: `translate(-50%,-50%) translateZ(${30 + i * 8}px)`,
              }}
            >
              {d}
            </span>
          );
        })}
      </div>
      <Orb inset="36%" tint="var(--violet)" z={10}>
        <BrainCircuit className="relative h-8 w-8 text-violet" aria-hidden />
      </Orb>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CONTACT — secure communication core                                 */
/* ------------------------------------------------------------------ */

export function SecureChannelObject() {
  return (
    <div className={stage}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="absolute inset-[18%] rounded-full border border-primary/30 animate-signal"
          style={{ animationDelay: `${i * 1.4}s` }}
        />
      ))}
      <Orbit inset="4%" tiltX={74} dur={30} dots={2} />
      <Orbit inset="16%" tiltX={68} tiltZ={50} dur={26} reverse ring="border-accent/25" dot="bg-accent" dots={2} />
      <Orb inset="32%" z={12}>
        <Lock className="relative h-8 w-8 text-primary" aria-hidden />
      </Orb>
      <Panel className="left-0 top-1/3" style={{ transform: "translateZ(58px)" }}>
        <Chip icon={Radio} label="CHANNEL OPEN" />
      </Panel>
      <Panel className="bottom-8 right-0" style={{ transform: "translateZ(48px)" }} delay={1.6}>
        <Chip icon={ShieldCheck} label="AES-256" />
      </Panel>
    </div>
  );
}
