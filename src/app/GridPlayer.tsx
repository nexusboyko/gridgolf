"use client";
import React, { useEffect, useRef, useState } from "react";
import GolfTileGrid from "./GolfTileGrid";
import customGrid from "./grid.json";

const TILE_SIZE = 40;
const GRID_WIDTH = 10;
const GRID_HEIGHT = 15;

const GridPlayer: React.FC = () => {
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  const [ballPosition, setBallPosition] = useState<[number, number]>([0, 0]);
  const [holePosition] = useState<[number, number]>([
    GRID_WIDTH - 1,
    GRID_HEIGHT - 1,
  ]);
  const [hoveredPosition, setHoveredPosition] = useState<
    [number, number] | null
  >(null);

  useEffect(() => {
    const canvas = overlayRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the golf ball
    const [ballX, ballY] = ballPosition;
    ctx.beginPath();
    ctx.arc(
      ballX * TILE_SIZE + TILE_SIZE / 2,
      ballY * TILE_SIZE + TILE_SIZE / 2,
      TILE_SIZE / 4,
      0,
      2 * Math.PI
    );
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.stroke();

    // Draw the hole
    const [holeX, holeY] = holePosition;
    ctx.beginPath();
    ctx.arc(
      holeX * TILE_SIZE + TILE_SIZE / 2,
      holeY * TILE_SIZE + TILE_SIZE / 2,
      TILE_SIZE / 6,
      0,
      2 * Math.PI
    );
    ctx.fillStyle = "black";
    ctx.fill();

    // Straight line(s)
    // if (hoveredPosition) {
    //   const [hoverX, hoverY] = hoveredPosition;

    //   // Draw a logical path to the hovered tile
    //   ctx.beginPath();
    //   ctx.moveTo(
    //   ballX * TILE_SIZE + TILE_SIZE / 2,
    //   ballY * TILE_SIZE + TILE_SIZE / 2
    //   );

    //   // Draw horizontal line to align x-coordinate
    //   ctx.lineTo(
    //   hoverX * TILE_SIZE + TILE_SIZE / 2,
    //   ballY * TILE_SIZE + TILE_SIZE / 2
    //   );

    //   // Draw vertical line to align y-coordinate
    //   ctx.lineTo(
    //   hoverX * TILE_SIZE + TILE_SIZE / 2,
    //   hoverY * TILE_SIZE + TILE_SIZE / 2
    //   );

    //   ctx.strokeStyle = "red";
    //   ctx.lineWidth = 2;
    //   ctx.stroke();
    // }

    // Diagonal line
    if (hoveredPosition) {
      const [hoverX, hoverY] = hoveredPosition;
      // Cannot hit where the ball is
      if (hoverX === ballX && hoverY === ballY) return;

      ctx.beginPath();
      ctx.moveTo(
        ballX * TILE_SIZE + TILE_SIZE / 2,
        ballY * TILE_SIZE + TILE_SIZE / 2
      );

      // Add a quadratic curve to simulate an arc
      const controlX = ((ballX + hoverX) / 2) * TILE_SIZE + TILE_SIZE / 2;
      const controlY = Math.min(ballY, hoverY) * TILE_SIZE; // Control point above the line
      ctx.quadraticCurveTo(
        controlX,
        controlY,
        hoverX * TILE_SIZE + TILE_SIZE / 2,
        hoverY * TILE_SIZE + TILE_SIZE / 2
      );

      ctx.strokeStyle = "red";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  }, [ballPosition, holePosition, hoveredPosition]);

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = overlayRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);

    if (x >= 0 && x < GRID_WIDTH && y >= 0 && y < GRID_HEIGHT) {
      setHoveredPosition([x, y]);
    } else {
      setHoveredPosition(null);
    }
  };

  const handleMouseClick = () => {
    if (hoveredPosition) {
      setBallPosition(hoveredPosition);
    }
  };

  return (
    <div className="relative">
      <GolfTileGrid preMadeGrid={customGrid} />
      <canvas
        ref={overlayRef}
        width={GRID_WIDTH * TILE_SIZE}
        height={GRID_HEIGHT * TILE_SIZE}
        className="absolute top-0 left-0 pointer-events-auto"
        onMouseMove={handleMouseMove}
        onClick={handleMouseClick}
      />
    </div>
  );
};

export default GridPlayer;
