"use client";

import { useRef, useState } from "react";

import { Marker } from "./marker";
import { useStorage, useMutation } from "@liveblocks/react";

const markers = Array.from({ length: 83 }, (_, index) => index);
const PAGE_WIDTH = 816;
const MIN_PAGE_WIDTH = 400;

const Ruler = () => {
  const leftMargin = (useStorage((root) => root.leftMargin) ?? 56) as number;
  const setLeftMargin = useMutation(({ storage }, position: number) => {
    storage.set("leftMargin", position);
  }, []);
  const rightMargin = (useStorage((root) => root.rightMargin) ?? 56) as number;
  const setRightMargin = useMutation(({ storage }, position: number) => {
    storage.set("rightMargin", position);
  }, []);
  const [isDraggingLeft, setIsDraggingLeft] = useState(false);
  const [isDraggingRight, setIsDraggingRight] = useState(false);

  const rulerRef = useRef<HTMLDivElement>(null);

  const isDragging = isDraggingLeft || isDraggingRight;
  const minimumWidthGuide = isDraggingLeft
    ? {
        side: "left" as const,
        position: PAGE_WIDTH - rightMargin - MIN_PAGE_WIDTH,
      }
    : isDraggingRight
      ? {
          side: "right" as const,
          position: PAGE_WIDTH - leftMargin - MIN_PAGE_WIDTH,
        }
      : null;

  const handleLeftMouseDown = () => {
    setIsDraggingLeft(true);
  };

  const handleRightMouseDown = () => {
    setIsDraggingRight(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if ((isDraggingLeft || isDraggingRight) && rulerRef.current) {
      const container = rulerRef.current.querySelector("#ruler-container");

      if (container) {
        const rect = container.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const rawPosition = Math.max(0, Math.min(offsetX, PAGE_WIDTH));
        // TODO:Make it collaborative
        if (isDraggingLeft) {
          const maxLeftPosition = PAGE_WIDTH - rightMargin - MIN_PAGE_WIDTH;
          const newLeftMargin = Math.min(rawPosition, maxLeftPosition);
          setLeftMargin(newLeftMargin);
        } else if (isDraggingRight) {
          const maxRightPosition = PAGE_WIDTH - leftMargin - MIN_PAGE_WIDTH;
          const newRightMargin = Math.min(
            PAGE_WIDTH - rawPosition,
            maxRightPosition,
          );
          setRightMargin(newRightMargin);
        }
      }
    }
  };

  const handleMouseUp = () => {
    setIsDraggingLeft(false);
    setIsDraggingRight(false);
  };

  const handleLeftDoubleClick = () => {
    setLeftMargin(56);
  };

  const handleRightDoubleClick = () => {
    setRightMargin(56);
  };

  return (
    <div
      className="w-[816px] mx-auto h-6 border-b border-gray-300 flex items-end relative select-none print:hidden"
      ref={rulerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="w-full h-full relative" id="ruler-container">
        {minimumWidthGuide ? (
          <div
            aria-hidden="true"
            data-testid="minimum-width-guide-line"
            className="absolute top-4 h-screen w-0 pointer-events-none z-[6]"
            style={
              minimumWidthGuide.side === "left"
                ? { left: `${minimumWidthGuide.position}px` }
                : { right: `${minimumWidthGuide.position}px` }
            }
          >
            <div className="absolute left-0 top-0 h-full w-px -translate-x-1/2 bg-red-500" />
          </div>
        ) : null}
        <Marker
          position={leftMargin}
          isLeft={true}
          isDragging={isDraggingLeft}
          showGuide={isDragging}
          onMouseDown={handleLeftMouseDown}
          onDoubleClick={handleLeftDoubleClick}
        />
        <Marker
          position={rightMargin}
          isLeft={false}
          isDragging={isDraggingRight}
          showGuide={isDragging}
          onMouseDown={handleRightMouseDown}
          onDoubleClick={handleRightDoubleClick}
        />
        <div className="absolute inset-x-0 bottom-0 h-full">
          <div className="relative h-full w-[816px]">
            {markers.map((i) => {
              const position = (i * PAGE_WIDTH) / 82;
              return (
                <div
                  key={i}
                  className="absolute bottom-0"
                  style={{ left: `${position}px` }}
                >
                  {i % 10 === 0 ? (
                    <>
                      <div className="absolute bottom-0 w-px h-2.5 bg-neutral-500" />
                      <span className="absolute bottom-2 text-[10px] text-neutral-500 transform -translate-x-1/2">
                        {i / 10 + 1}
                      </span>
                    </>
                  ) : i % 5 === 0 ? (
                    <div className="absolute bottom-0 w-px h-2 bg-neutral-500" />
                  ) : (
                    <div className="absolute bottom-0 w-px h-1 bg-neutral-500" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ruler;
