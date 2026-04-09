"use client";

import { useEffect, useState } from "react";
import { useCalendarStore } from "@/lib/store";
import { ImageBanner } from "./ImageBanner";
import { CalendarHeader } from "./CalendarHeader";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";
import { motion, AnimatePresence } from "framer-motion";

export function InteractiveWallCalendar() {
  const [mounted, setMounted] = useState(false);
  const currentDateISO = useCalendarStore((state) => state.currentDateISO);
  const direction = useCalendarStore((state) => state.direction);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row glass rounded-[3rem] shadow-2xl overflow-hidden min-h-[700px] md:h-[800px] border border-white/50 backdrop-blur-2xl opacity-0 transition-opacity" />;
  }

  const currentDate = new Date(currentDateISO);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      y: direction > 0 ? 10 : -10,
      opacity: 0,
      scale: 0.9,
      rotateX: 5,
    }),
    center: {
      zIndex: 1,
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      y: direction < 0 ? 10 : -10,
      opacity: 0,
      scale: 0.9,
      rotateX: -5,
    }),
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto flex flex-col md:flex-row glass rounded-[3rem] shadow-2xl overflow-hidden min-h-[700px] md:h-[800px] border border-white/50 backdrop-blur-2xl"
    >
      {/* Left panel - Hero Image */}
      <div className="md:w-5/12 h-[300px] md:h-full shrink-0 relative bg-stone-900 border-r border-stone-200/20 z-20">
        <ImageBanner currentMonth={currentDate} />
      </div>

      {/* Right panel - Calendar & Notes */}
      <div className="flex-1 flex flex-col p-8 md:p-12 h-full bg-white/80 z-10 perspective-1000">
        <CalendarHeader />

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={currentDateISO}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 400, damping: 25 },
                y: { type: "spring", stiffness: 400, damping: 25 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.3 },
                rotateX: { duration: 0.4 }
              }}
              className="flex-shrink-0 origin-center"
            >
              <CalendarGrid />
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-8 flex-1 min-h-[200px] z-30 relative">
             <NotesPanel />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
