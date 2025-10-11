"use client";

import ConfirmButton from "@/components/ConfirmButton/ConfirmButton";
import DateSlider from "@/components/DateSlider/DateSlider";
import Hero from "@/components/Hero/Hero";
import Info from "@/components/Info/Info";
import PanelWrapper from "@/components/PanelWrapper/PanelWrapper";
import TimeSlider from "@/components/TimeSlider/TimeSlider";
import { addDays, eachMinuteOfInterval, endOfDay, format, isBefore, isToday, parse, startOfDay } from "date-fns";
import { useMemo, useState } from "react";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const today = new Date();
  const days = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        date: addDays(today, i),
      })),
    [today]
  );

  // const months = useMemo(() => {
  //   const grouped = days.reduce((acc, day) => {
  //     const monthKey = format(day.date, "LLL");
  //     const existing = acc.find((m) => m.month === monthKey);

  //     if (existing) {
  //       existing.days.push(day);
  //     } else {
  //       acc.push({ month: monthKey, days: [day] });
  //     }

  //     return acc;
  //   }, [] as { month: string; days: { date: Date }[] }[]);

  //   return grouped;
  // }, [days]);

  const times = useMemo(() => {
    if (!selectedDate) return [];
  
    const now = new Date();

    const intervals = eachMinuteOfInterval(
      { start: startOfDay(selectedDate), end: endOfDay(selectedDate) },
      { step: 15 }
    );

    const available = isToday(selectedDate)
      ? intervals.filter((t) => !isBefore(t, now))
      : intervals;

    return available.map((t) => format(t, "h:mm a"));
  }, [selectedDate])

  const isConfirmDisabled = !selectedDate || !selectedTime;

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    const dateTimeString = `${format(selectedDate, "yyyy-MM-dd")} ${selectedTime}`;
    const dateTime = parse(dateTimeString, "yyyy-MM-dd h:mm a", new Date());
    const timestamp = Math.floor(dateTime.getTime() / 1000);
    console.log({ timestamp });
  };

  return (
    <>
      <Hero />
      <PanelWrapper>
        <Info />
        <DateSlider 
          days={days}
          onSelectDate={setSelectedDate}
          selectedDate={selectedDate} 
        />
        {selectedDate && (
          <TimeSlider 
            times={times} 
            onSelectTime={setSelectedTime}
            selectedTime={selectedTime}
          />
        )}
        <ConfirmButton 
          disabled={isConfirmDisabled} 
          onClick={handleConfirm}
        />
      </PanelWrapper>
    </>
  )
}
