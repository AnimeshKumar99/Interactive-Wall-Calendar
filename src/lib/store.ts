import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addMonths, subMonths } from "date-fns";
import { Note } from "@/types/calendar";

export interface CalendarStoreState {
  currentDateISO: string;
  selection: { startISO: string | null; endISO: string | null };
  notes: Note[];
  direction: number;
}

export interface CalendarStoreActions {
  setCurrentDate: (date: Date) => void;
  nextMonth: () => void;
  prevMonth: () => void;
  setSelection: (start: Date | null, end: Date | null) => void;
  handleDateClick: (date: Date) => void;
  saveNote: (note: Note) => void;
  deleteNote: (id: string) => void;
}

type CalendarStore = CalendarStoreState & CalendarStoreActions;

export const useCalendarStore = create<CalendarStore>()(
  persist(
    (set, get) => ({
      currentDateISO: new Date().toISOString(),
      selection: { startISO: null, endISO: null },
      notes: [],
      direction: 0,

      setCurrentDate: (date) => set({ currentDateISO: date.toISOString() }),
      
      nextMonth: () => set((state) => {
        const next = addMonths(new Date(state.currentDateISO), 1);
        return { currentDateISO: next.toISOString(), direction: 1 };
      }),
      
      prevMonth: () => set((state) => {
        const prev = subMonths(new Date(state.currentDateISO), 1);
        return { currentDateISO: prev.toISOString(), direction: -1 };
      }),
      
      setSelection: (start, end) => set({
        selection: {
          startISO: start ? start.toISOString() : null,
          endISO: end ? end.toISOString() : null,
        }
      }),

      handleDateClick: (date) => set((state) => {
        const { startISO, endISO } = state.selection;
        const clickedISO = date.toISOString();

        // First click: Select start date, reset end date
        if (!startISO || (startISO && endISO)) {
          return { selection: { startISO: clickedISO, endISO: null } };
        }
        
        // Second click on same date: reset
        const startDate = new Date(startISO);
        if (startDate.getTime() === date.getTime()) {
          return { selection: { startISO: null, endISO: null } };
        }

        // Second click: Set end date
        return { selection: { startISO: startISO, endISO: clickedISO } };
      }),

      saveNote: (note) => set((state) => {
        const existing = state.notes.filter(n => n.dateKey !== note.dateKey);
        if (note.content.trim().length === 0) {
          return { notes: existing };
        }
        return { notes: [...existing, note] };
      }),

      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter(n => n.id !== id)
      })),
    }),
    {
      name: "wall-calendar-storage", // key in localStorage
    }
  )
);
