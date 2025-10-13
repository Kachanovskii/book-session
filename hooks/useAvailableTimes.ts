import { useMemo } from 'react';
import {
  eachMinuteOfInterval,
  endOfDay,
  format,
  isBefore,
  isToday,
  startOfDay,
} from 'date-fns';

export default function useAvailableTimes(selectedDate: Date | null) {
  return useMemo(() => {
    if (!selectedDate) return [];

    const now = new Date();
    const intervals = eachMinuteOfInterval(
      { start: startOfDay(selectedDate), end: endOfDay(selectedDate) },
      { step: 15 },
    );

    const available = isToday(selectedDate)
      ? intervals.filter((t) => !isBefore(t, now))
      : intervals;

    return available.map((t) => format(t, 'h:mm a'));
  }, [selectedDate]);
}
