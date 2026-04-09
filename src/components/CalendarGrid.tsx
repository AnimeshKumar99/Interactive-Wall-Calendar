"use client";

import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isSameMonth,
  isToday,
  isWeekend,
  startOfMonth,
  startOfWeek,
  isWithinInterval,
} from "date-fns";
import { DayCell } from "./DayCell";
import { useCalendarStore } from "@/lib/store";
import { motion } from "framer-motion";

export function CalendarGrid() {
  const currentDateISO = useCalendarStore(state => state.currentDateISO);
  const selection = useCalendarStore(state => state.selection);
  const handleDateClick = useCalendarStore(state => state.handleDateClick);

  const currentDate = new Date(currentDateISO);
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 }); // Sunday end

  const days = [];
  let day = startDate;
  for (let i = 0; i < 7; i++) {
    days.push(
      <div key={i} className="text-center font-medium text-xs text-stone-400 uppercase tracking-widest pb-4">
        {formatDay(day)}
      </div>
    );
    day = new Date(day.setDate(day.getDate() + 1));
  }

  const gridDays = eachDayOfInterval({ start: startDate, end: endDate });

  const startSelDate = selection.startISO ? new Date(selection.startISO) : null;
  const endSelDate = selection.endISO ? new Date(selection.endISO) : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.015 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-2">{days}</div>
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="visible" 
        className="grid grid-cols-7 gap-y-1"
      >
        {gridDays.map((targetDate) => {
          const isSelectedStart = startSelDate ? isSameDay(targetDate, startSelDate) : false;
          const isSelectedEnd = endSelDate ? isSameDay(targetDate, endSelDate) : false;
          
          let isBetweenSelection = false;
          if (startSelDate && endSelDate) {
            isBetweenSelection = isWithinInterval(targetDate, {
              start: startSelDate < endSelDate ? startSelDate : endSelDate,
              end: startSelDate < endSelDate ? endSelDate : startSelDate,
            });
          }

          return (
            <motion.div key={targetDate.toString()} variants={itemVariants}>
              <DayCell
                date={targetDate}
                isToday={isToday(targetDate)}
                isCurrentMonth={isSameMonth(targetDate, monthStart)}
                isWeekend={isWeekend(targetDate)}
                isSelectedStart={isSelectedStart}
                isSelectedEnd={isSelectedEnd}
                isBetweenSelection={isBetweenSelection}
                onClick={handleDateClick}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function formatDay(date: Date) {
  const days = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  return days[date.getDay()];
}
