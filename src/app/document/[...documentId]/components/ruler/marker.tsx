"use client";

import { Triangle } from "lucide-react";

import { cn } from "@/lib/utils";

interface MarkerProps {
  position: number;
  isLeft: boolean;
  isDragging: boolean;
  onMouseDown: () => void;
  onDoubleClick: () => void;
}

export const Marker = ({
  position,
  isLeft,
  isDragging,
  onMouseDown,
  onDoubleClick,
}: MarkerProps) => {
  return (
    <div
      className="absolute top-0 w-4 h-full cursor-ew-resize z-5 group -ml-2"
      style={{ [isLeft ? "left" : "right"]: `${position}px` }}
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
    >
      <Triangle className="absolute left-1/2 top-0 h-full fill-ruler-marker text-ruler-marker transform -translate-x-1/2 rotate-180" />
      <div
        className={cn(
          "absolute left-1/2 top-4 h-screen w-px bg-ruler-marker transform -translate-x-1/2 transition-opacity duration-300 pointer-events-none",
          isDragging ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
};

