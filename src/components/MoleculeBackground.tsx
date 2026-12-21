import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  pulseOffset: number;
}

const MoleculeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastParticleWidth = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;
    let particles: Particle[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const isDarkMode = () =>
      document.documentElement.classList.contains("dark");

    const createParticles = () => {
      const area = width * height;
      const count = Math.min(95, Math.max(32, Math.floor(area / 17000)));
      particles = Array.from({ length: count }, () => {
        const speed = 0.16 + Math.random() * 0.24;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.15 + Math.random() * 1.45,
          baseAlpha: 0.28 + Math.random() * 0.34,
          pulseOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const shouldRecreate =
        particles.length === 0 || Math.abs(nextWidth - lastParticleWidth) > 60;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (shouldRecreate) {
        lastParticleWidth = width;
        createParticles();
      } else {
        // Keep existing particles inside updated mobile viewport height smoothly
        for (const p of particles) {
          if (p.y > height) p.y = Math.random() * height;
        }
      }
    };

    const draw = (time: number) => {
      const dark = isDarkMode();
      // White molecules on dark theme, deep graphite/charcoal molecules on light theme
      const rgb = dark ? "244, 244, 245" : "24, 24, 27";
      const lineAlphaMax = dark ? 0.14 : 0.11;
      const nodeAlphaScale = dark ? 0.65 : 0.48;
      const linkDist = width < 640 ? 110 : 140;
      const pointerDist = 175;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Subtle gentle drift away/around pointer so field feels alive
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 120) {
              const force = (1 - dist / 120) * 0.12;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Draw bonds between nearby molecules
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * lineAlphaMax;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Subtle bond to cursor
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerDist) {
            const alpha = (1 - dist / pointerDist) * (dark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Draw molecule node
        const pulse = prefersReducedMotion
          ? 1
          : 0.85 + 0.15 * Math.sin(time * 0.0012 + p.pulseOffset);
        const alpha = p.baseAlpha * nodeAlphaScale * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    // Re-render immediately if user switches theme while reduced-motion is on
    const observer = new MutationObserver(() => {
      if (prefersReducedMotion) {
        draw(0);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    animationId = requestAnimationFrame(draw);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default MoleculeBackground;
