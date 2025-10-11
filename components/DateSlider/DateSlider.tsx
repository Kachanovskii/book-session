"use client";
import React, { useMemo } from 'react'
import Slider from '../Slider/Slider'
import styles from './DateSlider.module.css'
import { format } from 'date-fns';

interface DayItem {
  date: Date;
}

interface MonthSection {
  month: string;
  days: DayItem[];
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
    const monthSections = useMemo(() => {
      return days.reduce<MonthSection[]>((acc, day) => {
        const monthName = format(day.date, "MMM");
        const section = acc.find((s) => s.month === monthName);
        if (section) {
          section.days.push(day);
        } else {
          acc.push({ month: monthName, days: [day] });
        }
        return acc;
      }, []);
    }, [days]);

  return (
    <Slider className={styles.dateSlider}>
      {monthSections.map((section) => (
        <div key={section.month} className={styles.monthSection}>
          <div className={styles.monthHeader}>{section.month}</div>
          <div className={styles.days}>
            {section.days.map((day) => {
              const isActiveDay =
                selectedDate &&
                day.date.toDateString() === selectedDate.toDateString();
              return (
                <div
                  key={day.date.toISOString()}
                  className={`${styles.item} ${isActiveDay ? styles.active : ""}`}
                  onClick={() => onSelectDate(day.date)}
                >
                  <span>{format(day.date, "EEE")}</span>
                  <span>{format(day.date, "d")}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </ Slider>
  )
}