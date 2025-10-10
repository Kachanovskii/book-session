"use client";
import React, { useState } from 'react'
import Slider from '../Slider/Slider';
import styles from './TimeSlider.module.css'

interface TimeSliderProps {
  times: string[];
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export default function TimeSlider({ 
  times,
  selectedTime,
  onSelectTime, 
}: TimeSliderProps) {
  const activeIndex = selectedTime
    ? times.findIndex((t) => t === selectedTime)
    : -1;

  return (
    <Slider
        items={times}
        activeIndex={activeIndex}
        onChange={(index) => onSelectTime(times[index])}
        renderItem={(time, isActive) => (
            <div className={`${styles.item} ${isActive ? styles.active : ''}`}>
              {time}
            </div>
        )}
    />
  )
}