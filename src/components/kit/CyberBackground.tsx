import { useEffect, useRef } from "react";

export function CyberBackground() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let rainColumns = [];
    let floorParticles = [];
    let lightStreaks = [];

    // Deterministic random generator.
    // Prevents characters from flickering every frame.
    let seed = 918273;

    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const randomBetween = (min, max) => min + rand() * (max - min);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createRain();
      createFloor();
      createLightStreaks();
    };

    const createRain = () => {
      seed = 918273;
      rainColumns = [];

      const mobile = width < 768;

      const leftCount = mobile ? 17 : 34;
      const rightCount = mobile ? 17 : 34;

      // LEFT SIDE
      for (let i = 0; i < leftCount; i++) {
        rainColumns.push({
          x: randomBetween(0.01, mobile ? 0.32 : 0.29),
          start: randomBetween(-1.2, 1),
          speed: randomBetween(0.022, 0.038),
          length: Math.floor(randomBetween(26, mobile ? 58 : 48)),
          fontSize: randomBetween(mobile ? 13 : 10, mobile ? 18 : 15),
          opacity: randomBetween(0.14, 0.5),
          gap: randomBetween(0.94, 1.12),
          brightEvery: Math.floor(randomBetween(8, 14)),
          phase: randomBetween(0, 100),
        });
      }

      // RIGHT SIDE
      for (let i = 0; i < rightCount; i++) {
        rainColumns.push({
          x: randomBetween(mobile ? 0.68 : 0.71, 0.99),
          start: randomBetween(-1.2, 1),
          speed: randomBetween(0.022, 0.038),
          length: Math.floor(randomBetween(26, mobile ? 58 : 48)),
          fontSize: randomBetween(mobile ? 13 : 10, mobile ? 18 : 15),
          opacity: randomBetween(0.14, 0.5),
          gap: randomBetween(0.94, 1.12),
          brightEvery: Math.floor(randomBetween(8, 14)),
          phase: randomBetween(0, 100),
        });
      }

      // Very faint streams near the center.
      for (let i = 0; i < 8; i++) {
        rainColumns.push({
          x:
            i % 2 === 0
              ? randomBetween(mobile ? 0.32 : 0.29, 0.39)
              : randomBetween(0.61, mobile ? 0.68 : 0.71),
          start: randomBetween(-1, 1),
          speed: randomBetween(0.016, 0.026),
          length: Math.floor(randomBetween(14, 30)),
          fontSize: randomBetween(mobile ? 11 : 9, mobile ? 14 : 13),
          opacity: randomBetween(0.035, 0.09),
          gap: randomBetween(1.1, 1.3),
          brightEvery: 999,
          phase: randomBetween(0, 100),
        });
      }
    };

    const createFloor = () => {
      seed = 481516;
      floorParticles = [];

      const count = width < 768 ? 220 : 600;

      for (let i = 0; i < count; i++) {
        floorParticles.push({
          x: randomBetween(-1, 1),
          depth: rand(),
          width: randomBetween(0.0015, 0.008),
          alpha: randomBetween(0.06, 0.45),
          speed: randomBetween(0.0002, 0.0007),
          phase: randomBetween(0, Math.PI * 2),
        });
      }
    };

    const createLightStreaks = () => {
      seed = 135791;
      lightStreaks = [];

      const positions = [
        0.035, 0.07, 0.115, 0.17, 0.23, 0.285, 0.34, 0.66, 0.715, 0.77, 0.83, 0.885, 0.93, 0.97,
      ];

      positions.forEach((x) => {
        lightStreaks.push({
          x: x + randomBetween(-0.008, 0.008),
          length: randomBetween(0.14, 0.5),
          speed: randomBetween(0.0003, 0.0007),
          start: randomBetween(0, 1),
          alpha: randomBetween(0.18, 0.7),
          width: randomBetween(0.7, 1.8),
        });
      });
    };

    const drawBase = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, height);

      gradient.addColorStop(0, "#000100");
      gradient.addColorStop(0.5, "#000401");
      gradient.addColorStop(0.78, "#000902");
      gradient.addColorStop(1, "#001305");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    const drawAtmosphere = () => {
      const leftGlow = ctx.createRadialGradient(
        width * 0.08,
        height * 0.45,
        0,
        width * 0.08,
        height * 0.45,
        width * 0.42,
      );

      leftGlow.addColorStop(0, "rgba(0,255,65,0.085)");

      leftGlow.addColorStop(0.45, "rgba(0,255,65,0.025)");

      leftGlow.addColorStop(1, "rgba(0,255,65,0)");

      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      const rightGlow = ctx.createRadialGradient(
        width * 0.92,
        height * 0.45,
        0,
        width * 0.92,
        height * 0.45,
        width * 0.42,
      );

      rightGlow.addColorStop(0, "rgba(0,255,65,0.085)");

      rightGlow.addColorStop(0.45, "rgba(0,255,65,0.025)");

      rightGlow.addColorStop(1, "rgba(0,255,65,0)");

      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawMatrixRain = (time) => {
      const seconds = time / 1000;

      ctx.save();

      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      for (let columnIndex = 0; columnIndex < rainColumns.length; columnIndex++) {
        const column = rainColumns[columnIndex];

        /*
         * SPEED:
         * 0.022 - 0.038 viewport-heights per second.
         * Clearly visible movement, but still cinematic.
         */
        const cycleHeight = height * 1.9;

        const distance = reducedMotion
          ? column.start * cycleHeight
          : (column.start * cycleHeight + seconds * column.speed * height) % cycleHeight;

        const headY = distance - height * 0.35;

        const x = column.x * width;

        const centerDistance = Math.abs(column.x - 0.5);

        const scale = 0.9 + centerDistance * 0.35;

        ctx.font = `700 ${Math.round(column.fontSize * scale)}px "JetBrains Mono", monospace`;

        for (let charIndex = 0; charIndex < column.length; charIndex++) {
          const y = headY - charIndex * column.fontSize * column.gap;

          if (y < -40 || y > height + 40) {
            continue;
          }

          const depth = 1 - charIndex / Math.max(column.length, 1);

          const bright = charIndex === 0 || charIndex % column.brightEvery === 0;

          let alpha = column.opacity * depth;

          if (bright) {
            alpha *= 1.6;
          }

          // Keep central area quiet.
          if (column.x > 0.32 && column.x < 0.68) {
            alpha *= 0.35;
          }

          if (bright) {
            ctx.fillStyle = `rgba(185,255,208,${Math.min(alpha, 0.82)})`;

            ctx.shadowBlur = 9;

            ctx.shadowColor = "rgba(0,255,65,0.65)";
          } else {
            ctx.fillStyle = `rgba(0,255,65,${Math.min(alpha, 0.52)})`;

            ctx.shadowBlur = 2;

            ctx.shadowColor = "rgba(0,255,65,0.28)";
          }

          const bit = (charIndex + columnIndex) % 2 === 0 ? "0" : "1";

          ctx.fillText(bit, x, y);
        }

        // Soft vertical trail.
        const trailStart = headY - column.length * column.fontSize * column.gap;

        const trail = ctx.createLinearGradient(x, trailStart, x, headY);

        trail.addColorStop(0, "rgba(0,255,65,0)");

        trail.addColorStop(0.35, `rgba(0,255,65,${column.opacity * 0.2})`);

        trail.addColorStop(0.75, `rgba(0,255,65,${column.opacity * 0.08})`);

        trail.addColorStop(1, "rgba(0,255,65,0)");

        ctx.strokeStyle = trail;
        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.moveTo(x, trailStart);

        ctx.lineTo(x, headY);

        ctx.stroke();
      }

      ctx.restore();
    };

    const drawLongLightStreaks = (time) => {
      const seconds = time / 1000;

      ctx.save();

      lightStreaks.forEach((streak) => {
        const progress = reducedMotion ? streak.start : (streak.start + seconds * streak.speed) % 1;

        const y = (progress - 0.18) * height;

        const length = streak.length * height;

        const x = streak.x * width;

        const gradient = ctx.createLinearGradient(x, y, x, y + length);

        gradient.addColorStop(0, "rgba(0,255,65,0)");

        gradient.addColorStop(0.18, `rgba(0,255,65,${streak.alpha * 0.18})`);

        gradient.addColorStop(0.5, `rgba(0,255,65,${streak.alpha})`);

        gradient.addColorStop(0.85, `rgba(0,255,65,${streak.alpha * 0.12})`);

        gradient.addColorStop(1, "rgba(0,255,65,0)");

        ctx.strokeStyle = gradient;

        ctx.lineWidth = streak.width;

        ctx.shadowBlur = 10;

        ctx.shadowColor = "rgba(0,255,65,0.62)";

        ctx.beginPath();

        ctx.moveTo(x, y);

        ctx.lineTo(x, y + length);

        ctx.stroke();
      });

      ctx.restore();
    };

    const drawCentralBeam = (time) => {
      const x = width * 0.5;
      const horizon = height * 0.79;

      const pulse = 0.95 + Math.sin(time * 0.001) * 0.03;

      // Subtle beam atmosphere.
      const atmosphere = ctx.createRadialGradient(
        x,
        horizon * 0.42,
        0,
        x,
        horizon * 0.42,
        width * 0.16,
      );

      atmosphere.addColorStop(0, "rgba(0,255,65,0.065)");

      atmosphere.addColorStop(0.35, "rgba(0,255,65,0.018)");

      atmosphere.addColorStop(1, "rgba(0,255,65,0)");

      ctx.fillStyle = atmosphere;

      ctx.fillRect(0, 0, width, horizon);

      // Thin central beam.
      const beam = ctx.createLinearGradient(0, 0, 0, horizon);

      beam.addColorStop(0, "rgba(0,255,65,0)");

      beam.addColorStop(0.1, `rgba(0,255,65,${0.38 * pulse})`);

      beam.addColorStop(0.45, `rgba(0,255,65,${0.84 * pulse})`);

      beam.addColorStop(0.8, `rgba(0,255,65,${0.65 * pulse})`);

      beam.addColorStop(1, "#00ff41");

      ctx.strokeStyle = beam;

      ctx.lineWidth = 1.5;

      ctx.shadowBlur = 8;

      ctx.shadowColor = "rgba(0,255,65,0.85)";

      ctx.beginPath();

      ctx.moveTo(x, 0);

      ctx.lineTo(x, horizon);

      ctx.stroke();

      ctx.shadowBlur = 0;

      // Bright horizon center point.
      const point = ctx.createRadialGradient(x, horizon, 0, x, horizon, width * 0.075);

      point.addColorStop(0, "rgba(235,255,241,1)");

      point.addColorStop(0.02, "rgba(0,255,65,0.92)");

      point.addColorStop(0.12, "rgba(0,255,65,0.36)");

      point.addColorStop(0.45, "rgba(0,255,65,0.06)");

      point.addColorStop(1, "rgba(0,255,65,0)");

      ctx.fillStyle = point;

      ctx.fillRect(x - width * 0.075, horizon - width * 0.075, width * 0.15, width * 0.15);
    };

    const drawHorizon = () => {
      const horizon = height * 0.79;

      const line = ctx.createLinearGradient(0, 0, width, 0);

      line.addColorStop(0, "rgba(0,255,65,0)");

      line.addColorStop(0.15, "rgba(0,255,65,0.055)");

      line.addColorStop(0.32, "rgba(0,255,65,0.3)");

      line.addColorStop(0.5, "rgba(210,255,225,0.9)");

      line.addColorStop(0.68, "rgba(0,255,65,0.3)");

      line.addColorStop(0.85, "rgba(0,255,65,0.055)");

      line.addColorStop(1, "rgba(0,255,65,0)");

      ctx.save();

      ctx.strokeStyle = line;

      ctx.lineWidth = 1;

      ctx.shadowBlur = 16;

      ctx.shadowColor = "rgba(0,255,65,0.68)";

      ctx.beginPath();

      ctx.moveTo(0, horizon);

      ctx.lineTo(width, horizon);

      ctx.stroke();

      ctx.restore();
    };

    const drawDigitalFloor = (time) => {
      const horizon = height * 0.79;

      // Floor base.
      const base = ctx.createLinearGradient(0, horizon, 0, height);

      base.addColorStop(0, "rgba(0,255,65,0.095)");

      base.addColorStop(0.28, "rgba(0,255,65,0.035)");

      base.addColorStop(1, "rgba(0,0,0,0.9)");

      ctx.fillStyle = base;

      ctx.fillRect(0, horizon, width, height - horizon);

      ctx.save();

      // Perspective horizontal lines.
      const horizontalLines = 19;

      for (let i = 0; i < horizontalLines; i++) {
        const p = i / horizontalLines;

        const depth = Math.pow(p, 2.3);

        const y = horizon + depth * (height - horizon);

        ctx.strokeStyle = `rgba(0,255,65,${0.045 + p * 0.16})`;

        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.moveTo(0, y);

        ctx.lineTo(width, y);

        ctx.stroke();
      }

      // Perspective rays.
      const vanishX = width * 0.5;

      for (let i = -25; i <= 25; i++) {
        const bottomX = vanishX + i * (width / 13);

        ctx.strokeStyle = `rgba(0,255,65,${0.025 + Math.abs(i) * 0.002})`;

        ctx.beginPath();

        ctx.moveTo(vanishX, horizon);

        ctx.lineTo(bottomX, height + 50);

        ctx.stroke();
      }

      ctx.restore();

      // Digital data.
      const seconds = time / 1000;

      ctx.save();

      floorParticles.forEach((particle) => {
        const depth = (particle.depth + seconds * particle.speed) % 1;

        const perspective = Math.pow(depth, 1.75);

        const x = width * 0.5 + particle.x * width * (0.06 + perspective * 1.5);

        const y = horizon + perspective * (height - horizon);

        const blockWidth = 2 + perspective * particle.width * width * 8;

        const blockHeight = 1 + perspective * 2.4;

        const alpha = particle.alpha * (0.32 + perspective * 1.05);

        ctx.fillStyle = `rgba(0,255,65,${Math.min(alpha, 0.64)})`;

        if (perspective > 0.62) {
          ctx.shadowBlur = 5;

          ctx.shadowColor = "rgba(0,255,65,0.4)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillRect(x - blockWidth / 2, y, blockWidth, blockHeight);
      });

      ctx.restore();

      // Large foreground digital blocks.
      ctx.save();

      for (let i = 0; i < 100; i++) {
        const depth = (i * 0.073 + time * 0.000012) % 1;

        const perspective = Math.pow(depth, 1.6);

        const offset = ((i * 37) % 100) / 100 - 0.5;

        const x = width * 0.5 + offset * width * (0.12 + perspective * 1.45);

        const y = horizon + perspective * (height - horizon);

        const blockWidth = 2 + perspective * (7 + (i % 5) * 5);

        const blockHeight = 1 + perspective * 2;

        ctx.fillStyle = `rgba(0,255,65,${0.05 + perspective * 0.3})`;

        ctx.fillRect(x, y, blockWidth, blockHeight);
      }

      ctx.restore();

      // Bottom fade.
      const fade = ctx.createLinearGradient(0, horizon, 0, height);

      fade.addColorStop(0, "rgba(0,255,65,0)");

      fade.addColorStop(0.4, "rgba(0,0,0,0.05)");

      fade.addColorStop(1, "rgba(0,0,0,0.55)");

      ctx.fillStyle = fade;

      ctx.fillRect(0, horizon, width, height - horizon);
    };

    const drawReadability = () => {
      const readability = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        width * 0.04,
        width * 0.5,
        height * 0.42,
        width * 0.47,
      );

      readability.addColorStop(0, "rgba(0,0,0,0.20)");

      readability.addColorStop(0.42, "rgba(0,0,0,0.12)");

      readability.addColorStop(0.75, "rgba(0,0,0,0.04)");

      readability.addColorStop(1, "rgba(0,0,0,0.20)");

      ctx.fillStyle = readability;

      ctx.fillRect(0, 0, width, height);
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      drawBase();
      drawAtmosphere();
      drawMatrixRain(time);
      drawLongLightStreaks(time);
      drawCentralBeam(time);
      drawHorizon();
      drawDigitalFloor(time);
      drawReadability();

      animationRef.current = requestAnimationFrame(render);
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    animationRef.current = requestAnimationFrame(render);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div aria-hidden="true" className="matrix-background">
      <canvas ref={canvasRef} className="matrix-canvas" />

      <div className="matrix-content-protection" />
    </div>
  );
}
