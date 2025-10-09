"use client";
import React, { useState } from 'react'
import Slider from '../Slider/Slider';
import styles from './TimeSlider.module.css'

export default function TimeSlider({ times }: { times: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Slider
        items={times}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
        renderItem={(time, isActive) => (
            <div 
                className={`${styles.item} ${isActive ? styles.active : ''}`}
                data-text={time}
            >
                {time}
            </div>
        )}
    />
  )
}