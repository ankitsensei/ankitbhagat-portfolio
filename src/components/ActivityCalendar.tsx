import React, { useState, useEffect, useRef, useMemo, Suspense, lazy } from "react";
import { useTheme } from "../context/ThemeContext";

const GitHubCalendar = lazy(() =>
  import("react-github-calendar").then((module) => ({
    default: module.GitHubCalendar,
  })),
);

// Mirror the values passed to <GitHubCalendar> so the skeleton can reserve the
// exact same space as the rendered contribution graph.
const BLOCK_SIZE = 10;
const BLOCK_MARGIN = 2;
const FONT_SIZE = 10;
const DAYS = 7;
const WEEKS = 53;

const GRID_WIDTH = WEEKS * (BLOCK_SIZE + BLOCK_MARGIN) - BLOCK_MARGIN;
const GRID_HEIGHT = (BLOCK_SIZE + BLOCK_MARGIN) * DAYS - BLOCK_MARGIN;
// fontSize + the calendar's label margin (8px)
const LABEL_HEIGHT = FONT_SIZE + 8;
// The calendar inherits a 1.5 line-height from the page.
const FOOTER_HEIGHT = Math.round(FONT_SIZE * 1.5);

// Text colors for contribution counts, chosen for contrast against each level's cell color.
const COUNT_TEXT_COLORS: Record<"dark" | "light", string[]> = {
  dark: ["", "#FFFFFF", "#FFFFFF", "#111111", "#111111"],
  light: ["", "#111111", "#FFFFFF", "#FFFFFF", "#FFFFFF"],
};

const getMonthMarkers = (): number[] => {
  const markers: number[] = [];
  // Start from the Sunday of the current week and go back 52 weeks, matching
  // the 53-week window returned by the contributions API.
  const start = new Date();
  start.setDate(start.getDate() - start.getDay());
  start.setDate(start.getDate() - (WEEKS - 1) * DAYS);

  let lastMonth = -1;
  for (let week = 0; week < WEEKS; week += 1) {
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() + week * DAYS);
    const month = weekStart.getMonth();

    if (month !== lastMonth) {
      markers.push(week);
      lastMonth = month;
    }
  }

  // Match the calendar's rule of dropping labels that would be cramped.
  return markers.filter((week, index, all) => {
    if (index === 0) {
      return Boolean(all[1] && all[1] - week >= 3);
    }
    if (index === all.length - 1) {
      return WEEKS - week >= 3;
    }
    return true;
  });
};

