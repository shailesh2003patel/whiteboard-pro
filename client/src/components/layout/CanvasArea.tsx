import { useEffect, useRef } from "react";

export default function CanvasArea() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    ctx.fillStyle = "#0B1020";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "20px Arial";
    ctx.fillText("Welcome to WhiteBoard Pro", 40, 60);

  }, []);

  return (
    <main className="canvas-area">
      <canvas
        ref={canvasRef}
        width={1200}
        height={700}
      />
    </main>
  );
}