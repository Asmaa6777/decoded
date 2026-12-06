import { useEffect, useRef, useState } from "react";

/* ============================================================
   1. GameLoopStepper — Interactive 4-stage frame cycle
   ============================================================ */

const LOOP_STAGES = [
  {
    id: "input",
    label: "1. Read Input",
    code: 'Input.GetKeyDown(KeyCode.Space)',
    detail: "Unity polls the keyboard, mouse, controller or touch screen to capture what the player pressed during this frame.",
    rabbit: "You tap Space while holding the Right arrow key.",
  },
  {
    id: "update",
    label: "2. Update Logic & State",
    code: 'animator.SetBool("IsRunning", move != 0);',
    detail: "Your C# Update() scripts run game rules, update scores, flip facing direction, and send parameters to the Animator.",
    rabbit: "RabbitMovement checks isGrounded, queues the jump velocity, and sets IsRunning = true.",
  },
  {
    id: "physics",
    label: "3. Physics Step",
    code: "rb.linearVelocity = new Vector2(move * speed, jumpForce);",
    detail: "FixedUpdate() and the physics engine apply gravity, integrate velocities, resolve solid collisions, and fire triggers.",
    rabbit: "Rigidbody2D lifts the rabbit upward, gravity pulls back down, and CircleCollider2D checks coin overlap.",
  },
  {
    id: "render",
    label: "4. Render & Audio",
    code: "LateUpdate() -> CameraFollow -> Draw Frame",
    detail: "LateUpdate() moves the camera smoothly, then Unity draws every visible sprite, updates UI text, and mixes audio.",
    rabbit: "Main Camera interpolates behind the rabbit, the jump clip plays, and the frame appears on screen.",
  },
];

