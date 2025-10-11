"use client";

import { useState } from "react";
import Image from "next/image";
import { format, parse } from "date-fns";
import DateSlider from "../DateSlider/DateSlider";
import TimeSlider from "../TimeSlider/TimeSlider";
import { useAvailableTimes } from "@/hooks/useAvailableTimes";
import { useAvailableDays } from "@/hooks/useAvailableDays";
import styles from "./Booking.module.css";

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const days = useAvailableDays();
  const times = useAvailableTimes(selectedDate);

  const isConfirmDisabled = !selectedDate || !selectedTime;

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    const dateTimeString = `${format(selectedDate, "yyyy-MM-dd")} ${selectedTime}`;
    const dateTime = parse(dateTimeString, "yyyy-MM-dd h:mm a", new Date());
    const timestamp = Math.floor(dateTime.getTime() / 1000);
    console.log({ timestamp });
  };
  
  return (
    <div className={styles.booking}>
       <div className={styles.info}>
          <Image
            src="/images/avatar.png"
            alt="Avatar"
            width={120}
            height={120}
          />
          <div>
            <h3>Book a Session</h3>
            <p>Choose a date and time that is convenient for you to e-meet your stylist</p>
          </div>
        </div>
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
      <button
        className={styles.button}
        onClick={handleConfirm}
        disabled={isConfirmDisabled}
      >
        Confirm
      </button>
    </div>
  )
}