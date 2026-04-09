"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendarStore } from "@/lib/store";

export function CalendarHeader() {
  const currentDateISO = useCalendarStore((state) => state.currentDateISO);
  const nextMonth = useCalendarStore((state) => state.nextMonth);
  const prevMonth = useCalendarStore((state) => state.prevMonth);
  const direction = useCalendarStore((state) => state.direction);

  const currentDate = new Date(currentDateISO);

  return (
    <div className="flex items-center justify-between mb-8 px-2 relative z-20">
      <div className="flex flex-col relative h-[4rem] w-[200px] overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div 
            key={currentDate.toString()}
            custom={direction}
            initial={{ opacity: 0, y: direction > 0 ? 30 : -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction < 0 ? 30 : -30 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex flex-col"
          >
            <span className="text-sm font-semibold tracking-widest text-brand-500 uppercase">
              {format(currentDate, "yyyy")}
            </span>
            <h2 className="text-4xl font-display font-medium text-stone-800 tracking-tight">
              {format(currentDate, "MMMM")}
            </h2>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevMonth}
          className="p-3 rounded-full bg-stone-50 hover:bg-white text-stone-500 hover:text-stone-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextMonth}
          className="p-3 rounded-full bg-stone-50 hover:bg-white text-stone-500 hover:text-stone-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