export function GameLoopStepper() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStage((s) => (s + 1) % LOOP_STAGES.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = LOOP_STAGES[stage];

  return (
    <div className="my-6 rounded-md border border-border bg-card p-4 sm:p-5 not-prose">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="font-mono text-xs uppercase tracking-wider text-mint">
          Interactive Frame Cycle (~60 FPS)
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-1 rounded border border-border bg-background text-xs font-mono hover:border-mint transition"
          >
            {playing ? "Pause" : "Auto-step"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage((s) => (s + 1) % LOOP_STAGES.length);
            }}
            className="px-3 py-1 rounded bg-mint text-background text-xs font-mono font-semibold hover:opacity-90 transition"
          >
            Next step
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {LOOP_STAGES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage(idx);
            }}
            className={`text-left p-2.5 rounded border text-xs font-mono transition ${
              idx === stage
                ? "border-mint bg-mint/15 text-foreground font-semibold"
                : "border-border bg-background/60 text-muted-foreground hover:border-mint/50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded border border-border bg-background p-4 space-y-2">
        <div className="font-mono text-xs text-mint break-all">{current.code}</div>
        <p className="text-sm text-foreground leading-relaxed">{current.detail}</p>
        <p className="text-xs text-muted-foreground border-t border-border pt-2">
          <strong className="text-foreground">In the Rabbit game:</strong> {current.rabbit}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   2. AnimatorControllerLab — Interactive State Machine + Params
   ============================================================ */

export function AnimatorControllerLab() {
  const [isRunning, setIsRunning] = useState(false);
  const [isGrounded, setIsGrounded] = useState(true);
  const [speed, setSpeed] = useState(0);
  const [lives, setLives] = useState(3);
  const [jumpPulse, setJumpPulse] = useState(false);
  const [lastCall, setLastCall] = useState('animator.SetBool("IsRunning", false);');

  const activeState = !isGrounded ? "Jump" : isRunning ? "Run" : "Idle";

  const toggleRun = () => {
    const next = !isRunning;
    setIsRunning(next);
    setSpeed(next ? 3.0 : 0.0);
    setLastCall(`animator.SetBool("IsRunning", ${next});`);
  };

  const triggerJump = () => {
    if (!isGrounded) return;
    setIsGrounded(false);
    setJumpPulse(true);
    setLastCall('animator.SetTrigger("Jump"); // IsGrounded becomes false');
    window.setTimeout(() => setJumpPulse(false), 500);
  };

  const landOnGround = () => {
    setIsGrounded(true);
    setLastCall('animator.SetBool("IsGrounded", true);');
  };

  return (
    <div className="my-6 rounded-md border border-border bg-card p-4 sm:p-5 not-prose">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="font-mono text-xs uppercase tracking-wider text-mint">
          Animator Controller State Machine
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleRun}
            className="px-3 py-1.5 rounded border border-border bg-background text-xs font-mono hover:border-mint transition"
          >
            {isRunning ? "Stop Running" : "Start Running"}
          </button>
          <button
            type="button"
            onClick={triggerJump}
            disabled={!isGrounded}
            className="px-3 py-1.5 rounded bg-mint text-background text-xs font-mono font-semibold disabled:opacity-40 transition"
          >
            Fire Jump Trigger
          </button>
          <button
            type="button"
            onClick={landOnGround}
            disabled={isGrounded}
            className="px-3 py-1.5 rounded border border-border bg-background text-xs font-mono disabled:opacity-40 hover:border-mint transition"
          >
            Land (IsGrounded = true)
          </button>
        </div>
      </div>

      {/* State Machine Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center mb-4">
        <div
          className={`rounded border-2 p-3 text-center transition ${
            activeState === "Idle"
              ? "border-mint bg-mint/15"
              : "border-border bg-background/60 opacity-70"
          }`}
        >
          <div className="font-display font-bold text-sm text-foreground">Idle</div>
          <div className="font-mono text-[11px] text-muted-foreground">Clip: RabbitIdle</div>
        </div>

        <div className="text-center font-mono text-[11px] space-y-1 text-muted-foreground">
          <div className={isRunning && isGrounded ? "text-mint font-semibold" : ""}>
            IsRunning == true &rarr;
          </div>
          <div className={!isRunning && isGrounded ? "text-mint font-semibold" : ""}>
            &larr; IsRunning == false
          </div>
          <div className="pt-2 border-t border-border/60">
            <span className={jumpPulse ? "text-orange font-semibold" : ""}>Trigger: Jump &darr;</span>
            {" | "}
            <span className={isGrounded && activeState !== "Jump" ? "text-mint" : ""}>Land: IsGrounded = true</span>
          </div>
        </div>

        <div
          className={`rounded border-2 p-3 text-center transition ${
            activeState === "Run"
              ? "border-mint bg-mint/15"
              : "border-border bg-background/60 opacity-70"
          }`}
        >
          <div className="font-display font-bold text-sm text-foreground">Run</div>
          <div className="font-mono text-[11px] text-muted-foreground">Clip: RabbitRun</div>
        </div>
      </div>

      <div className="flex justify-center mb-4">
        <div
          className={`w-full sm:w-56 rounded border-2 p-3 text-center transition ${
            activeState === "Jump"
              ? "border-orange bg-orange/15"
              : "border-border bg-background/60 opacity-70"
          }`}
        >
          <div className="font-display font-bold text-sm text-foreground">Jump</div>
          <div className="font-mono text-[11px] text-muted-foreground">Clip: RabbitJump</div>
        </div>
      </div>

      {/* 4 Parameter Types Inspector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 font-mono text-xs">
        <div className="rounded border border-border bg-background p-2">
          <span className="text-[10px] uppercase text-sky block">Bool</span>
          <span className="text-foreground">IsRunning: </span>
          <strong className={isRunning ? "text-mint" : "text-muted-foreground"}>{String(isRunning)}</strong>
        </div>
        <div className="rounded border border-border bg-background p-2">
          <span className="text-[10px] uppercase text-sky block">Bool</span>
          <span className="text-foreground">IsGrounded: </span>
          <strong className={isGrounded ? "text-mint" : "text-orange"}>{String(isGrounded)}</strong>
        </div>
        <div className="rounded border border-border bg-background p-2">
          <span className="text-[10px] uppercase text-orange block">Trigger</span>
          <span className="text-foreground">Jump: </span>
          <strong className={jumpPulse ? "text-orange" : "text-muted-foreground"}>
            {jumpPulse ? "FIRED" : "idle"}
          </strong>
        </div>
        <div className="rounded border border-border bg-background p-2">
          <span className="text-[10px] uppercase text-violet block">Float / Int</span>
          <span className="text-foreground">
            Speed {speed.toFixed(1)} | Lives{" "}
            <button
              type="button"
              onClick={() => setLives((l) => (l <= 1 ? 3 : l - 1))}
              className="underline text-mint"
              title="Click to cycle Lives (Int parameter)"
            >
              {lives}
            </button>
          </span>
        </div>
      </div>

      <div className="rounded bg-background border border-border px-3 py-2 font-mono text-xs text-mint overflow-x-auto">
        {lastCall}
      </div>
    </div>
  );
}

/* ============================================================
   3. RabbitPlayground — Interactive 2D Physics / Trigger / Layer Lab
   ============================================================ */

type PlaygroundPreset = "all" | "physics" | "layers" | "camera";

export function RabbitPlayground({ preset = "all" }: { preset?: PlaygroundPreset }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef({ left: false, right: false, jumpQueued: false });
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stateRef = useRef({
    x: 90,
    y: 190,
    w: 32,
    h: 40,
    vx: 0,
    vy: 0,
    facing: 1,
    isGrounded: false,
    cameraX: 0,
    runCycle: 0,
    time: 0,
    coins: [
      { id: 1, x: 240, y: 214, r: 14, collected: false },
      { id: 2, x: 380, y: 145, r: 14, collected: false },
      { id: 3, x: 560, y: 214, r: 14, collected: false },
    ],
  });

  const [score, setScore] = useState(0);
  const [gravityScale, setGravityScale] = useState(2.5);
  const [coinsAreTriggers, setCoinsAreTriggers] = useState(true);
  const [cameraLerp, setCameraLerp] = useState(true);
  const [showColliders, setShowColliders] = useState(preset === "all" || preset === "physics");
  const [showLayers, setShowLayers] = useState(preset === "all" || preset === "layers");
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [kbdActive, setKbdActive] = useState(false);
  const [consoleLog, setConsoleLog] = useState<string[]>([
    'Start() -> rb = GetComponent<Rigidbody2D>(); // Click canvas to control with A/D or Arrows + Space',
  ]);

  const settingsRef = useRef({ gravityScale, coinsAreTriggers, cameraLerp, showColliders, showLayers, muted });
  settingsRef.current = { gravityScale, coinsAreTriggers, cameraLerp, showColliders, showLayers, muted };

  const playBeep = (freq: number, dur: number, type: OscillatorType = "sine") => {
    if (settingsRef.current.muted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.07, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      /* ignore audio context errors in restricted environments */
    }
  };

  const pushLog = (msg: string) => {
    setConsoleLog((prev) => [...prev.slice(-3), msg]);
  };

  const toggleFullscreen = async () => {
    const el = wrapRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        el.focus();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      /* fullscreen not supported */
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "TEXTAREA" || (target.tagName === "INPUT" && (target as HTMLInputElement).type === "text"))) {
        return;
      }
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView && document.fullscreenElement !== wrap) return;

      if (e.code === "ArrowLeft" || e.code === "KeyA") {
        keysRef.current.left = true;
        setKbdActive(true);
        e.preventDefault();
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        keysRef.current.right = true;
        setKbdActive(true);
        e.preventDefault();
      } else if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        if (document.activeElement === wrap || document.fullscreenElement === wrap || kbdActive) {
          keysRef.current.jumpQueued = true;
          e.preventDefault();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") keysRef.current.left = false;
      if (e.code === "ArrowRight" || e.code === "KeyD") keysRef.current.right = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [kbdActive]);

  const resetScene = () => {
    stateRef.current.x = 90;
    stateRef.current.y = 190;
    stateRef.current.vx = 0;
    stateRef.current.vy = 0;
    stateRef.current.coins.forEach((c) => {
      c.collected = false;
    });
    setScore(0);
    pushLog("Scene reset: 3 coins restored, Score = 0.");
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const worldWidth = 760;
    const platforms = [
      { x: 0, y: 248, w: worldWidth, h: 52, layer: "Ground" },
      { x: 310, y: 180, w: 140, h: 20, layer: "Ground" },
    ];
    const wall = { x: 640, y: 186, w: 30, h: 62 };

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const s = stateRef.current;
      const cfg = settingsRef.current;
      const k = keysRef.current;
      s.time += dt;

      const move = (k.right ? 1 : 0) - (k.left ? 1 : 0);
      s.vx = move * 210;
      if (move < 0) s.facing = -1;
      else if (move > 0) s.facing = 1;

      // GroundCheck OverlapCircle on Ground layer
      const footX = s.x + s.w / 2;
      const footY = s.y + s.h + 2;
      s.isGrounded = false;
      for (const p of platforms) {
        if (footX + 8 >= p.x && footX - 8 <= p.x + p.w && footY >= p.y - 2 && footY <= p.y + 12 && s.vy >= 0) {
          s.isGrounded = true;
          break;
        }
      }

      if (k.jumpQueued) {
        k.jumpQueued = false;
        if (s.isGrounded) {
          s.vy = -440;
          s.isGrounded = false;
          playBeep(440, 0.13, "triangle");
          pushLog('Space && isGrounded -> rb.linearVelocity.y = jumpForce;');
        } else {
          pushLog("Jump ignored: GroundCheck (LayerMask: Ground) == false.");
        }
      }

      s.vy += 420 * cfg.gravityScale * dt;
      if (cfg.gravityScale === 0) s.vy *= 0.92;

      s.x = Math.max(8, Math.min(worldWidth - s.w - 8, s.x + s.vx * dt));

      // Solid wall collision
      if (s.x < wall.x + wall.w && s.x + s.w > wall.x && s.y < wall.y + wall.h && s.y + s.h > wall.y) {
        if (s.vx > 0) s.x = wall.x - s.w;
        else if (s.vx < 0) s.x = wall.x + wall.w;
      }

      const prevBottom = s.y + s.h;
      s.y = Math.max(12, s.y + s.vy * dt);
      for (const p of platforms) {
        if (s.x + s.w > p.x + 4 && s.x < p.x + p.w - 4 && s.vy >= 0 && prevBottom <= p.y + 8 && s.y + s.h >= p.y) {
          s.y = p.y - s.h;
          s.vy = 0;
          s.isGrounded = true;
        }
      }

      // Coins
      for (const c of s.coins) {
        if (c.collected) continue;
        const dist = Math.hypot(s.x + s.w / 2 - c.x, s.y + s.h / 2 - c.y);
        if (dist < c.r + 18) {
          if (cfg.coinsAreTriggers) {
            c.collected = true;
            setScore((sc) => sc + 1);
            playBeep(760, 0.15, "sine");
            pushLog(`OnTriggerEnter2D -> CompareTag("Player") -> AddPoints(1) -> Destroy(Coin_${c.id});`);
          } else {
            if (s.x + s.w / 2 < c.x) s.x = c.x - c.r - s.w;
            else s.x = c.x + c.r;
          }
        }
      }

      if (move !== 0 && s.isGrounded) s.runCycle += dt * 11;

      const desiredCam = Math.max(0, Math.min(worldWidth - canvas.width, s.x - canvas.width * 0.4));
      s.cameraX = cfg.cameraLerp ? s.cameraX + (desiredCam - s.cameraX) * Math.min(1, 5 * dt) : desiredCam;

      // Render
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.translate(-s.cameraX, 0);

      // Grid
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= worldWidth; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, canvas.height); ctx.stroke();
      }

      // Platforms
      for (const p of platforms) {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = "#10b981";
        ctx.fillRect(p.x, p.y, p.w, 4);
        if (cfg.showColliders) {
          ctx.strokeStyle = "#22c55e";
          ctx.lineWidth = 2;
          ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
        }
        if (cfg.showLayers) {
          ctx.fillStyle = "#6ee7b7";
          ctx.font = "600 10px monospace";
          ctx.fillText(`Layer: ${p.layer}`, p.x + 8, p.y + 18);
        }
      }

      // Wall
      ctx.fillStyle = "#334155";
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      if (cfg.showColliders) {
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
      }

      // Coins
      for (const c of s.coins) {
        if (c.collected) continue;
        const cy = c.y + Math.sin(s.time * 4 + c.id) * 3;
        ctx.beginPath();
        ctx.arc(c.x, cy, c.r, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
        ctx.fill();
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (cfg.showColliders) {
          ctx.save();
          ctx.setLineDash(cfg.coinsAreTriggers ? [4, 3] : []);
          ctx.strokeStyle = cfg.coinsAreTriggers ? "#34d399" : "#ef4444";
          ctx.beginPath();
          ctx.arc(c.x, cy, c.r + 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        if (cfg.showLayers) {
          ctx.fillStyle = cfg.coinsAreTriggers ? "#6ee7b7" : "#fca5a5";
          ctx.font = "600 10px monospace";
          ctx.fillText(cfg.coinsAreTriggers ? "IsTrigger=ON" : "Solid", c.x - 32, cy - 22);
        }
      }

      // Rabbit
      const cx = s.x + s.w / 2;
      const cy = s.y + s.h / 2;
      const bounce = move !== 0 && s.isGrounded ? Math.abs(Math.sin(s.runCycle)) * 3 : 0;
      ctx.save();
      ctx.translate(cx, cy - bounce);
      ctx.scale(s.facing, 1);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.ellipse(-5, -20, 4, 10, -0.15, 0, Math.PI * 2);
      ctx.ellipse(4, -21, 4, 10, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-12, -12, 24, 26, 9);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(5, -4, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (cfg.showColliders) {
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2;
        ctx.strokeRect(s.x, s.y, s.w, s.h);
      }

      if (cfg.showLayers) {
        ctx.fillStyle = "#93c5fd";
        ctx.font = "600 10px monospace";
        ctx.fillText(`Tag: Player | Scale.x: ${s.facing}`, Math.max(8, s.x - 18), s.y - 14);
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = s.isGrounded ? "#10b981" : "#f43f5e";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, s.y + s.h + 2, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const hold = (dir: "left" | "right", down: boolean) => {
    keysRef.current[dir] = down;
  };

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      onClick={() => {
        wrapRef.current?.focus();
        setKbdActive(true);
      }}
      className={`my-6 rounded-md border border-border bg-card overflow-hidden not-prose outline-none focus:ring-2 focus:ring-mint/60 ${
        isFullscreen ? "flex flex-col justify-between h-screen w-screen my-0 rounded-none bg-[#0b1120]" : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-border bg-background/80 text-xs font-mono">
        <span className="text-mint font-semibold">
          Rabbit &amp; Coin Live Lab &middot; Score: {score}
          <span className="ml-2 text-muted-foreground font-normal hidden sm:inline">
            ({kbdActive ? "Keyboard active: A/D or Arrows + Space" : "Click canvas for Keyboard: A/D + Space"})
          </span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); }}
            className="px-2.5 py-1 rounded border border-border hover:border-mint transition"
          >
            {muted ? "Sound: OFF" : "Sound: ON"}
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); resetScene(); }}
            className="px-2.5 py-1 rounded border border-border hover:border-mint transition"
          >
            Reset Coins
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
            className="px-2.5 py-1 rounded border border-border hover:border-mint transition"
          >
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={680}
        height={300}
        className={`w-full block bg-[#0f172a] cursor-pointer ${isFullscreen ? "flex-1 object-contain max-h-[76vh]" : "h-auto"}`}
      />

      <div className="p-3.5 border-t border-border bg-card flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onMouseDown={() => hold("left", true)}
            onMouseUp={() => hold("left", false)}
            onMouseLeave={() => hold("left", false)}
            onTouchStart={(e) => { e.preventDefault(); hold("left", true); }}
            onTouchEnd={() => hold("left", false)}
            className="px-3 py-1.5 rounded border border-border bg-background text-xs font-mono hover:border-mint"
          >
            &larr; A / Left
          </button>
          <button
            type="button"
            onMouseDown={() => hold("right", true)}
            onMouseUp={() => hold("right", false)}
            onMouseLeave={() => hold("right", false)}
            onTouchStart={(e) => { e.preventDefault(); hold("right", true); }}
            onTouchEnd={() => hold("right", false)}
            className="px-3 py-1.5 rounded border border-border bg-background text-xs font-mono hover:border-mint"
          >
            D / Right &rarr;
          </button>
          <button
            type="button"
            onClick={() => { keysRef.current.jumpQueued = true; }}
            className="px-3 py-1.5 rounded bg-mint text-background text-xs font-mono font-semibold"
          >
            Space (Jump)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
          <label className="flex items-center gap-1.5">
            <span>Gravity {gravityScale.toFixed(1)}</span>
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={gravityScale}
              onChange={(e) => setGravityScale(parseFloat(e.target.value))}
              className="w-20 accent-mint"
            />
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={coinsAreTriggers}
              onChange={(e) => setCoinsAreTriggers(e.target.checked)}
            />
            <span>Is Trigger</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showColliders}
              onChange={(e) => setShowColliders(e.target.checked)}
            />
            <span>Colliders</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showLayers}
              onChange={(e) => setShowLayers(e.target.checked)}
            />
            <span>Tags &amp; LayerMask</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={cameraLerp}
              onChange={(e) => setCameraLerp(e.target.checked)}
            />
            <span>Camera Lerp</span>
          </label>
        </div>
      </div>

      <div className="bg-[#020617] text-slate-300 px-3.5 py-2 font-mono text-[11px] space-y-0.5 border-t border-border">
        {consoleLog.map((line, i) => (
          <div key={i} className="truncate">{line}</div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   4. ScriptTraceExplorer — Line-by-line C# Exam Tracer
   ============================================================ */

const TRACE_SCRIPTS = [
  {
    id: "score",
    name: "ScoreManager.cs",
    host: "GameManager (Empty GameObject)",
    lines: [
      { code: "using UnityEngine;", note: "Imports core Unity classes such as MonoBehaviour and AudioSource." },
      { code: "using TMPro;", note: "Imports TextMeshPro so the script can update TMP_Text UI elements." },
      { code: "public class ScoreManager : MonoBehaviour {", note: "Inherits from MonoBehaviour so this class can attach as a Component." },
      { code: "    public TMP_Text scoreText;", note: "Public field linked to the on-screen score label in the Inspector." },
      { code: "    public AudioSource coinAudio;", note: "Reference to the AudioSource component that plays the pickup sound." },
      { code: "    public AudioClip coinSound;", note: "Reference to the imported sound file asset." },
      { code: "    private int score = 0;", note: "Encapsulation: private integer starts at 0 so outside scripts cannot corrupt it directly." },
      { code: "    void Start() { UpdateScoreText(); }", note: "Runs once before the first frame to display the initial score." },
      { code: "    public void AddPoints(int points) {", note: "Public method called by Coin.cs to safely add points." },
      { code: "        score += points;", note: "Shorthand for score = score + points." },
      { code: "        coinAudio.PlayOneShot(coinSound);", note: "Plays the coin sound once without replacing the AudioSource clip." },
      { code: "        UpdateScoreText();", note: "Refreshes the UI text right after the score changes." },
      { code: "    }", note: "End of AddPoints." },
      { code: '    void UpdateScoreText() { scoreText.text = "Score: " + score; }', note: "Helper method that writes the updated integer into the UI text." },
      { code: "}", note: "End of ScoreManager." },
    ],
  },
  {
    id: "coin",
    name: "Coin.cs",
    host: "Coin (CircleCollider2D, Is Trigger = ON)",
    lines: [
      { code: "public class Coin : MonoBehaviour {", note: "Attached to each Coin GameObject." },
      { code: "    public int points = 1;", note: "Editable in Inspector so special coins can award 5 points." },
      { code: "    private ScoreManager scoreManager;", note: "Stores a reference to the scene's ScoreManager." },
      { code: "    void Start() { scoreManager = FindObjectOfType<ScoreManager>(); }", note: "Locates the ScoreManager component once at startup." },
      { code: "    void OnTriggerEnter2D(Collider2D other) {", note: "Called by Unity when another 2D collider enters this trigger zone." },
      { code: '        if (other.CompareTag("Player")) {', note: "Checks the Tag so only the Player collects the coin." },
      { code: "            scoreManager.AddPoints(points);", note: "Object collaboration: asks ScoreManager to add points, update UI, and play sound." },
      { code: "            Destroy(gameObject);", note: "Removes this coin from the scene." },
      { code: "        }", note: "End of Tag check." },
      { code: "    }", note: "End of OnTriggerEnter2D." },
      { code: "}", note: "End of Coin." },
    ],
  },
  {
    id: "rabbit",
    name: "RabbitMovement.cs",
    host: "Rabbit (Tag: Player)",
    lines: [
      { code: "public float speed = 3f; public float jumpForce = 8f;", note: "Public fields tuned directly in the Inspector." },
      { code: "public Transform groundCheck; public LayerMask groundLayer;", note: "Foot marker child object and LayerMask filter for ground detection." },
      { code: "private Rigidbody2D rb; private Animator animator; private bool isGrounded;", note: "Internal component references and grounded flag." },
      { code: "void Start() { rb = GetComponent<Rigidbody2D>(); animator = GetComponent<Animator>(); }", note: "Caches components on this same GameObject once." },
      { code: 'float move = Input.GetAxisRaw("Horizontal");', note: "Reads keyboard input as -1 (left), 0 (still), or +1 (right)." },
      { code: "rb.linearVelocity = new Vector2(move * speed, rb.linearVelocity.y);", note: "Sets horizontal speed while keeping current vertical speed." },
      { code: "isGrounded = Physics2D.OverlapCircle(groundCheck.position, checkRadius, groundLayer);", note: "Checks only the Ground layer near the feet, ignoring coins and enemies." },
      { code: 'animator.SetBool("IsRunning", move != 0); animator.SetBool("IsGrounded", isGrounded);', note: "Updates Animator Bool parameters every frame." },
      { code: "if (Input.GetKeyDown(KeyCode.Space) && isGrounded) {", note: "Allows jumping only when Space is pressed AND the rabbit is grounded." },
      { code: "    rb.linearVelocity = new Vector2(rb.linearVelocity.x, jumpForce);", note: "Applies upward jump velocity while preserving horizontal speed." },
      { code: "    audioSource.PlayOneShot(jumpSound);", note: "Plays the jump sound effect once." },
      { code: "}", note: "End of jump block." },
      { code: "if (move < 0) transform.localScale = new Vector3(-1, 1, 1);", note: "Flips the sprite to face left using negative X scale." },
    ],
  },
  {
    id: "camera",
    name: "CameraFollow.cs",
    host: "Main Camera (NOT on Rabbit)",
    lines: [
      { code: "public Transform target;", note: "The Rabbit's Transform, assigned in the Inspector." },
      { code: "public float smoothSpeed = 5f;", note: "Controls how quickly the camera catches up." },
      { code: "public Vector3 offset = new Vector3(0, 1, -10);", note: "Keeps the camera slightly above the player and at Z = -10 for 2D visibility." },
      { code: "void LateUpdate() {", note: "Runs after Update() so the rabbit finishes moving first." },
      { code: "    if (target == null) return;", note: "Prevents NullReferenceException if target was not assigned." },
      { code: "    Vector3 desiredPosition = target.position + offset;", note: "Computes where the camera should move." },
      { code: "    transform.position = Vector3.Lerp(transform.position, desiredPosition, smoothSpeed * Time.deltaTime);", note: "Smoothly interpolates from current position to desiredPosition." },
      { code: "}", note: "End of LateUpdate." },
    ],
  },
];

export function ScriptTraceExplorer() {
  const [scriptId, setScriptId] = useState(TRACE_SCRIPTS[0].id);
  const [lineIdx, setLineIdx] = useState(0);

  const script = TRACE_SCRIPTS.find((s) => s.id === scriptId) ?? TRACE_SCRIPTS[0];
  const active = script.lines[Math.min(lineIdx, script.lines.length - 1)];

  return (
    <div className="my-6 rounded-md border border-border bg-card overflow-hidden not-prose">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-border bg-background/50">
        <div className="flex flex-wrap gap-1.5">
          {TRACE_SCRIPTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setScriptId(s.id);
                setLineIdx(0);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono border transition ${
                s.id === script.id
                  ? "border-mint bg-mint/15 text-mint font-semibold"
                  : "border-border bg-background text-muted-foreground hover:border-mint/50"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">{script.host}</span>
      </div>

      <div className="bg-[#0b1120] text-slate-200 font-mono text-xs py-2 overflow-x-auto">
        {script.lines.map((ln, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setLineIdx(idx)}
            className={`w-full text-left flex items-baseline gap-3 px-4 py-1 transition ${
              idx === lineIdx ? "bg-mint/20 border-l-2 border-mint text-white" : "hover:bg-white/5 border-l-2 border-transparent"
            }`}
          >
            <span className="text-slate-500 select-none w-5 text-right shrink-0">{idx + 1}</span>
            <span className="whitespace-pre">{ln.code}</span>
          </button>
        ))}
      </div>

      <div className="p-4 bg-mint/[0.07] border-t border-mint/30">
        <div className="font-mono text-xs text-mint mb-1">
          Line {lineIdx + 1}: <code>{active.code.trim()}</code>
        </div>
        <p className="text-sm text-foreground">{active.note}</p>
      </div>
    </div>
  );
}
