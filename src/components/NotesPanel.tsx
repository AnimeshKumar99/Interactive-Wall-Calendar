"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { PenLine } from "lucide-react";
import { useCalendarStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

export function NotesPanel() {
  const currentDateISO = useCalendarStore(state => state.currentDateISO);
  const selection = useCalendarStore(state => state.selection);
  const notes = useCalendarStore(state => state.notes);
  const saveNote = useCalendarStore(state => state.saveNote);

  const currentDate = new Date(currentDateISO);
  const startSelDate = selection.startISO ? new Date(selection.startISO) : null;
  const endSelDate = selection.endISO ? new Date(selection.endISO) : null;

  // Determine the key for the current note
  let dateKey = format(currentDate, "yyyy-MM");
  let displayTitle = format(currentDate, "MMMM yyyy");

  if (startSelDate && endSelDate) {
    const s = startSelDate < endSelDate ? startSelDate : endSelDate;
    const e = startSelDate < endSelDate ? endSelDate : startSelDate;
    dateKey = `${format(s, "yyyy-MM-dd")}:${format(e, "yyyy-MM-dd")}`;
    if (format(s, "MMM d") === format(e, "MMM d")) {
      displayTitle = format(s, "MMM d, yyyy");
    } else {
      displayTitle = `${format(s, "MMM d")} - ${format(e, "MMM d, yyyy")}`;
    }
  } else if (startSelDate) {
    dateKey = format(startSelDate, "yyyy-MM-dd");
    displayTitle = format(startSelDate, "MMMM d, yyyy");
  }

  // Find the current note. Zustand stores it in memory.
  const currentNote = notes.find(n => n.dateKey === dateKey);

  const handleTextChange = (text: string) => {
    saveNote({
      id: dateKey,
      dateKey,
      content: text,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <motion.div 
      layout
      className="flex flex-col h-full bg-stone-100/50 rounded-3xl p-6 border border-stone-200/60 transition-all focus-within:bg-white focus-within:shadow-md focus-within:ring-1 focus-within:ring-brand-200 shadow-inner"
    >
      <div className="flex items-center gap-2 mb-4 text-stone-700">
        <motion.div
           key={displayTitle}
           initial={{ rotate: -90, scale: 0 }}
           animate={{ rotate: 0, scale: 1 }}
           transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <PenLine className="w-5 h-5 text-brand-500" />
        </motion.div>
        <AnimatePresence mode="popLayout">
          <motion.h3 
            key={displayTitle}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="font-display font-medium"
          >
            Notes for {displayTitle}
          </motion.h3>
        </AnimatePresence>
      </div>
      <textarea
        value={currentNote?.content || ""}
        onChange={(e) => handleTextChange(e.target.value)}
        placeholder="Jot down notes, events, or to-dos here..."
        className="flex-1 w-full bg-transparent resize-none outline-none text-stone-600 placeholder:text-stone-400 font-sans leading-relaxed transition-all"
      />
    </motion.div>
  );
}
