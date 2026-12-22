"use client";

import { useEffect, useRef } from "react";

const petalColors = [
  ["#8f1737", "#d94d68", "#f3a0a9"],
  ["#a62945", "#ed8794", "#f7c0c4"],
  ["#5d1028", "#ad294b", "#e77b8d"],
  ["#bd465b", "#f0a0a6", "#ffe0d9"],
];

function createPetal(width, height, fromTop = false) {
  const palette = petalColors[Math.floor(Math.random() * petalColors.length)];
  const size = 9 + Math.random() * 14;

  return {
    x: Math.random() * width,
    y: fromTop ? -20 - Math.random() * height * 0.4 : Math.random() * height,
    size,
    fall: 0.42 + Math.random() * 0.78,
    sway: 0.35 + Math.random() * 0.9,
    swayOffset: Math.random() * Math.PI * 2,
    swaySpeed: 0.004 + Math.random() * 0.009,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.035,
    flip: Math.random() * Math.PI * 2,
    flipSpeed: 0.018 + Math.random() * 0.035,
    opacity: 0.58 + Math.random() * 0.36,
    colors: palette,
  };
}

function drawPetal(context, petal, time) {
  const { size, colors } = petal;
  const flipScale = 0.18 + Math.abs(Math.cos(petal.flip)) * 0.82;

  context.save();
  context.translate(petal.x, petal.y);
  context.rotate(petal.rotation);
  context.scale(flipScale, 0.72 + Math.sin(petal.flip + time * 0.0004) * 0.2);
  context.globalAlpha = petal.opacity;

  const gradient = context.createLinearGradient(-size, -size * 0.65, size, size * 0.75);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.48, colors[1]);
  gradient.addColorStop(1, colors[2]);
  context.fillStyle = gradient;
  context.beginPath();
  context.moveTo(0, size);
  context.bezierCurveTo(-size * 0.7, size * 0.45, -size * 1.05, -size * 0.2, -size * 0.32, -size * 0.72);
  context.quadraticCurveTo(0, -size * 1.05, size * 0.35, -size * 0.72);
  context.bezierCurveTo(size * 1.02, -size * 0.18, size * 0.72, size * 0.48, 0, size);
  context.fill();

  context.strokeStyle = "rgba(255, 225, 224, 0.22)";
  context.lineWidth = 0.65;
  context.beginPath();
  context.moveTo(0, size * 0.78);
  context.quadraticCurveTo(size * 0.1, 0, size * 0.04, -size * 0.73);
  context.stroke();
  context.restore();
}

export default function RosePetals({ enabled = true } = {}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastTime = 0;
    let petals = [];

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.max(18, Math.min(44, Math.round((width * height) / 38000)));
      petals = Array.from({ length: count }, () => createPetal(width, height));
    };

    const animate = (time) => {
      const delta = lastTime ? Math.min((time - lastTime) / 16.67, 2) : 1;
      lastTime = time;
      context.clearRect(0, 0, width, height);

      for (const petal of petals) {
        petal.y += petal.fall * delta;
        petal.x += (Math.sin(time * petal.swaySpeed + petal.swayOffset) * petal.sway + Math.cos(time * 0.001 + petal.swayOffset) * 0.18) * delta;
        petal.rotation += petal.spin * delta;
        petal.flip += petal.flipSpeed * delta;
        drawPetal(context, petal, time);

        if (petal.y > height + petal.size * 2) {
          Object.assign(petal, createPetal(width, height, true), { y: -petal.size * 2 });
        }
        if (petal.x < -40) petal.x = width + 30;
        if (petal.x > width + 40) petal.x = -30;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    animationFrame = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, width, height);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <canvas
    ref={canvasRef}
    aria-hidden="true"
    style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 50 }}
  />;
}
