import { useMemo } from "react";
import { addDays } from "date-fns";

interface Day {
  date: Date;
}

export function useAvailableDays(count: number = 42, startDate: Date = new Date()): Day[] {
  return useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      date: addDays(startDate, i),
    }));
  }, [count, startDate]);
}