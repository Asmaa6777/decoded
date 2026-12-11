import { useEffect, useState } from "react";
import { Legend, Panel, Toggle, btn } from "@/components/mdx/vizKit";

/* ============================================================
   1. AtomConductorVisualizer
      Compare Copper (Conductor), Rubber (Insulator), Silicon
      (Semiconductor) under an applied electrical push.
   ============================================================ */

type MaterialKind = "copper" | "rubber" | "silicon";

const MATERIAL_INFO: Record<
  MaterialKind,
  {
    name: string;
    summary: string;
    freeLabel: string;
  }
> = {
  copper: {
    name: "Copper (Conductor)",
    summary:
      "Each copper atom holds its outer electron loosely. Those loose electrons detach and form a shared sea that drifts smoothly whenever a battery pushes.",
    freeLabel: "Free electrons drift easily",
  },
  rubber: {
    name: "Rubber (Insulator)",
    summary:
      "Every electron stays tightly locked to its own atom. Even when a battery pushes hard, the electrons only wobble slightly and cannot travel down the wire.",
    freeLabel: "Electrons stay locked in place",
  },
  silicon: {
    name: "Silicon (Semiconductor)",
    summary:
      "Normally acts like an insulator, but a small electrical control signal frees electrons to move. That controllable switchability is why chips are made of silicon.",
    freeLabel: "Controllable: blocks or flows on command",
  },
};

const ATOM_POSITIONS = [
  { x: 70, y: 55 },
  { x: 170, y: 55 },
  { x: 270, y: 55 },
  { x: 370, y: 55 },
  { x: 120, y: 125 },
  { x: 220, y: 125 },
  { x: 320, y: 125 },
  { x: 420, y: 125 },
];

