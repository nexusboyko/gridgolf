"use client";
import React, { useEffect, useRef, useState } from "react";

const TILE_SIZE = 40;
const GRID_WIDTH = 10;
const GRID_HEIGHT = 15;

type TileType = {
  name: string;
  color?: string;
  pattern?: boolean;
  icon?: string;
};

const tileTypes: TileType[] = [
  { name: "default", color: "transparent" },
  { name: "green", color: "rgba(76, 175, 80, 0.5)" },
  { name: "rough", color: "rgba(36, 142, 60, 0.5)" },
  { name: "water", color: "rgba(33, 150, 243, 0.5)" },
  { name: "sand", color: "#FFD54F", pattern: true },
  { name: "tree", icon: "🌲" },
  { name: "tree_alt", icon: "🌳" },
];

const generateGrid = (): TileType[][] => {
  return Array.from({ length: GRID_HEIGHT }, () =>
    Array.from({ length: GRID_WIDTH }, () => tileTypes[0])
  );
};

const GridPainter: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [grid, setGrid] = useState<TileType[][]>(generateGrid());
  const [selectedTile, setSelectedTile] = useState<TileType>(tileTypes[0]);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const drawTile = (x: number, y: number, tile: TileType) => {
      if (tile.icon) {
        ctx.font = "20px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "black";
        ctx.fillText(
          tile.icon,
          x * TILE_SIZE + TILE_SIZE / 2,
          y * TILE_SIZE + TILE_SIZE / 2
        );
        return;
      }

      ctx.fillStyle = tile.color || "transparent";
      ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

      if (tile.pattern) {
        const patternCanvas = document.createElement("canvas");
        patternCanvas.width = 10;
        patternCanvas.height = 10;
        const pCtx = patternCanvas.getContext("2d");
        if (!pCtx) return;

        pCtx.fillStyle = tile.color || "transparent";
        pCtx.fillRect(0, 0, 10, 10);
        pCtx.strokeStyle = "#D4A76A";
        pCtx.beginPath();
        pCtx.moveTo(0, 10);
        pCtx.lineTo(10, 0);
        pCtx.stroke();
        const pattern = ctx.createPattern(patternCanvas, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
      }
    };

    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        drawTile(x, y, grid[y][x]);
      }
    }
  }, [grid]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);

    if (x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) return; // Boundary check

    setGrid((prevGrid) => {
      const newGrid = prevGrid.map((row) => [...row]);
      newGrid[y][x] = selectedTile;
      return newGrid;
    });
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isMouseDown) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);

    if (x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) return; // Boundary check

    setGrid((prevGrid) => {
      const newGrid = prevGrid.map((row) => [...row]);
      newGrid[y][x] = selectedTile;
      return newGrid;
    });
  };

  // const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
  //   const rect = canvasRef.current?.getBoundingClientRect();
  //   if (!rect) return;

  //   const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
  //   const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);

  //   setGrid((prevGrid) => {
  //     const newGrid = prevGrid.map((row) => [...row]);
  //     newGrid[y][x] = selectedTile;
  //     return newGrid;
  //   });
  // };

  // const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
  //   if (!isMouseDown) return;

  //   const rect = canvasRef.current?.getBoundingClientRect();
  //   if (!rect) return;

  //   const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
  //   const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);

  //   setGrid((prevGrid) => {
  //     const newGrid = prevGrid.map((row) => [...row]);
  //     newGrid[y][x] = selectedTile;
  //     return newGrid;
  //   });
  // };

  const handleMouseDown = () => setIsMouseDown(true);
  const handleMouseUp = () => setIsMouseDown(false);

  const exportGrid = () => {
    const gridData = JSON.stringify(grid);
    const blob = new Blob([gridData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "grid.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex">
      <div className="mr-4">
        <canvas
          ref={canvasRef}
          width={GRID_WIDTH * TILE_SIZE}
          height={GRID_HEIGHT * TILE_SIZE}
          className="border border-slate-300 rounded"
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp} // Ensure mouse state resets when leaving canvas
        />
      </div>
      <div>
        <h3 className="mb-2">Select Tile</h3>
        <div className="grid grid-cols-2 gap-2">
          {tileTypes.map((tile) => (
            <button
              key={tile.name}
              className={`p-2 border rounded ${
                selectedTile.name === tile.name ? "border-blue-500" : ""
              }`}
              onClick={() => setSelectedTile(tile)}
              style={{
                backgroundColor: tile.color || "transparent",
                fontSize: tile.icon ? "20px" : "inherit",
              }}
            >
              {tile.icon || tile.name}
            </button>
          ))}
        </div>
        <button
          onClick={exportGrid}
          className="mt-4 p-2 bg-blue-500 text-white rounded"
        >
          Export Grid
        </button>
      </div>
    </div>
  );
};

export default GridPainter;
