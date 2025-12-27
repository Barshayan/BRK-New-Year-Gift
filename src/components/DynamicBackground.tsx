import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  type: 'star' | 'sparkle' | 'firework';
  life: number;
  maxLife: number;
}

const colorThemes = [
  { primary: 'hsl(260, 60%, 12%)', secondary: 'hsl(230, 50%, 8%)', tertiary: 'hsl(220, 50%, 4%)' },
  { primary: 'hsl(200, 60%, 12%)', secondary: 'hsl(210, 50%, 8%)', tertiary: 'hsl(220, 50%, 4%)' },
  { primary: 'hsl(280, 60%, 12%)', secondary: 'hsl(260, 50%, 8%)', tertiary: 'hsl(240, 50%, 4%)' },
  { primary: 'hsl(320, 50%, 12%)', secondary: 'hsl(280, 40%, 8%)', tertiary: 'hsl(260, 40%, 4%)' },
  { primary: 'hsl(180, 50%, 10%)', secondary: 'hsl(200, 50%, 6%)', tertiary: 'hsl(220, 50%, 3%)' },
  { primary: 'hsl(340, 50%, 12%)', secondary: 'hsl(320, 40%, 8%)', tertiary: 'hsl(300, 40%, 4%)' },
];

const DynamicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colorThemes.length);
    }, 8000); // Change color every 8 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 5;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const colors = ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#9B59B6', '#E91E63', '#00BCD4'];

    // Create initial stars - more of them for blinking effect
    for (let i = 0; i < 300; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.3,
        speedX: 0,
        speedY: 0,
        opacity: Math.random() * 0.6 + 0.2,
        color: Math.random() > 0.7 ? '#FFFFFF' : '#FFD700',
        type: 'star',
        life: Math.random() * 100, // Random start phase for varied blinking
        maxLife: Math.random() * 3 + 1, // Blink speed variation
      });
    }

    // Add floating sparkles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -Math.random() * 0.5 - 0.2,
        opacity: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'sparkle',
        life: 0,
        maxLife: Math.random() * 300 + 200,
      });
    }

    let animationId: number;
    let time = 0;
    let lastFirework = 0;
    let currentTheme = colorThemes[0];
    let targetTheme = colorThemes[0];
    let transitionProgress = 1;

    const lerpColor = (start: string, end: string, t: number) => {
      const parseHSL = (hsl: string) => {
        const match = hsl.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
        if (!match) return { h: 0, s: 0, l: 0 };
        return { h: parseInt(match[1]), s: parseInt(match[2]), l: parseInt(match[3]) };
      };
      
      const startHSL = parseHSL(start);
      const endHSL = parseHSL(end);
      
      const h = startHSL.h + (endHSL.h - startHSL.h) * t;
      const s = startHSL.s + (endHSL.s - startHSL.s) * t;
      const l = startHSL.l + (endHSL.l - startHSL.l) * t;
      
      return `hsl(${h}, ${s}%, ${l}%)`;
    };

    const createFirework = (x: number, y: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20;
        const speed = Math.random() * 3 + 2;
        particles.push({
          x,
          y,
          size: Math.random() * 3 + 2,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed,
          opacity: 1,
          color,
          type: 'firework',
          life: 0,
          maxLife: Math.random() * 60 + 40,
        });
      }
    };

    const animate = () => {
      const theme = colorThemes[colorIndex];
      if (theme !== targetTheme) {
        targetTheme = theme;
        transitionProgress = 0;
      }

      if (transitionProgress < 1) {
        transitionProgress += 0.005; // Smooth transition
      }

      const currentPrimary = lerpColor(currentTheme.primary, targetTheme.primary, transitionProgress);
      const currentSecondary = lerpColor(currentTheme.secondary, targetTheme.secondary, transitionProgress);
      const currentTertiary = lerpColor(currentTheme.tertiary, targetTheme.tertiary, transitionProgress);

      if (transitionProgress >= 1) {
        currentTheme = targetTheme;
      }

      // Create gradient background with transitioning colors
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, currentPrimary);
      gradient.addColorStop(0.4, currentSecondary);
      gradient.addColorStop(1, currentTertiary);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.016;

      // Occasional fireworks
      if (time - lastFirework > 3 + Math.random() * 4) {
        createFirework(
          Math.random() * canvas.width,
          Math.random() * canvas.height * 0.3
        );
        lastFirework = time;
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.type === 'star') {
          // Enhanced blinking effect with varied speed
          p.life += 0.02 * p.maxLife;
          const blink = Math.sin(p.life + p.x * 0.01) * 0.5 + 0.5;
          const twinkle = blink * blink; // More pronounced blinking
          
          const alpha = p.opacity * twinkle;
          
          // Draw the star dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.8 + twinkle * 0.4), 0, Math.PI * 2);
          ctx.fillStyle = p.color === '#FFFFFF' 
            ? `rgba(255, 255, 255, ${alpha})` 
            : `rgba(255, 215, 0, ${alpha})`;
          ctx.fill();

          // Glow effect only when bright
          if (twinkle > 0.5) {
            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
            glow.addColorStop(0, p.color === '#FFFFFF' 
              ? `rgba(255, 255, 255, ${alpha * 0.4})` 
              : `rgba(255, 215, 0, ${alpha * 0.3})`);
            glow.addColorStop(1, 'transparent');
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
            ctx.fillStyle = glow;
            ctx.fill();
          }
        } else if (p.type === 'sparkle') {
          p.x += p.speedX;
          p.y += p.speedY;
          p.life++;

          if (p.life >= p.maxLife || p.y < 0) {
            p.x = Math.random() * canvas.width;
            p.y = canvas.height + 10;
            p.life = 0;
          }

          const fadeIn = Math.min(p.life / 30, 1);
          const fadeOut = Math.max(0, 1 - (p.life - p.maxLife + 30) / 30);
          const alpha = p.opacity * fadeIn * fadeOut;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(time * 2);
          ctx.beginPath();
          for (let j = 0; j < 4; j++) {
            const angle = (Math.PI / 2) * j;
            ctx.lineTo(Math.cos(angle) * p.size * 2, Math.sin(angle) * p.size * 2);
            ctx.lineTo(Math.cos(angle + Math.PI / 4) * p.size * 0.5, Math.sin(angle + Math.PI / 4) * p.size * 0.5);
          }
          ctx.closePath();
          ctx.fillStyle = `${p.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`;
          ctx.fill();
          ctx.restore();
        } else if (p.type === 'firework') {
          p.x += p.speedX;
          p.y += p.speedY;
          p.speedY += 0.05;
          p.speedX *= 0.98;
          p.speedY *= 0.98;
          p.life++;

          const alpha = 1 - p.life / p.maxLife;

          if (alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.speedX * 3, p.y - p.speedY * 3);
          ctx.strokeStyle = `${p.color}${Math.floor(alpha * 128).toString(16).padStart(2, '0')}`;
          ctx.lineWidth = p.size * alpha * 0.5;
          ctx.stroke();
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [colorIndex]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default DynamicBackground;
