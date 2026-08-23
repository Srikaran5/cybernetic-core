import { useEffect, useRef, useState } from "react";

/**
 * CyberKeyUnlockIntro
 * Full-screen, fully automatic cyber-security unlock intro (~2.3s).
 * Self-contained: no dependencies, no changes to styles.css.
 * Uses the portfolio's existing tokens (--cyan, --lime, --surface, --background).
 */

type Phase =
  | "INITIALIZING"
  | "KEY_ARRIVING"
  | "KEY_INSERTING"
  | "UNLOCKING"
  | "ACCESS_GRANTED"
  | "ENTERING_PORTFOLIO"
  | "COMPLETE";

const TIMELINE: [Phase, number][] = [
  ["KEY_ARRIVING", 400],
  ["KEY_INSERTING", 800],
  ["UNLOCKING", 1100],
  ["ACCESS_GRANTED", 1500],
  ["ENTERING_PORTFOLIO", 1900],
  ["COMPLETE", 2450],
];

const HUD_TEXT: Partial<Record<Phase, string>> = {
  INITIALIZING: "SECURITY PROTOCOL INITIALIZING",
  KEY_ARRIVING: "AUTHENTICATION KEY DETECTED",
  KEY_INSERTING: "ACCESS KEY VERIFIED",
  UNLOCKING: "DECRYPTING SESSION",
  ACCESS_GRANTED: "ACCESS GRANTED",
};

