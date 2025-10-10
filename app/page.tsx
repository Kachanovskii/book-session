"use client";

import ConfirmButton from "@/components/ConfirmButton/ConfirmButton";
import DateSlider from "@/components/DateSlider/DateSlider";
import Hero from "@/components/Hero/Hero";
import Info from "@/components/Info/Info";
import PanelWrapper from "@/components/PanelWrapper/PanelWrapper";
import TimeSlider from "@/components/TimeSlider/TimeSlider";
import { addDays, format, isBefore, isToday, parse } from "date-fns";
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

  const times = useMemo(() => {
    if (!selectedDate) return [];

    const start = new Date(selectedDate);
    start.setHours(0, 0, 0, 0);

    const end = new Date(selectedDate);
    end.setHours(23, 59, 59, 999);

    const now = new Date();

    const result: string[] = [];

    for (let t = new Date(start); t <= end; t.setMinutes(t.getMinutes() + 15)) {
      if (isToday(selectedDate) && isBefore(t, now)) continue;

      result.push(format(t, "h:mm a"));
    }

    return result;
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
