"use client";
import React, { useState } from 'react'
import Slider from '../Slider/Slider'
import styles from './DateSlider.module.css'
import { format } from 'date-fns';

interface DayItem {
  date: Date;
}

interface DateSliderProps {
  days: DayItem[];
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

export default function DateSlider({ 
  days,
  selectedDate,
  onSelectDate 
}: DateSliderProps) {
  const activeIndex = selectedDate 
    ? days.findIndex(
        (d) => d.date.toDateString() === selectedDate.toDateString()
      )
    : -1;

  return (
    <Slider 
        items={days}
        activeIndex={activeIndex}
        onChange={(index) => onSelectDate(days[index].date)}
        renderItem={(day, isActive) => {
            const dayNumber = format(day.date, "d")
            const weekdayName = format(day.date, "EEE");

            return (
                <div
                    className={`${styles.item} ${isActive ? styles.active : ''}`}
                >
                    <span>{weekdayName}</span>
                    <span>{dayNumber}</span>
                </div>
            );
        }}
    />
  )
}