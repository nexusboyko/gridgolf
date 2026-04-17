import React from "react";
import GolfTileGrid from "./GolfTileGrid";
import GridPlayer from "./GridPlayer";
import GridPainter from "./GridPainter";

// "use client";
// import React, { useEffect, useRef, useState } from "react";

// const TILE_SIZE = 40;
// const GRID_WIDTH = 10;
// const GRID_HEIGHT = 15;

// type TileType = {
//   name: string;
//   color?: string;
//   pattern?: boolean;
//   icon?: string;
// };

// const tileTypes: TileType[] = [
//   { name: "default", color: "transparent" }, // Default (can't hit here?)
//   { name: "green", color: "rgba(76, 175, 80, 0.5)" }, // Regular green/fairway
//   { name: "rough", color: "rgba(36, 142, 60, 0.5)" }, // Roll again for chance to "slow down" hit by # tiles
//   { name: "water", color: "rgba(33, 150, 243, 0.5)" }, // Water (reset ball if hit)
//   { name: "sand", color: "#FFD54F", pattern: true }, // Slow down by 1 tile
//   { name: "tree", icon: "🌲" }, //  Can't hit
//   { name: "tree_alt", icon: "🌳" }, //  Can't hit
// ];

// const generateGrid = (): TileType[][] => {
//   const grid: TileType[][] = Array.from(
//     { length: GRID_HEIGHT },
//     () => Array.from({ length: GRID_WIDTH }, () => tileTypes[0]) // Start with default tiles
//   );

//   const getRandomTile = () =>
//     tileTypes[Math.floor(Math.random() * tileTypes.length)];

//   const fillCluster = (
//     startX: number,
//     startY: number,
//     tile: TileType,
//     size: number
//   ) => {
//     const queue: Array<[number, number]> = [[startX, startY]];
//     const visited = new Set<string>();

//     while (queue.length && size > 0) {
//       const [x, y] = queue.shift()!;
//       const key = `${x},${y}`;

//       if (
//         x < 0 ||
//         y < 0 ||
//         x >= GRID_WIDTH ||
//         y >= GRID_HEIGHT ||
//         visited.has(key) ||
//         grid[y][x].name !== "default"
//       ) {
//         continue;
//       }

//       grid[y][x] = tile;
//       visited.add(key);
//       size--;

//       queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
//     }
//   };

//   // Ensure exactly two green clusters
//   const placeGreenCluster = () => {
//     let x, y;
//     do {
//       x = Math.floor(Math.random() * GRID_WIDTH);
//       y = Math.floor(Math.random() * GRID_HEIGHT);
//     } while (grid[y][x].name !== "default");
//     const clusterSize = Math.floor(Math.random() * 10) + 5; // Random cluster size between 5 and 15
//     fillCluster(x, y, tileTypes[1], clusterSize);
//   };

//   placeGreenCluster(); // Place first green cluster
//   placeGreenCluster(); // Place second green cluster

//   // Ensure at least one sand
//   const placeMandatoryTile = (tile: TileType) => {
//     let x, y;
//     do {
//       x = Math.floor(Math.random() * GRID_WIDTH);
//       y = Math.floor(Math.random() * GRID_HEIGHT);
//     } while (grid[y][x].name !== "default");
//     grid[y][x] = tile;
//   };

//   placeMandatoryTile(tileTypes[3]); // Place sand

//   const clusterCount = Math.floor((GRID_WIDTH * GRID_HEIGHT) / 10); // Adjust cluster count as needed
//   for (let i = 0; i < clusterCount; i++) {
//     const startX = Math.floor(Math.random() * GRID_WIDTH);
//     const startY = Math.floor(Math.random() * GRID_HEIGHT);
//     const tile = getRandomTile();

//     // Skip green tiles to ensure exactly two green clusters
//     if (tile.name === "green") continue;

//     const clusterSize = Math.floor(Math.random() * 10) + 5; // Random cluster size between 5 and 15
//     fillCluster(startX, startY, tile, clusterSize);
//   }

//   return grid;
// };

