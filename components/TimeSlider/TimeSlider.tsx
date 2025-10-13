'use client';

import React, { useMemo } from 'react';
import { TimeSliderProps } from '@/types';
import Slider from '../Slider/Slider';
import styles from './TimeSlider.module.css';

export default function TimeSlider({
  times,
  selectedTime,
  onSelectTime,
}: TimeSliderProps) {
  const activeIndex = useMemo(
    () => (selectedTime ? times.findIndex((t) => t === selectedTime) : -1),
    [times, selectedTime],
  );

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
      scrollStep={0.6}
    />
  );
}
