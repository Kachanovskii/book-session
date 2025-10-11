"use client";
import React, { useRef } from 'react';
import styles from "./Slider.module.css";
import Arrow from '../icons/Arrow'

interface HorizontalSliderProps<T> {
 items?: T[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  renderItem?: (item: T, isActive: boolean, index: number) => React.ReactNode;
  className?: string;
  scrollStep?: number; 
  children?: React.ReactNode;
}

export default function Slider<T>({
  items,
  activeIndex,
  onChange,
  renderItem,
  children,
  scrollStep = 0.6,
  className = "",
}: HorizontalSliderProps<T>) {
    const containerRef = useRef<HTMLDivElement>(null);

    const scrollBy = (direction: "left" | "right") => {
        const el = containerRef.current;
        if (!el) return;
        const scrollAmount = el.clientWidth * 0.6;
        el.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

  return (
    <div className={`${styles.slider}`}>
        <div>
            <button 
                type="button"
                onClick={() => scrollBy("left")}
                className={`${styles.arrow} ${styles.arrowLeft}`}
                aria-label="Scroll left"
                disabled
            >
                <Arrow direction="left" />
            </button>
            <div ref={containerRef} className={styles.track}>
                {children
                    ? children
                    : items?.map((item, idx) => (
                        <div key={idx} onClick={() => onChange?.(idx)}>
                        {renderItem!(item, activeIndex === idx, idx)}
                        </div>
                ))}
            </div>
            <button 
                type="button"
                onClick={() => scrollBy("right")}
                className={`${styles.arrow} ${styles.arrowRight}`}
                aria-label="Scroll right"
            >
                <Arrow />
            </button>
        </div>
    </div>
  )
}