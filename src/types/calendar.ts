export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  dateKey: string; // "YYYY-MM" for month notes or "YYYY-MM-DD:YYYY-MM-DD" for range
  content: string;
  createdAt: string;
}

export interface CalendarState {
  currentDate: Date;
  selection: DateRange;
  notes: Note[];
}
