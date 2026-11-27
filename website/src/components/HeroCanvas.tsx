import { useEffect, useRef } from 'react';

// Rust code snippets and terminal commands that flow through the circuit
const CODE_SNIPPETS = [
  'fn main() {',
  'let kernel = Kernel::new();',
  'mod kernel {',
  'struct Task {',
  'impl Scheduler {',
  'fn schedule(&mut self) {',
  'let page = Page::alloc();',
  'match result {',
  'Some(task) => {',
  'None => return,',
  'pub fn boot() {',
  'println!("Athia OS");',
  '#[no_mangle]',
  'extern "C" fn {',
  'unsafe {',
  'let irq = IrqHandler::new();',
  'self.run(task);',
  'Ok(())',
  'Err(e) => panic!(e),',
  'use core::sync::atomic;',
  'const PAGE_SIZE: usize = 4096;',
  'type Result<T> = core::result::Result<T, Error>;',
  'fn handle_interrupt(irq: u8) {',
  'let vga = VgaBuffer::new();',
  'boot sequence initiated',
  'memory manager: OK',
  'scheduler: OK',
  'filesystem: OK',
  'network stack: OK',
  'Athia OS v0.1.0',
  'kernel loaded at 0x100000',
  'capability table initialized',
  'IPC channels ready',
  'user-space services starting...',
  'system boot complete',
];

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let vias: Via[] = [];
    let traces: Trace[] = [];
    let packets: Packet[] = [];
    let codeFlows: CodeFlow[] = [];
    let footprints: any[] = [];

    // Accent colors matching the site
    const colors = {
      accent: 'rgba(99, 102, 241, ',    // indigo
      accent2: 'rgba(34, 211, 238, ',   // cyan
      accent3: 'rgba(192, 132, 252, ',  // purple
      accent4: 'rgba(244, 114, 182, ',  // pink
    };

    const colorKeys = Object.keys(colors);

    class Via {
      x: number;
      y: number;
      padRadius: number;
      ringRadius: number;
      pulsePhase: number;
      pulseSpeed: number;
      color: string;
      connections: number;

      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.padRadius = 1.5 + Math.random() * 1.5;
        this.ringRadius = this.padRadius + 2 + Math.random() * 2;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.015 + Math.random() * 0.02;
        this.color = colors[colorKeys[Math.floor(Math.random() * colorKeys.length)]];
        this.connections = 0;
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase + time * this.pulseSpeed) * 0.5 + 0.5;
        const alpha = 0.2 + pulse * 0.5;

        // Outer ring (PCB pad ring)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = this.color + (alpha * 0.4) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Solid pad
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.padRadius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + alpha + ')';
        ctx.fill();

        // Tiny center hole (via hole)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.padRadius * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fill();
      }
    }

    class Trace {
      from: Via;
      to: Via;
      alpha: number;
      pulsePhase: number;
      path: {x: number, y: number}[];

      constructor(from, to) {
        this.from = from;
        this.to = to;
        this.alpha = 0.15 + Math.random() * 0.25;
        this.pulsePhase = Math.random() * Math.PI * 2;
        from.connections++;
        to.connections++;

        // Pre-compute a stable right-angle path (PCB-style routing)
        this.path = this.computePath(from.x, from.y, to.x, to.y);
      }

      computePath(x1, y1, x2, y2) {
        const path = [{x: x1, y: y1}];
        
        // Decide routing direction: horizontal-first or vertical-first
        const horizontalFirst = Math.abs(x2 - x1) > Math.abs(y2 - y1) || Math.random() > 0.5;
        
        if (horizontalFirst) {
          // Go horizontal, then vertical, possibly with an extra horizontal segment
          const midX = x1 + (x2 - x1) * (0.3 + Math.random() * 0.4);
          path.push({x: midX, y: y1});
          path.push({x: midX, y: y2});
        } else {
          // Go vertical, then horizontal, possibly with an extra vertical segment
          const midY = y1 + (y2 - y1) * (0.3 + Math.random() * 0.4);
          path.push({x: x1, y: midY});
          path.push({x: x2, y: midY});
        }
        
        path.push({x: x2, y: y2});
        return path;
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase + time * 0.008) * 0.5 + 0.5;
        const alpha = this.alpha + pulse * 0.15;

        ctx.beginPath();
        ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
          ctx.lineTo(this.path[i].x, this.path[i].y);
        }

        ctx.strokeStyle = this.from.color + alpha + ')';
        ctx.lineWidth = 1.0 + pulse * 0.8;
        ctx.stroke();

        // Draw small pads at corners (PCB trace joints)
        for (let i = 1; i < this.path.length - 1; i++) {
          const corner = this.path[i];
          ctx.beginPath();
          ctx.arc(corner.x, corner.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = this.from.color + (alpha * 0.6) + ')';
          ctx.fill();
        }
      }
    }

    class Packet {
      trace: Trace;
      progress: number;
      speed: number;
      size: number;

      constructor(trace) {
        this.trace = trace;
        this.progress = 0;
        this.speed = 0.002 + Math.random() * 0.004;
        this.size = 2 + Math.random() * 1;
      }

      update() {
        this.progress += this.speed;
        return this.progress < 1;
      }

      draw(ctx) {
        const path = this.trace.path;
        const t = this.progress;

        // Interpolate along the pre-computed path
        const totalSegments = path.length - 1;
        const segIndex = Math.min(Math.floor(t * totalSegments), totalSegments - 1);
        const segT = (t * totalSegments) - segIndex;
        const segFrom = path[segIndex];
        const segTo = path[segIndex + 1];

        const x = segFrom.x + (segTo.x - segFrom.x) * segT;
        const y = segFrom.y + (segTo.y - segFrom.y) * segT;

        // Glowing data packet — brighter, more visible
        ctx.beginPath();
        ctx.arc(x, y, this.size + 6, 0, Math.PI * 2);
        ctx.fillStyle = this.trace.from.color + '0.15)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, this.size + 2, 0, Math.PI * 2);
        ctx.fillStyle = this.trace.from.color + '0.4)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.trace.from.color + '1)';
        ctx.fill();
      }
    }

    class Footprint {
      x: number;
      y: number;
      alpha: number;
      pulsePhase: number;

      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.alpha = 0.1 + Math.random() * 0.15;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }
    }

    class ICFootprint extends Footprint {
      w: number;
      h: number;
      pins: number;

      constructor(x, y) {
        super(x, y);
        this.w = 30 + Math.random() * 40;
        this.h = 20 + Math.random() * 25;
        this.pins = Math.floor(4 + Math.random() * 6);
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase + time * 0.005) * 0.5 + 0.5;
        const a = this.alpha + pulse * 0.1;

        // IC body
        ctx.fillStyle = 'rgba(20, 20, 30, ' + (a * 1.5) + ')';
        ctx.fillRect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);
        ctx.strokeStyle = 'rgba(99, 102, 241, ' + a + ')';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);

        // Pin dots on both sides
        const pinSpacing = this.w / (this.pins + 1);
        for (let i = 1; i <= this.pins; i++) {
          const px = this.x - this.w / 2 + i * pinSpacing;
          // Top pins
          ctx.beginPath();
          ctx.arc(px, this.y - this.h / 2 - 3, 1, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 211, 238, ' + (a * 0.8) + ')';
          ctx.fill();
          // Bottom pins
          ctx.beginPath();
          ctx.arc(px, this.y + this.h / 2 + 3, 1, 0, Math.PI * 2);
          ctx.fill();
        }

        // Notch marker
        ctx.beginPath();
        ctx.arc(this.x - this.w / 4, this.y - this.h / 4, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(192, 132, 252, ' + a + ')';
        ctx.fill();
      }
    }

    class ResistorFootprint extends Footprint {
      w: number;
      h: number;

      constructor(x, y) {
        super(x, y);
        this.w = 12 + Math.random() * 8;
        this.h = 6 + Math.random() * 4;
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase + time * 0.006) * 0.5 + 0.5;
        const a = this.alpha + pulse * 0.08;

        // Resistor body
        ctx.fillStyle = 'rgba(30, 30, 40, ' + (a * 1.2) + ')';
        ctx.fillRect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);
        ctx.strokeStyle = 'rgba(244, 114, 182, ' + a + ')';
        ctx.lineWidth = 0.6;
        ctx.strokeRect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h);

        // Lead pads
        ctx.beginPath();
        ctx.arc(this.x - this.w / 2 - 3, this.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244, 114, 182, ' + (a * 0.7) + ')';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.x + this.w / 2 + 3, this.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class CapacitorFootprint extends Footprint {
      r: number;

      constructor(x, y) {
        super(x, y);
        this.r = 4 + Math.random() * 3;
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase + time * 0.007) * 0.5 + 0.5;
        const a = this.alpha + pulse * 0.1;

        // Capacitor body (circular)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(25, 25, 35, ' + (a * 1.2) + ')';
        ctx.fill();
        ctx.strokeStyle = 'rgba(192, 132, 252, ' + a + ')';
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // Center pad
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(192, 132, 252, ' + (a * 0.6) + ')';
        ctx.fill();

        // Lead pads
        ctx.beginPath();
        ctx.arc(this.x - this.r - 3, this.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(192, 132, 252, ' + (a * 0.5) + ')';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.x + this.r + 3, this.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class CodeFlow {
      x: number;
      y: number;
      text: string;
      alpha: number;
      fadeSpeed: number;
      driftX: number;
      driftY: number;
      fontSize: number;

      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.text = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
        this.alpha = 0;
        this.fadeSpeed = 0.004 + Math.random() * 0.005;
        this.driftX = (Math.random() - 0.5) * 0.3;
        this.driftY = -0.2 - Math.random() * 0.3;
        this.fontSize = 11 + Math.random() * 3;
      }

      update() {
        this.x += this.driftX;
        this.y += this.driftY;
        this.alpha += this.fadeSpeed;

        // Fade in then out
        if (this.alpha > 1) {
          this.alpha = 1 - (this.alpha - 1);
        }

        return this.alpha > 0 && this.y > -20 && this.y < canvas.height + 20;
      }

      draw(ctx) {
        if (this.alpha <= 0) return;

        ctx.save();
        ctx.font = `${this.fontSize}px 'SF Mono', 'Fira Code', 'Cascadia Code', monospace`;
        ctx.fillStyle = `rgba(200, 215, 255, ${this.alpha * 0.7})`;
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
      }
    }

    function init() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      const width = rect.width;
      const height = rect.height;

      vias = [];
      traces = [];
      packets = [];
      codeFlows = [];
      footprints = [];

      // Generate vias on a very tight grid for maximum circuit board density
      const spacing = 45;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          // Even higher probability — dense PCB look
          if (Math.random() > 0.65) continue;

          const x = col * spacing + (Math.random() - 0.5) * spacing * 0.2;
          const y = row * spacing + (Math.random() - 0.5) * spacing * 0.2;
          vias.push(new Via(x, y));
        }
      }

      // Create traces between nearby vias — maximum connections for dense circuit
      for (let i = 0; i < vias.length; i++) {
        for (let j = i + 1; j < vias.length; j++) {
          const dx = vias[i].x - vias[j].x;
          const dy = vias[i].y - vias[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect vias within extended range — much higher connection probability
          if (dist < spacing * 2.5 && Math.random() < 0.55 / (dist / spacing)) {
            const trace = new Trace(vias[i], vias[j]);
            traces.push(trace);

            // Spawn packets on most traces for very active circuit feel
            if (Math.random() < 0.55) {
              packets.push(new Packet(trace));
            }
          }
        }
      }

      // Add component footprints (IC chips, resistors, capacitors)
      const footprintCount = Math.floor(Math.min(width, height) / 120);
      for (let i = 0; i < footprintCount; i++) {
        const x = 50 + Math.random() * (width - 100);
        const y = 50 + Math.random() * (height - 100);
        const type = Math.random();
        let fp;
        if (type < 0.4) {
          fp = new ICFootprint(x, y);
        } else if (type < 0.7) {
          fp = new ResistorFootprint(x, y);
        } else {
          fp = new CapacitorFootprint(x, y);
        }
        footprints.push(fp);
      }
    }

    let lastCodeSpawn = 0;

    function animate(time) {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Draw footprints first (background layer)
      for (const fp of footprints) {
        fp.draw(ctx, time);
      }

      // Draw traces (middle layer)
      for (const trace of traces) {
        trace.draw(ctx, time);
      }

      // Draw vias on top
      for (const via of vias) {
        via.draw(ctx, time);
      }

      // Update and draw packets
      packets = packets.filter(packet => {
        const alive = packet.update();
        if (!alive) {
          // Respawn on a random trace
          if (traces.length > 0 && Math.random() < 0.03) {
            const trace = traces[Math.floor(Math.random() * traces.length)];
            packets.push(new Packet(trace));
          }
        } else {
          packet.draw(ctx);
        }
        return alive;
      });

      // Spawn code flows more frequently from random vias
      if (time - lastCodeSpawn > 500 + Math.random() * 800) {
        lastCodeSpawn = time;
        if (vias.length > 0) {
          const via = vias[Math.floor(Math.random() * vias.length)];
          codeFlows.push(new CodeFlow(via.x + 10, via.y));
        }
      }

      // Update and draw code flows
      codeFlows = codeFlows.filter(cf => {
        const alive = cf.update();
        if (alive) {
          cf.draw(ctx);
        }
        return alive;
      });

      // Cap code flows — allow more for denser effect
      if (codeFlows.length > 25) {
        codeFlows.shift();
      }

      animationId = requestAnimationFrame(animate);
    }

    init();
    animationId = requestAnimationFrame(animate);

    let resizeTimeout: number;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        init();
      }, 200);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.75 }}
    />
  );
}
