"use client";
import React, { useState } from 'react'
import Slider from '../Slider/Slider'
import styles from './DateSlider.module.css'

interface DayItem {
  date: string;
}

export default function DateSlider({ days }: { days: DayItem[] }) {
    const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Slider 
        items={days}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
        renderItem={(day, isActive) => {
            const dayNumber = day.date.toLocaleDateString('en-US', { day: '2-digit' });
            const weekdayName = day.date.toLocaleDateString('en-US', { weekday: 'short' });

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