export function AtomConductorVisualizer() {
  const [material, setMaterial] = useState<MaterialKind>("copper");
  const [pushOn, setPushOn] = useState(true);
  const [gateOn, setGateOn] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 360), 40);
    return () => window.clearInterval(id);
  }, []);

  const canFlow = material === "copper" || (material === "silicon" && gateOn);
  const flowing = pushOn && canFlow;
  const info = MATERIAL_INFO[material];

  return (
    <Panel
      title="Inside a material: why copper carries electricity and rubber stops it"
      legend={[
        ["bg-orange", "Atomic core (+)"],
        ["bg-sky", "Electron (-)"],
        ["bg-mint", "Active electron flow"],
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Toggle
          value={material}
          onChange={(v) => setMaterial(v as MaterialKind)}
          options={[
            ["copper", "Copper (Conductor)"],
            ["rubber", "Rubber (Insulator)"],
            ["silicon", "Silicon (Semiconductor)"],
          ]}
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPushOn((p) => !p)}
            className={`${btn} ${pushOn ? "border-mint bg-mint/15 text-foreground font-semibold" : ""}`}
          >
            Battery push: {pushOn ? "ON" : "OFF"}
          </button>
          {material === "silicon" && (
            <button
              type="button"
              onClick={() => setGateOn((g) => !g)}
              className={`${btn} ${gateOn ? "border-violet bg-violet/15 text-foreground font-semibold" : ""}`}
            >
              Control signal: {gateOn ? "ON (Conduct)" : "OFF (Block)"}
            </button>
          )}
        </div>
      </div>

      <svg
        viewBox="0 0 490 180"
        className="w-full h-auto rounded-lg border border-border bg-background/60"
        role="img"
        aria-label={`Electron behavior in ${info.name}`}
      >
        {/* Battery push arrows on edges */}
        {pushOn && (
          <g className="fill-muted-foreground font-mono text-[11px]">
            <text x="12" y="95" className="fill-sky font-bold">(-) Push &rarr;</text>
            <text x="435" y="95" className="fill-orange font-bold">&rarr; (+)</text>
          </g>
        )}

        {/* Fixed atomic nuclei */}
        {ATOM_POSITIONS.map((a, idx) => (
          <g key={idx}>
            <circle
              cx={a.x}
              cy={a.y}
              r={material === "rubber" ? 20 : 14}
              className={
                material === "rubber"
                  ? "fill-orange/10 stroke-orange/50"
                  : "fill-orange/15 stroke-orange"
              }
              strokeWidth={1.5}
              strokeDasharray={material === "rubber" ? "3 3" : undefined}
            />
            <text
              x={a.x}
              y={a.y + 4}
              textAnchor="middle"
              className="fill-orange font-mono text-[12px] font-bold"
            >
              +
            </text>
          </g>
        ))}

        {/* Electrons */}
        {ATOM_POSITIONS.map((a, idx) => {
          const angle = ((tick * 4 + idx * 45) * Math.PI) / 180;
          let ex = a.x + Math.cos(angle) * 20;
          let ey = a.y + Math.sin(angle) * 20;

          if (flowing) {
            const laneY = idx < 4 ? 55 : 125;
            const driftX = ((a.x + tick * 2.4) % 410) + 40;
            ex = driftX;
            ey = laneY + Math.sin(angle) * 8;
          } else if (pushOn && !canFlow) {
            // Strained slightly toward right, still bound to its atom
            ex = a.x + Math.cos(angle) * 14 + 5;
            ey = a.y + Math.sin(angle) * 14;
          }

          return (
            <g key={`e-${idx}`}>
              <circle
                cx={ex}
                cy={ey}
                r={6}
                className={flowing ? "fill-mint" : "fill-sky"}
              />
              <text
                x={ex}
                y={ey + 3}
                textAnchor="middle"
                className="fill-background font-mono text-[10px] font-bold"
              >
                -
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p className="m-0 leading-relaxed text-foreground">{info.summary}</p>
        <span className="font-mono text-xs px-2.5 py-1 rounded border border-border bg-background">
          {flowing ? "Current flowing" : info.freeLabel}
        </span>
      </div>
    </Panel>
  );
}

/* ============================================================
   2. MarbleTubeVisualizer
      Shows why electrons drift slowly while the push reaches
      the lamp almost instantly, and why a broken loop stops
      every electron at once.
   ============================================================ */

export function MarbleTubeVisualizer() {
  const [loopClosed, setLoopClosed] = useState(true);
  const [pushing, setPushing] = useState(true);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!loopClosed || !pushing) return;
    const id = window.setInterval(() => setOffset((o) => (o + 1) % 36), 55);
    return () => window.clearInterval(id);
  }, [loopClosed, pushing]);

  const active = loopClosed && pushing;
  const marbles = Array.from({ length: 10 }, (_, i) => 65 + i * 36 + (active ? offset : 0));

  return (
    <Panel title="The marble-tube model of electric current">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPushing((p) => !p)}
          className={`${btn} ${pushing ? "border-mint bg-mint/15 text-foreground font-semibold" : ""}`}
        >
          Battery: {pushing ? "Connected" : "Off"}
        </button>
        <button
          type="button"
          onClick={() => setLoopClosed((c) => !c)}
          className={`${btn} ${!loopClosed ? "border-orange bg-orange/15 text-foreground font-semibold" : ""}`}
        >
          Wire loop: {loopClosed ? "Closed (complete)" : "Broken (open gap)"}
        </button>
      </div>

      <svg
        viewBox="0 0 500 155"
        className="w-full h-auto rounded-lg border border-border bg-background/60"
        role="img"
        aria-label="Packed electrons moving together in a wire tube"
      >
        {/* Top wire tube */}
        <rect x="48" y="34" width="404" height="32" rx="16" className="fill-secondary/60 stroke-border" strokeWidth={2} />

        {/* Return wire loop */}
        <path
          d={loopClosed ? "M452 50 H474 V126 H26 V50 H48" : "M452 50 H474 V126 H275 M215 126 H26 V50 H48"}
          fill="none"
          className={active ? "stroke-mint" : "stroke-muted-foreground/50"}
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Open gap indicator */}
        {!loopClosed && (
          <text x="245" y="130" textAnchor="middle" className="fill-orange font-mono text-[11px] font-bold">
            AIR GAP
          </text>
        )}

        {/* Battery box on left */}
        <rect x="10" y="76" width="32" height="34" rx="4" className="fill-card stroke-orange" strokeWidth={2} />
        <text x="26" y="97" textAnchor="middle" className="fill-orange font-mono text-[11px] font-bold">
          BAT
        </text>

        {/* Lamp on right */}
        <circle
          cx="474"
          cy="90"
          r="16"
          className={active ? "fill-neon/35 stroke-neon" : "fill-card stroke-muted-foreground/50"}
          strokeWidth={2}
        />
        <text
          x="474"
          y="94"
          textAnchor="middle"
          className={`font-mono text-[10px] font-bold ${active ? "fill-foreground" : "fill-muted-foreground"}`}
        >
          {active ? "LIT" : "OFF"}
        </text>

        {/* Packed electrons inside the tube */}
        {marbles.map((mx, i) => {
          const wrappedX = ((mx - 65) % 360) + 65;
          return (
            <g key={i}>
              <circle
                cx={wrappedX}
                cy="50"
                r="10"
                className={active ? "fill-mint/85 stroke-background" : "fill-sky/70 stroke-background"}
                strokeWidth={1.5}
              />
              <text x={wrappedX} y="54" textAnchor="middle" className="fill-background font-mono text-[10px] font-bold">
                e-
              </text>
            </g>
          );
        })}
      </svg>

      <p className="m-0 text-sm text-foreground leading-relaxed">
        {active
          ? "Every electron nudges its neighbor. Each individual electron drifts slowly, yet the push reaches the lamp across the whole wire almost instantly."
          : !loopClosed
            ? "Break the loop anywhere and there is nowhere for the last electron to go. Every electron in the wire stops immediately, so the lamp goes dark."
            : "With the battery off, the wire is still full of electrons, but nothing pushes them in one direction."}
      </p>
    </Panel>
  );
}