// const GolfTileGrid: React.FC = () => {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const grid = useRef<TileType[][]>(generateGrid()).current;

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     const isSameTile = (x: number, y: number, tile: TileType) => {
//       if (x < 0 || y < 0 || x >= GRID_WIDTH || y >= GRID_HEIGHT) return false;
//       return grid[y][x].name === tile.name;
//     };

//     const drawTile = (x: number, y: number, tile: TileType) => {
//       // Draw tree icons directly without background or borders
//       if (tile.icon) {
//         ctx.font = "20px Arial";
//         ctx.textAlign = "center";
//         ctx.textBaseline = "middle";
//         ctx.fillStyle = "black"; // Ensure consistent color for icons
//         ctx.fillText(
//           tile.icon,
//           x * TILE_SIZE + TILE_SIZE / 2,
//           y * TILE_SIZE + TILE_SIZE / 2
//         );
//         return; // Skip further drawing for tiles with icons
//       }

//       // Draw central dot for non-tree tiles
//       ctx.beginPath();
//       ctx.arc(
//         x * TILE_SIZE + TILE_SIZE / 2,
//         y * TILE_SIZE + TILE_SIZE / 2,
//         3, // Radius of the dot
//         0,
//         2 * Math.PI
//       );
//       ctx.fillStyle = "black";
//       ctx.fill();

//       const top = !isSameTile(x, y - 1, tile);
//       const right = !isSameTile(x + 1, y, tile);
//       const bottom = !isSameTile(x, y + 1, tile);
//       const left = !isSameTile(x - 1, y, tile);

//       ctx.beginPath();
//       ctx.moveTo(x * TILE_SIZE + (left ? 10 : 0), y * TILE_SIZE);
//       ctx.lineTo((x + 1) * TILE_SIZE - (right ? 10 : 0), y * TILE_SIZE);
//       ctx.quadraticCurveTo(
//         (x + 1) * TILE_SIZE,
//         y * TILE_SIZE,
//         (x + 1) * TILE_SIZE,
//         y * TILE_SIZE + (top ? 10 : 0)
//       );
//       ctx.lineTo((x + 1) * TILE_SIZE, (y + 1) * TILE_SIZE - (bottom ? 10 : 0));
//       ctx.quadraticCurveTo(
//         (x + 1) * TILE_SIZE,
//         (y + 1) * TILE_SIZE,
//         (x + 1) * TILE_SIZE - (right ? 10 : 0),
//         (y + 1) * TILE_SIZE
//       );
//       ctx.lineTo(x * TILE_SIZE + (left ? 10 : 0), (y + 1) * TILE_SIZE);
//       ctx.quadraticCurveTo(
//         x * TILE_SIZE,
//         (y + 1) * TILE_SIZE,
//         x * TILE_SIZE,
//         (y + 1) * TILE_SIZE - (bottom ? 10 : 0)
//       );
//       ctx.lineTo(x * TILE_SIZE, y * TILE_SIZE + (top ? 10 : 0));
//       ctx.quadraticCurveTo(
//         x * TILE_SIZE,
//         y * TILE_SIZE,
//         x * TILE_SIZE + (left ? 10 : 0),
//         y * TILE_SIZE
//       );
//       ctx.closePath();

//       if (tile.pattern) {
//         const patternCanvas = document.createElement("canvas");
//         patternCanvas.width = 10;
//         patternCanvas.height = 10;
//         const pCtx = patternCanvas.getContext("2d");
//         if (!pCtx) return;

//         pCtx.fillStyle = tile.color || "transparent";
//         pCtx.fillRect(0, 0, 10, 10);
//         pCtx.strokeStyle = "#D4A76A";
//         pCtx.beginPath();
//         pCtx.moveTo(0, 10);
//         pCtx.lineTo(10, 0);
//         pCtx.stroke();
//         const pattern = ctx.createPattern(patternCanvas, "repeat");
//         if (pattern) {
//           ctx.fillStyle = pattern;
//         }
//       } else {
//         ctx.fillStyle = tile.color || "transparent";
//       }
//       ctx.fill();
//     };

//     for (let y = 0; y < GRID_HEIGHT; y++) {
//       for (let x = 0; x < GRID_WIDTH; x++) {
//         drawTile(x, y, grid[y][x]);
//       }
//     }
//   }, [grid]);

//   const handleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
//     const rect = canvasRef.current?.getBoundingClientRect();
//     if (!rect) return;

//     const x = Math.floor((event.clientX - rect.left) / TILE_SIZE);
//     const y = Math.floor((event.clientY - rect.top) / TILE_SIZE);
//     console.log(`Tile clicked: (${x}, ${y}) - ${grid[y][x].name}`);
//   };

//   return (
//     <canvas
//       ref={canvasRef}
//       width={GRID_WIDTH * TILE_SIZE}
//       height={GRID_HEIGHT * TILE_SIZE}
//       className="border border-slate-300 rounded"
//       onClick={handleClick}
//     />
//   );
// };

// export default GolfTileGrid;

const Page: React.FC = () => {
  return (
    <div className="flex gap-10 justify-center items-center w-screen h-screen">
      <GridPlayer />
      <GridPainter />
    </div>
  );
};

export default Page;