const CalendarSkeleton: React.FC = () => {
  const monthMarkers = useMemo(getMonthMarkers, []);

  return (
    <div className="animate-pulse relative w-full overflow-hidden" aria-hidden="true">
      <div className="w-full overflow-x-auto sm:overflow-visible pb-1 pt-1 flex justify-start sm:justify-center scrollbar-none">
        <div className="flex flex-col gap-2" style={{ width: GRID_WIDTH }}>
          {/* Month labels + contribution grid */}
          <div className="pt-px">
            <div className="relative" style={{ height: LABEL_HEIGHT }}>
              {monthMarkers.map((weekIndex) => (
                <div
                  key={weekIndex}
                  className="absolute top-0 h-[7px] w-5 rounded-sm"
                  style={{
                    left: weekIndex * (BLOCK_SIZE + BLOCK_MARGIN),
                    backgroundColor: "var(--border-color)",
                    opacity: 0.35,
                  }}
                />
              ))}
            </div>

            <svg
              width={GRID_WIDTH}
              height={GRID_HEIGHT}
              viewBox={`0 0 ${GRID_WIDTH} ${GRID_HEIGHT}`}
              style={{ display: "block", opacity: 0.25 }}
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="calendar-skeleton-cells"
                  width={BLOCK_SIZE + BLOCK_MARGIN}
                  height={BLOCK_SIZE + BLOCK_MARGIN}
                  patternUnits="userSpaceOnUse"
                >
                  <rect
                    width={BLOCK_SIZE}
                    height={BLOCK_SIZE}
                    rx={2}
                    style={{ fill: "var(--border-color)" }}
                  />
                </pattern>
              </defs>
              <rect
                width={GRID_WIDTH}
                height={GRID_HEIGHT}
                fill="url(#calendar-skeleton-cells)"
              />
            </svg>
          </div>

          {/* Total count + color legend */}
          <div
            className="flex items-center justify-between"
            style={{ height: FOOTER_HEIGHT }}
          >
            <div
              className="h-[9px] w-40 rounded-sm"
              style={{
                backgroundColor: "var(--border-color)",
                opacity: 0.25,
              }}
            />
            <div className="flex items-center gap-[3px]">
              <div
                className="h-[7px] w-5 rounded-sm"
                style={{
                  backgroundColor: "var(--border-color)",
                  opacity: 0.25,
                }}
              />
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="w-[9px] h-[9px] rounded-sm"
                  style={{
                    backgroundColor: "var(--border-color)",
                    opacity: 0.15 + index * 0.08,
                  }}
                />
              ))}
              <div
                className="h-[7px] w-6 rounded-sm"
                style={{
                  backgroundColor: "var(--border-color)",
                  opacity: 0.25,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ActivityCalendar: React.FC = () => {
  const [calendarLoaded, setCalendarLoaded] = useState(false);
  const { theme } = useTheme();
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = calendarRef.current;
    if (!container || calendarLoaded) return;

    const observer = new MutationObserver(() => {
      // While loading, the library renders default 12px blocks; once data
      // arrives it renders blocks sized to BLOCK_SIZE.
      const rects = container.querySelectorAll("svg rect");
      if (rects.length === 0) return;

      const hasDataBlocks = Array.from(rects).some(
        (rect) => rect.getAttribute("width") === String(BLOCK_SIZE)
      );

      if (hasDataBlocks) {
        setCalendarLoaded(true);
        observer.disconnect();
      }
    });

    observer.observe(container, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [calendarLoaded]);

  return (
    <div className="box">
      {!calendarLoaded && <CalendarSkeleton />}
      <div
        ref={calendarRef}
        className={`w-full overflow-hidden ${
          calendarLoaded ? "relative block" : "invisible absolute"
        }`}
      >
        <div className="w-full overflow-x-auto sm:overflow-visible pb-1 pt-1 flex justify-start sm:justify-center scrollbar-none">
          <Suspense fallback={null}>
            <GitHubCalendar
              username="ankitsensei"
              blockSize={BLOCK_SIZE}
              blockMargin={BLOCK_MARGIN}
              fontSize={FONT_SIZE}
              colorScheme={theme === "light" ? "light" : "dark"}
              theme={{
                dark: ["#1C1D1F", "#3F3F46", "#71717A", "#D4D4D8", "#FFFFFF"],
                light: ["#EBEDF0", "#9A9A9A", "#555555", "#333333", "#111111"],
              }}
              renderBlock={(block, activity) => {
                // Leave empty days blank instead of showing "0".
                if (activity.count === 0) return block;

                const { x, y, width, height } = block.props;
                const cellX = Number(x ?? 0);
                const cellY = Number(y ?? 0);
                const cellWidth = Number(width ?? BLOCK_SIZE);
                const cellHeight = Number(height ?? BLOCK_SIZE);
                const textColor =
                  COUNT_TEXT_COLORS[theme][activity.level] ??
                  (theme === "dark" ? "#FFFFFF" : "#111111");

                return (
                  <g>
                    {block}
                    <text
                      x={cellX + cellWidth / 2}
                      y={cellY + cellHeight / 2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={6}
                      fontWeight={700}
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                      fill={textColor}
                      opacity={0.2}
                      aria-hidden="true"
                      style={{ pointerEvents: "none", userSelect: "none" }}
                    >
                      {activity.count}
                    </text>
                  </g>
                );
              }}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default ActivityCalendar;