/* ============================================================
   2b. VoltageComparisonCircuit
       Side-by-side 1.5V vs adjustable (3V / 6V / 9V) battery
       circuits with glowing bulbs and animated electron loops.
   ============================================================ */

function loopPoint(t: number, x0: number, y0: number, w: number, h: number): { x: number; y: number } {
  const perim = 2 * (w + h);
  const d = (((t % 1) + 1) % 1) * perim;
  if (d < w) return { x: x0 + d, y: y0 };
  if (d < w + h) return { x: x0 + w, y: y0 + (d - w) };
  if (d < 2 * w + h) return { x: x0 + w - (d - w - h), y: y0 + h };
  return { x: x0, y: y0 + h - (d - 2 * w - h) };
}

function MiniBatteryCircuit({
  xOffset,
  voltage,
  phase,
  closed,
  label,
}: {
  xOffset: number;
  voltage: number;
  phase: number;
  closed: boolean;
  label: string;
}) {
  const loopX = xOffset + 32;
  const loopY = 34;
  const loopW = 156;
  const loopH = 92;
  const brightness = closed ? Math.min(1, voltage / 9) : 0;
  const electronCount = 12;

  return (
    <g>
      {/* Closed or open wire loop */}
      <rect
        x={loopX}
        y={loopY}
        width={loopW}
        height={loopH}
        rx={10}
        fill="none"
        className={closed ? "stroke-mint/80" : "stroke-muted-foreground/40"}
        strokeWidth={4}
      />

      {/* Open switch gap on bottom wire */}
      {!closed && (
        <g>
          <rect x={loopX + 58} y={loopY + loopH - 5} width={40} height={10} className="fill-background" />
          <line
            x1={loopX + 58}
            y1={loopY + loopH}
            x2={loopX + 90}
            y2={loopY + loopH - 16}
            className="stroke-orange"
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Animated electrons marching all around the loop */}
      {Array.from({ length: electronCount }, (_, i) => {
        const pt = loopPoint(i / electronCount + phase, loopX, loopY, loopW, loopH);
        // Hide electrons sitting directly over battery or bulb center
        if (Math.abs(pt.x - loopX) < 6 && pt.y > loopY + 18 && pt.y < loopY + loopH - 18) return null;
        if (Math.abs(pt.x - (loopX + loopW)) < 6 && pt.y > loopY + 20 && pt.y < loopY + loopH - 20) return null;
        if (!closed && pt.y > loopY + loopH - 6 && pt.x > loopX + 56 && pt.x < loopX + 100) return null;
        return (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={3.5}
            className={closed ? "fill-neon" : "fill-sky/60"}
          />
        );
      })}

      {/* Recognizable Battery on left side */}
      <rect x={loopX - 16} y={loopY + 16} width={32} height={60} rx={5} className="fill-card stroke-border" strokeWidth={2} />
      <rect x={loopX - 16} y={loopY + 16} width={32} height={14} rx={3} className="fill-orange/85" />
      <rect x={loopX - 7} y={loopY + 11} width={14} height={6} rx={2} className="fill-orange" />
      <text x={loopX} y={loopY + 26} textAnchor="middle" className="fill-background font-mono text-[9px] font-bold">
        +
      </text>
      <text x={loopX} y={loopY + 53} textAnchor="middle" className="fill-foreground font-mono text-[11px] font-bold">
        {voltage}V
      </text>
      <text x={loopX} y={loopY + 70} textAnchor="middle" className="fill-muted-foreground font-mono text-[10px] font-bold">
        -
      </text>

      {/* Glowing Light Bulb on right side */}
      {brightness > 0 && (
        <circle
          cx={loopX + loopW}
          cy={loopY + 46}
          r={20 + brightness * 16}
          fill="rgba(250, 204, 21, 0.25)"
          opacity={0.35 + brightness * 0.65}
        />
      )}
      <circle
        cx={loopX + loopW}
        cy={loopY + 46}
        r={18}
        fill={brightness > 0 ? `rgba(254, 240, 138, ${0.25 + brightness * 0.75})` : "transparent"}
        className={brightness > 0 ? "stroke-orange" : "stroke-muted-foreground/60"}
        strokeWidth={2}
      />
      {/* Filament zig-zag */}
      <path
        d={`M${loopX + loopW - 7} ${loopY + 52} L${loopX + loopW - 4} ${loopY + 42} L${loopX + loopW} ${loopY + 49} L${loopX + loopW + 4} ${loopY + 42} L${loopX + loopW + 7} ${loopY + 52}`}
        fill="none"
        className={brightness > 0 ? "stroke-orange" : "stroke-muted-foreground/50"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Caption under each circuit */}
      <text x={loopX + loopW / 2} y={loopY + loopH + 26} textAnchor="middle" className="fill-foreground font-mono text-[11px] font-semibold">
        {label}
      </text>
    </g>
  );
}

export function VoltageComparisonCircuit() {
  const [rightVoltage, setRightVoltage] = useState(9);
  const [closed, setClosed] = useState(true);
  const [leftPhase, setLeftPhase] = useState(0);
  const [rightPhase, setRightPhase] = useState(0);

  useEffect(() => {
    if (!closed) return;
    const id = window.setInterval(() => {
      setLeftPhase((p) => (p + 0.004) % 1);
      setRightPhase((p) => (p + 0.004 * (rightVoltage / 1.5)) % 1);
    }, 35);
    return () => window.clearInterval(id);
  }, [closed, rightVoltage]);

  return (
    <Panel title="Side-by-side: stronger voltage pushes faster current and a brighter bulb">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Toggle
          value={String(rightVoltage)}
          onChange={(v) => setRightVoltage(Number(v))}
          options={[
            ["3", "Compare: 3V"],
            ["6", "Compare: 6V"],
            ["9", "Compare: 9V"],
          ]}
        />
        <button
          type="button"
          onClick={() => setClosed((c) => !c)}
          className={`${btn} ${closed ? "border-mint bg-mint/15 text-foreground font-semibold" : "border-orange bg-orange/15 text-foreground font-semibold"}`}
        >
          Switches: {closed ? "CLOSED (Flowing)" : "OPEN (Stopped)"}
        </button>
      </div>

      <svg
        viewBox="0 0 500 172"
        className="w-full h-auto rounded-lg border border-border bg-background/70"
        role="img"
        aria-label="Side by side comparison of 1.5V and higher voltage circuits lighting bulbs"
      >
        {/* Subtle blueprint grid */}
        <defs>
          <pattern id="elec-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="500" height="172" fill="url(#elec-grid)" />

        <MiniBatteryCircuit
          xOffset={16}
          voltage={1.5}
          phase={leftPhase}
          closed={closed}
          label={closed ? "1.5V: gentle push, dim bulb" : "1.5V waiting, 0 flow"}
        />
        <MiniBatteryCircuit
          xOffset={264}
          voltage={rightVoltage}
          phase={rightPhase}
          closed={closed}
          label={closed ? `${rightVoltage}V: ${Math.round(rightVoltage / 1.5)}x push, bright bulb` : `${rightVoltage}V waiting, 0 flow`}
        />
      </svg>

      <p className="m-0 text-sm text-foreground leading-relaxed">
        {closed
          ? `Both loops use the exact same wire and bulb. Raising the battery from 1.5V to ${rightVoltage}V pushes electrons ${Math.round(rightVoltage / 1.5)} times harder, so more current flows through the filament and the bulb glows brighter.`
          : "Both switches are open: notice that the 1.5V and 9V batteries still hold their voltage, yet zero electrons move and both bulbs stay completely dark."}
      </p>
    </Panel>
  );
}

/* ============================================================
   3. WaterCircuitAnalogy
      Interactive Voltage (Push), Resistance (Pinch), and
      Switch (Open/Closed) showing Pressure vs Flow.
   ============================================================ */

export function WaterCircuitAnalogy() {
  const [push, setPush] = useState(3); // 1 to 5
  const [pinch, setPinch] = useState(2); // 1 to 5
  const [switchClosed, setSwitchClosed] = useState(true);
  const [phase, setPhase] = useState(0);

  const flowRate = switchClosed ? Math.max(0.25, push / pinch) : 0;

  useEffect(() => {
    if (!switchClosed) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + flowRate * 3.5) % 100);
    }, 45);
    return () => window.clearInterval(id);
  }, [switchClosed, flowRate]);

  const pipeGap = Math.max(8, 34 - pinch * 5);

  return (
    <Panel title="Voltage (push), Resistance (squeeze), and Current (flow)">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <label className="flex flex-col gap-1.5 rounded border border-border bg-background p-3">
          <span className="text-foreground">
            Voltage (push): <strong className="text-orange">{push} / 5</strong>
          </span>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={push}
            onChange={(e) => setPush(Number(e.target.value))}
            className="accent-orange"
          />
        </label>

        <label className="flex flex-col gap-1.5 rounded border border-border bg-background p-3">
          <span className="text-foreground">
            Resistance (pinch): <strong className="text-violet">{pinch} / 5</strong>
          </span>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={pinch}
            onChange={(e) => setPinch(Number(e.target.value))}
            className="accent-violet"
          />
        </label>

        <div className="flex flex-col justify-between gap-1.5 rounded border border-border bg-background p-3">
          <span className="text-foreground">
            Valve / Switch: <strong className={switchClosed ? "text-mint" : "text-orange"}>{switchClosed ? "CLOSED" : "OPEN"}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSwitchClosed((s) => !s)}
            className={`${btn} w-full ${switchClosed ? "border-mint bg-mint/15 text-foreground" : "border-orange bg-orange/15 text-foreground"}`}
          >
            {switchClosed ? "Open switch (stop flow)" : "Close switch (let flow)"}
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 500 165"
        className="w-full h-auto rounded-lg border border-border bg-background/60"
        role="img"
        aria-label="Water pressure analogy for voltage, resistance, and current"
      >
        {/* Left pressure tank (Voltage height) */}
        <rect x="20" y="24" width="66" height="116" rx="6" className="fill-secondary/40 stroke-border" strokeWidth={2} />
        <rect
          x="22"
          y={138 - push * 20}
          width="62"
          height={push * 20}
          rx="4"
          className="fill-orange/35 stroke-orange"
          strokeWidth={1.5}
        />
        <text x="53" y="16" textAnchor="middle" className="fill-orange font-mono text-[10px] font-bold">
          HIGH PUSH
        </text>

        {/* Main pipe with pinched middle (Resistance) */}
        <path
          d={`M86 70 H190 L215 ${88 - pipeGap / 2} H285 L310 70 H414 V106 H310 L285 ${88 + pipeGap / 2} H215 L190 106 H86 Z`}
          className="fill-secondary/60 stroke-border"
          strokeWidth={2}
        />

        {/* Pinch label */}
        <text x="250" y="45" textAnchor="middle" className="fill-violet font-mono text-[10px] font-bold">
          RESISTANCE (NARROW)
        </text>

        {/* Gate/Switch bar */}
        {!switchClosed && (
          <g>
            <rect x="355" y="68" width="12" height="40" className="fill-orange" />
            <text x="361" y="58" textAnchor="middle" className="fill-orange font-mono text-[10px] font-bold">
              BLOCKED
            </text>
          </g>
        )}

        {/* Flowing droplets/charges */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 100 + ((i * 52 + phase * 3.1) % 300);
          if (!switchClosed && x > 348) return null;
          return (
            <circle
              key={i}
              cx={x}
              cy="88"
              r={switchClosed ? 5.5 : 4.5}
              className={switchClosed ? "fill-sky" : "fill-orange/70"}
            />
          );
        })}

        {/* Right ground reservoir (0 pressure) */}
        <rect x="414" y="24" width="66" height="116" rx="6" className="fill-secondary/40 stroke-border" strokeWidth={2} />
        <rect x="416" y="122" width="62" height="16" rx="4" className="fill-muted-foreground/30" />
        <text x="447" y="16" textAnchor="middle" className="fill-muted-foreground font-mono text-[10px] font-bold">
          GROUND (0)
        </text>
      </svg>

      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="rounded border border-border bg-background p-2">
          <div className="text-muted-foreground">Voltage (Push)</div>
          <div className="text-orange font-bold text-sm">Level {push}</div>
        </div>
        <div className="rounded border border-border bg-background p-2">
          <div className="text-muted-foreground">Current (Flow)</div>
          <div className={`font-bold text-sm ${switchClosed ? "text-sky" : "text-muted-foreground"}`}>
            {switchClosed ? `${flowRate.toFixed(1)}x speed` : "0 (stopped)"}
          </div>
        </div>
        <div className="rounded border border-border bg-background p-2">
          <div className="text-muted-foreground">Key takeaway</div>
          <div className="text-foreground font-semibold text-[11px]">
            {switchClosed ? "More push = faster flow" : "Push exists with 0 flow!"}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ============================================================
   4. SwitchToTransistorVisualizer
      Compares a finger-operated switch to a voltage-controlled
      silicon transistor, and demonstrates how a wire holds a
      Logic 1 (high voltage) without continuous current flow.
   ============================================================ */

