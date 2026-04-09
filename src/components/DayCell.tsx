"use client";

import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface DayCellProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  isWeekend: boolean;
  isSelectedStart: boolean;
  isSelectedEnd: boolean;
  isBetweenSelection: boolean;
  onClick: (date: Date) => void;
}

export function DayCell({
  date,
  isToday,
  isCurrentMonth,
  isWeekend,
  isSelectedStart,
  isSelectedEnd,
  isBetweenSelection,
  onClick,
}: DayCellProps) {
  const isSelected = isSelectedStart || isSelectedEnd;

  return (
    <div className="relative p-[2px]">
      {/* Selection Background Range Highlights */}
      {isBetweenSelection && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-y-[2px] left-[-2px] right-[-2px] bg-brand-50" />
      )}
      {isSelectedStart && isBetweenSelection && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-y-[2px] right-[-2px] left-1/2 bg-brand-50" />
      )}
      {isSelectedEnd && isBetweenSelection && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-y-[2px] left-[-2px] right-1/2 bg-brand-50" />
      )}

      {/* Button trigger */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onClick(date)}
        className={cn(
          "relative flex h-12 w-full items-center justify-center rounded-2xl text-sm transition-colors z-10",
          !isCurrentMonth && "text-stone-300",
          isCurrentMonth && "text-stone-700 hover:bg-stone-100",
          isWeekend && isCurrentMonth && !isSelected && "text-stone-400 font-medium",
          isSelected && "text-white shadow-md font-semibold",
          !isSelected && isToday && "bg-stone-200 text-stone-900 font-bold",
          (isSelectedStart || isSelectedEnd) && "bg-brand-500 hover:bg-brand-600 shadow-xl z-20"
        )}
      >
        <span>{format(date, "d")}</span>
        {isToday && !isSelected && (
          <span className="absolute bottom-2 w-1 h-1 rounded-full bg-stone-600" />
        )}
      </motion.button>
    </div>
  );
}
