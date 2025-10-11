"use client";
import React, { useEffect, useRef, useState } from 'react';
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
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const [hasOverflow, setHasOverflow] = useState(false);

    const updateScrollButtons = () => {
        const el = containerRef.current;
        if (!el) return;

        const overflow = el.scrollWidth > el.clientWidth;
        setHasOverflow(overflow);

        setCanScrollLeft(overflow && el.scrollLeft > 0);
        setCanScrollRight(overflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    };

    const scrollBy = (direction: "left" | "right") => {
        const el = containerRef.current;
        if (!el) return;
        const scrollAmount = el.clientWidth * scrollStep;
        el.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        updateScrollButtons();

        const handleScroll = () => updateScrollButtons();
        const handleResize = () => updateScrollButtons();

        el.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            el.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [items, children]);

  return (
    <div className={`${className} ${styles.slider}`}>
        <div>
            <button 
                type="button"
                onClick={() => scrollBy("left")}
                className={`${styles.arrow} ${styles.arrowLeft} ${!hasOverflow ? styles.hidden : ''}`}
                aria-label="Scroll left"
                disabled={!canScrollLeft}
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
                className={`${styles.arrow} ${styles.arrowRight} ${!hasOverflow ? styles.hidden : ''}`}
                aria-label="Scroll right"
                disabled={!canScrollRight}
            >
                <Arrow />
            </button>
        </div>
    </div>
  )
}