export function SwitchToTransistorVisualizer() {
  const [gateHigh, setGateHigh] = useState(false);

  return (
    <Panel title="From a wall switch to a silicon transistor (electricity controlling electricity)">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setGateHigh((g) => !g)}
          className={`${btn} ${gateHigh ? "border-mint bg-mint/15 text-foreground font-semibold" : ""}`}
        >
          Control wire (Gate): {gateHigh ? "HIGH voltage (1)" : "LOW voltage (0)"}
        </button>
        <Legend
          items={[
            ["bg-mint", "Conducting channel"],
            ["bg-orange", "High voltage (Logic 1)"],
            ["bg-muted-foreground/40", "Zero voltage (Ground / 0)"],
          ]}
        />
      </div>

      <svg
        viewBox="0 0 500 175"
        className="w-full h-auto rounded-lg border border-border bg-background/60"
        role="img"
        aria-label="Transistor acting as an electrically controlled switch"
      >
        {/* Silicon body */}
        <rect x="145" y="65" width="210" height="72" rx="10" className="fill-secondary/60 stroke-border" strokeWidth={2} />
        <text x="250" y="154" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
          SILICON CHIP BODY (NO MOVING PARTS)
        </text>

        {/* Left & Right main wires */}
        <line x1="25" y1="101" x2="145" y2="101" className="stroke-orange" strokeWidth={6} strokeLinecap="round" />
        <text x="80" y="88" textAnchor="middle" className="fill-orange font-mono text-[11px] font-bold">
          POWER IN
        </text>

        <line
          x1="355"
          y1="101"
          x2="475"
          y2="101"
          className={gateHigh ? "stroke-orange" : "stroke-muted-foreground/40"}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <text
          x="418"
          y="88"
          textAnchor="middle"
          className={`font-mono text-[11px] font-bold ${gateHigh ? "fill-orange" : "fill-muted-foreground"}`}
        >
          OUTPUT: {gateHigh ? "1 (HIGH)" : "0 (LOW)"}
        </text>

        {/* Conducting bridge inside silicon */}
        {gateHigh ? (
          <rect x="147" y="92" width="206" height="18" rx="4" className="fill-mint/45 stroke-mint" strokeWidth={2} />
        ) : (
          <text x="250" y="105" textAnchor="middle" className="fill-muted-foreground font-mono text-[11px] font-bold">
            INSULATING GAP (BLOCKED)
          </text>
        )}

        {/* Gate control plate on top */}
        <line
          x1="250"
          y1="14"
          x2="250"
          y2="54"
          className={gateHigh ? "stroke-mint" : "stroke-muted-foreground/50"}
          strokeWidth={4}
        />
        <rect
          x="195"
          y="54"
          width="110"
          height="10"
          rx="3"
          className={gateHigh ? "fill-mint" : "fill-muted-foreground/40"}
        />
        <text
          x="250"
          y="36"
          dx="62"
          className={`font-mono text-[11px] font-bold ${gateHigh ? "fill-mint" : "fill-muted-foreground"}`}
        >
          GATE ({gateHigh ? "1" : "0"})
        </text>
      </svg>

      <p className="m-0 text-sm text-foreground leading-relaxed">
        {gateHigh
          ? "High voltage on the Gate pulls electrons into the silicon, creating a bridge. The output wire charges up to HIGH voltage (Logic 1), and once charged, it holds that 1 with almost zero current flowing."
          : "With zero voltage on the Gate, the silicon bridge disappears. Power cannot cross, so the output sits at LOW voltage (Logic 0). One electrical signal just switched another without a single moving part."}
      </p>
    </Panel>
  );
}