export function CyberKeyUnlockIntro() {
  const [phase, setPhase] = useState<Phase>("INITIALIZING");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setPhase("ACCESS_GRANTED");
      timers.current.push(window.setTimeout(() => setPhase("COMPLETE"), 500));
    } else {
      for (const [next, at] of TIMELINE) {
        timers.current.push(window.setTimeout(() => setPhase(next), at));
      }
    }

    // Hard safety net: never let the overlay block the site.
    timers.current.push(window.setTimeout(() => setPhase("COMPLETE"), 4000));

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    if (phase === "COMPLETE") document.body.style.overflow = "";
  }, [phase]);

  if (phase === "COMPLETE") return null;

  return (
    <div className="cku" data-phase={phase} aria-hidden="true" role="presentation">
      <style>{CSS}</style>

      {/* background: grid + scanlines + circuit traces + particles */}
      <div className="cku-grid" />
      <div className="cku-scan" />
      <svg className="cku-circuit" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <g stroke="var(--cyan)" fill="none" strokeWidth="1" opacity="0.28">
          <path className="cku-trace" d="M0 140 H220 L280 200 H520" />
          <path className="cku-trace" d="M1200 660 H980 L920 600 H700" />
          <path className="cku-trace" d="M0 690 H160 L230 620 H430" />
          <path className="cku-trace" d="M1200 180 H1010 L950 240 H780" />
        </g>
        <g fill="var(--cyan)" opacity="0.5">
          <circle cx="220" cy="140" r="3" />
          <circle cx="980" cy="660" r="3" />
          <circle cx="160" cy="690" r="3" />
          <circle cx="1010" cy="180" r="3" />
        </g>
      </svg>
      <div className="cku-particles">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              animationDelay: `${p.d}ms`,
              width: p.s,
              height: p.s,
            }}
          />
        ))}
      </div>

      {/* stage */}
      <div className="cku-stage">
        <div className="cku-rings">
          <span />
          <span />
          <span />
        </div>
        <div className="cku-burst" />

        <div className="cku-lockwrap">
          <svg className="cku-lock" viewBox="0 0 200 230" fill="none">
            <defs>
              <linearGradient id="cku-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.18" />
                <stop offset="55%" stopColor="var(--cyan)" stopOpacity="0.05" />
                <stop offset="100%" stopColor="var(--lime)" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="cku-edge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--cyan)" />
                <stop offset="100%" stopColor="var(--lime)" />
              </linearGradient>
            </defs>

            {/* shield silhouette */}
            <path
              className="cku-shield"
              d="M100 8 178 40v78c0 52-33 86-78 104-45-18-78-52-78-104V40L100 8Z"
              fill="url(#cku-glass)"
              stroke="url(#cku-edge)"
              strokeWidth="1.2"
              opacity="0.75"
            />
            <path
              d="M100 22 166 49v69c0 44-28 73-66 89-38-16-66-45-66-89V49L100 22Z"
              stroke="var(--cyan)"
              strokeWidth="0.6"
              opacity="0.28"
            />

            {/* shackle */}
            <g className="cku-shackle">
              <path
                d="M70 108V84a30 30 0 0 1 60 0v24"
                stroke="url(#cku-edge)"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* body */}
            <rect
              className="cku-body"
              x="58"
              y="106"
              width="84"
              height="70"
              rx="12"
              fill="url(#cku-glass)"
              stroke="url(#cku-edge)"
              strokeWidth="1.4"
            />
            <rect
              x="66"
              y="114"
              width="68"
              height="54"
              rx="8"
              stroke="var(--cyan)"
              strokeWidth="0.6"
              opacity="0.35"
              fill="none"
            />
            {/* keyhole */}
            <g className="cku-keyhole">
              <circle cx="100" cy="132" r="8" stroke="url(#cku-edge)" strokeWidth="2" fill="none" />
              <path d="M100 140v18" stroke="url(#cku-edge)" strokeWidth="4" strokeLinecap="round" />
            </g>
            {/* data bits */}
            <g fill="var(--cyan)" opacity="0.55">
              <rect x="68" y="186" width="10" height="3" rx="1.5" />
              <rect x="82" y="186" width="18" height="3" rx="1.5" />
              <rect x="104" y="186" width="7" height="3" rx="1.5" />
            </g>
          </svg>

          {/* cyber key */}
          <svg className="cku-key" viewBox="0 0 220 60" fill="none">
            <defs>
              <linearGradient id="cku-keyg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--lime)" />
                <stop offset="100%" stopColor="var(--cyan)" />
              </linearGradient>
            </defs>
            <g stroke="url(#cku-keyg)" strokeWidth="2.4" fill="none" strokeLinejoin="round">
              <circle cx="180" cy="30" r="22" />
              <circle cx="180" cy="30" r="12" strokeWidth="1.2" opacity="0.7" />
              <path d="M158 30H36" strokeLinecap="round" />
              <path d="M52 30v14M68 30v10M84 30v16" strokeLinecap="round" strokeWidth="3" />
              <path d="M36 22v16" strokeLinecap="round" />
            </g>
            <g stroke="var(--cyan)" strokeWidth="1" opacity="0.55">
              <path d="M196 14l14-8M196 46l14 8M204 30h16" strokeLinecap="round" />
            </g>
          </svg>

          <div className="cku-trail" />
          <div className="cku-platform" />
        </div>

        <div className="cku-granted">ACCESS GRANTED</div>
      </div>

      {/* HUD */}
      <div className="cku-hud cku-hud-tl">SYS // SECURE-LINK</div>
      <div className="cku-hud cku-hud-tr">NODE 0x1F · ENCRYPTED</div>
      <div className="cku-hud cku-hud-br">01001000 01001001</div>
      <div className="cku-status">{HUD_TEXT[phase] ?? ""}</div>
    </div>
  );
}

const PARTICLES = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 100,
  y: (i * 61) % 100,
  d: (i * 233) % 3000,
  s: 1 + (i % 3),
}));

