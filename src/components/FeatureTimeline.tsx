
/* eslint-disable react-hooks/set-state-in-effect */
'use client'

import { useRef, useEffect, useState } from "react";
import FeatureCard from "./FeatureCard";
import ClockIcon from "./icons/ClockIcon";
import RocketIcon from "./icons/RocketIcon";
import HourglassIcon from "./icons/HourglassIcon";
import SearchIcon from "./icons/SearchIcon";
import HandWaveIcon from "./icons/HandWaveIcon";

const features = [
  {
    id: 1,
    icon: <ClockIcon />,
    title: "Module Release Time",
    description:
      "Every day a new module or practice task will be released. Modules (video content or practice tasks) will be released at 8 PM. Using James for 2 hours before early access, you can watch the module.",

    position: "left" as const,
  },
  {
    id: 2,
    icon: <HourglassIcon />,
    title: "Watch Time Duration",
    description:
      "Each module has approximately 10 videos (each video 12-15 minutes). To watch video content, you'll need 3-5 hours daily. Our recommendation is to watch videos and practice 6-8 hours daily.",

    position: "right" as const,
  },
  {
    id: 3,
    icon: <SearchIcon />,
    title: "Similar Topic Online Search",
    description:
      "Spend 1-2 hours daily researching on Google or our support system. Search for similar topics to get recommendations on where to find more information.",

    position: "left" as const,
  },
  {
    id: 4,
    icon: <HandWaveIcon />,
    title: "Get Support When Stuck",
    description:
      "If you get stuck on any topic, reach out for support immediately. Our team is here to help you overcome any challenges in your learning journey.",

    position: "right" as const,
  },
  {
    id: 5,
    icon: <HandWaveIcon />,
    title: "Get Support When Stuck",
    description:
      "If you get stuck on any topic, reach out for support immediately. Our team is here to help you overcome any challenges in your learning journey.",

    position: "left" as const,
  },
];

interface LineCoords {
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
}

const FeatureTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<LineCoords[]>([]);
  const [rocketPos, setRocketPos] = useState({ x: 0, y: 0, angle: 0 });
  const [path, setPath] = useState<{ x: number; y: number }[]>([]);
  const lastScrollY = useRef(0);
  const [centeredIndex, setCenteredIndex] = useState<number | null>(null);


  // Detect which card is centered in the viewport
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      let minDiff = Infinity;
      let centerIdx = null;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const screenCenter = window.innerHeight / 2;
        const diff = Math.abs(cardCenter - screenCenter);
        if (diff < minDiff) {
          minDiff = diff;
          centerIdx = idx;
        }
      });
      setCenteredIndex(centerIdx);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  useEffect(() => {
    const calculateLines = () => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const newLines: LineCoords[] = [];
      for (let i = 0; i < features.length - 1; i++) {
        const currentCard = cardRefs.current[i];
        const nextCard = cardRefs.current[i + 1];
        if (!currentCard || !nextCard) continue;
        const currentRect = currentCard.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const isCurrentLeft = features[i].position === "left";
        const startX = isCurrentLeft
          ? currentRect.right - containerRect.left
          : currentRect.left - containerRect.left;
        const startY = currentRect.top - containerRect.top + currentRect.height / 2;
        const endX = nextRect.left - containerRect.left + nextRect.width / 2;
        const endY = nextRect.top - containerRect.top;
        const midX = endX;
        const midY = startY;
        newLines.push({ startX, startY, midX, midY, endX, endY });
      }
      setLines(newLines);
    };
    calculateLines();
    window.addEventListener("resize", calculateLines);
    const timer = setTimeout(calculateLines, 100);
    return () => {
      window.removeEventListener("resize", calculateLines);
      clearTimeout(timer);
    };
  }, []);

  // Rocket movement logic
  useEffect(() => {
    // Helper: interpolate between two points
    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    // Helper: get angle between two points
    function getAngle(x1: number, y1: number, x2: number, y2: number) {
      return Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    }

    // Build a path of points for the rocket to follow


    const handleScroll = () => {
      if (!containerRef.current || path.length === 0) return;

      const rect = containerRef.current.getBoundingClientRect();

      const visibleStart = rect.top;
      const visibleEnd = rect.bottom - window.innerHeight;

      const progress = Math.min(
        Math.max((0 - visibleStart) / (visibleEnd - visibleStart), 0),
        1
      );

      const index = progress * (path.length - 1);
      const i = Math.floor(index);
      const t = index - i;

      const from = path[i];
      const to = path[Math.min(i + 1, path.length - 1)];

      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t;

      // 🔥 detect scroll direction
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;
      lastScrollY.current = currentScrollY;

      let angle =
        Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);

      // 🔄 reverse direction when scrolling up
      if (scrollingUp) {
        angle += 180;
      }

      // 🎯 adjust for rocket SVG orientation
      angle += 90;

      setRocketPos({ x, y, angle });
    };



    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [path]);


  useEffect(() => {
    if (!containerRef.current || lines.length === 0) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const newPath: { x: number; y: number }[] = [];

    // Start exactly at first card
    const firstLine = lines[0];
    newPath.push({
      x: firstLine.startX,
      y: firstLine.startY,
    });

    lines.forEach((line) => {
      // horizontal
      for (let i = 1; i <= 15; i++) {
        const t = i / 15;
        newPath.push({
          x: line.startX + (line.midX - line.startX) * t,
          y: line.startY + (line.midY - line.startY) * t,
        });
      }

      // vertical
      for (let i = 1; i <= 15; i++) {
        const t = i / 15;
        newPath.push({
          x: line.midX + (line.endX - line.midX) * t,
          y: line.midY + (line.endY - line.midY) * t,
        });
      }
    });

    setPath(newPath);
  }, [lines,]);


  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto py-16 px-4">
      {/* SVG Connector Lines for all cards (inline style, no globals.css) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
        style={{ zIndex: 0 }}
      >
        {lines.map((line, index) => (
          <path
            key={index}
            d={`M ${line.startX} ${line.startY} L ${line.midX} ${line.midY} L ${line.endX} ${line.endY}`}
            fill="none"
            stroke="#A0AEC0" /* gray-400 */
            strokeWidth="1.5"
            strokeDasharray="8 6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'all 0.3s' }}
            className="opacity-60"
          />
        ))}
      </svg>

      {/* Animated Rocket */}
      {lines.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: rocketPos.x,
            top: rocketPos.y,
            transform: `translate(-50%, -50%) rotate(${rocketPos.angle}deg)`,
            transition: 'left 0.2s, top 0.2s, transform 0.2s',
            zIndex: 2,
          }}
        >
          <RocketIcon className="text-icon-yellow w-12 h-12" />
        </div>
      )}

      <div className="relative flex flex-col gap-12" style={{ zIndex: 4 }}>
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className={`flex ${feature.position === "left" ? "justify-start" : "justify-end"
              }`}
            style={{
              animationDelay: `${index * 150}ms`,
            }}
          >
            <div ref={(el) => { cardRefs.current[index] = el; }}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                isCentered={centeredIndex === index}
                className="w-full max-w-md animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureTimeline;