const CSS = `
.cku{position:fixed;inset:0;z-index:9999;overflow:hidden;background:
 radial-gradient(120% 90% at 50% 45%, color-mix(in oklab, var(--surface) 60%, transparent), transparent 70%),
 radial-gradient(100% 100% at 50% 50%, oklch(0.13 0.015 250), oklch(0.08 0.012 250));
 display:grid;place-items:center;
 transition:opacity .55s ease, transform .55s cubic-bezier(.22,1,.36,1);}
.cku[data-phase="ENTERING_PORTFOLIO"]{opacity:0;transform:scale(1.35);pointer-events:none;}
.cku-grid{position:absolute;inset:-10%;
 background-image:linear-gradient(to right,var(--grid-line) 1px,transparent 1px),
 linear-gradient(to bottom,var(--grid-line) 1px,transparent 1px);background-size:52px 52px;
 mask-image:radial-gradient(circle at 50% 50%, #000 30%, transparent 78%);
 animation:cku-gridin 1.2s ease-out both;}
@keyframes cku-gridin{from{opacity:0;transform:scale(1.06)}to{opacity:1;transform:none}}
.cku-scan{position:absolute;inset:0;pointer-events:none;opacity:.35;
 background:repeating-linear-gradient(to bottom,transparent 0 3px,oklch(0 0 0/18%) 3px 4px);}
.cku-circuit{position:absolute;inset:0;width:100%;height:100%;opacity:.6;}
.cku-trace{stroke-dasharray:260;stroke-dashoffset:260;animation:cku-draw 1.6s ease-out forwards;}
@keyframes cku-draw{to{stroke-dashoffset:0}}
.cku-particles span{position:absolute;border-radius:9999px;background:var(--cyan);opacity:.45;
 animation:cku-float 5s linear infinite;}
@keyframes cku-float{0%{transform:translateY(0);opacity:0}30%{opacity:.5}100%{transform:translateY(-90px);opacity:0}}
.cku-stage{position:relative;display:grid;place-items:center;width:min(78vw,420px);aspect-ratio:1;}
.cku-lockwrap{position:relative;width:100%;display:grid;place-items:center;
 animation:cku-lockin .55s cubic-bezier(.22,1,.36,1) both;}
@keyframes cku-lockin{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:none}}
.cku-lock{width:min(46vw,210px);filter:drop-shadow(0 0 18px color-mix(in oklab,var(--cyan) 35%,transparent));
 transition:filter .35s ease;}
.cku[data-phase="KEY_INSERTING"] .cku-lock{animation:cku-shake .3s ease-in-out;
 filter:drop-shadow(0 0 30px color-mix(in oklab,var(--cyan) 60%,transparent));}
@keyframes cku-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.cku[data-phase="UNLOCKING"] .cku-lock,
.cku[data-phase="ACCESS_GRANTED"] .cku-lock{filter:drop-shadow(0 0 38px color-mix(in oklab,var(--cyan) 65%,transparent));}
.cku[data-phase="UNLOCKING"] .cku-lock{animation:cku-glitch .28s steps(2) 1;}
@keyframes cku-glitch{0%{transform:translate(0)}40%{transform:translate(-2px,1px)}70%{transform:translate(2px,-1px)}100%{transform:none}}
.cku-shackle{transform-origin:130px 108px;transition:transform .45s cubic-bezier(.34,1.4,.5,1);}
.cku[data-phase="UNLOCKING"] .cku-shackle,
.cku[data-phase="ACCESS_GRANTED"] .cku-shackle,
.cku[data-phase="ENTERING_PORTFOLIO"] .cku-shackle{transform:rotate(-38deg) translateY(-6px);}
.cku-key{position:absolute;width:min(40vw,190px);left:50%;top:52%;
 transform:translate(60vw,-50%) scale(.9);opacity:0;
 filter:drop-shadow(0 0 14px color-mix(in oklab,var(--cyan) 55%,transparent));
 transition:transform .42s cubic-bezier(.22,1,.36,1), opacity .25s ease;}
.cku[data-phase="KEY_ARRIVING"] .cku-key{opacity:1;transform:translate(6%,-50%) scale(.9);}
.cku[data-phase="KEY_INSERTING"] .cku-key,
.cku[data-phase="UNLOCKING"] .cku-key,
.cku[data-phase="ACCESS_GRANTED"] .cku-key{opacity:1;transform:translate(-14%,-50%) scale(.9);}
.cku[data-phase="ENTERING_PORTFOLIO"] .cku-key{opacity:0;transform:translate(-14%,-50%) scale(.9);}
.cku-trail{position:absolute;right:-4%;top:52%;height:2px;width:38%;transform:translateY(-50%);opacity:0;
 background:linear-gradient(to left,color-mix(in oklab,var(--cyan) 70%,transparent),transparent);}
.cku[data-phase="KEY_ARRIVING"] .cku-trail{opacity:1;animation:cku-fadeout .5s ease forwards;}
@keyframes cku-fadeout{to{opacity:0}}
.cku-platform{position:absolute;bottom:4%;left:50%;transform:translateX(-50%) rotateX(72deg);
 width:min(52vw,240px);height:min(52vw,240px);border-radius:9999px;
 border:1px solid color-mix(in oklab,var(--cyan) 35%,transparent);
 box-shadow:0 0 60px -10px color-mix(in oklab,var(--cyan) 45%,transparent);
 background:radial-gradient(circle,color-mix(in oklab,var(--cyan) 12%,transparent),transparent 70%);}
.cku-rings{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;}
.cku-rings span{position:absolute;border-radius:9999px;border:1px solid color-mix(in oklab,var(--cyan) 22%,transparent);}
.cku-rings span:nth-child(1){width:86%;height:86%;animation:cku-spin 18s linear infinite;border-style:dashed;}
.cku-rings span:nth-child(2){width:98%;height:98%;opacity:.5;}
.cku-rings span:nth-child(3){width:70%;height:70%;opacity:.35;animation:cku-spin 12s linear infinite reverse;border-style:dotted;}
@keyframes cku-spin{to{transform:rotate(360deg)}}
.cku-burst{position:absolute;width:40%;height:40%;border-radius:9999px;opacity:0;
 background:radial-gradient(circle,color-mix(in oklab,var(--cyan) 55%,transparent),transparent 70%);}
.cku[data-phase="UNLOCKING"] .cku-burst{animation:cku-burst .6s ease-out forwards;}
@keyframes cku-burst{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(2.6)}}
.cku-granted{position:absolute;bottom:-2.2rem;font-family:var(--font-mono),monospace;
 font-size:clamp(.85rem,2.6vw,1.35rem);letter-spacing:.42em;font-weight:400;text-indent:.42em;
 color:var(--cyan);text-shadow:0 0 18px color-mix(in oklab,var(--cyan) 55%,transparent);
 opacity:0;transition:opacity .3s ease;white-space:nowrap;}
.cku[data-phase="ACCESS_GRANTED"] .cku-granted{opacity:1;animation:cku-flick .5s steps(3) 1;}
.cku[data-phase="ENTERING_PORTFOLIO"] .cku-granted{opacity:0;}
@keyframes cku-flick{0%{opacity:.2}30%{opacity:1}45%{opacity:.4}100%{opacity:1}}
.cku-hud{position:absolute;font-family:var(--font-mono),monospace;font-size:.62rem;letter-spacing:.24em;
 text-transform:uppercase;color:color-mix(in oklab,var(--cyan) 60%,transparent);opacity:.7;}
.cku-hud-tl{top:1.4rem;left:1.4rem}.cku-hud-tr{top:1.4rem;right:1.4rem}
.cku-hud-br{bottom:1.4rem;right:1.4rem}
.cku-status{position:absolute;bottom:2.6rem;left:50%;transform:translateX(-50%);
 font-family:var(--font-mono),monospace;font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;
 color:var(--muted-foreground);white-space:nowrap;}
@media (max-width:480px){.cku-hud{font-size:.55rem;letter-spacing:.18em}}
@media (prefers-reduced-motion:reduce){
 .cku,.cku *{animation:none!important;transition:opacity .25s ease!important}
 .cku-granted{opacity:1!important}.cku-key,.cku-trail{display:none}
}
`;

export default CyberKeyUnlockIntro;
