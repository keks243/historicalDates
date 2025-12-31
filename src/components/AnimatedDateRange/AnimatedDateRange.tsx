import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./AnimatedDateRange.module.scss";

interface AnimatedDatesProps {
  startYear: number;
  endYear: number;
  onYearChange?: (start: number, end: number) => void;
}

const AnimatedDateRange: React.FC<AnimatedDatesProps> = ({
  startYear,
  endYear,
  onYearChange,
}) => {
  const [currentStart, setCurrentStart] = useState(startYear);
  const [currentEnd, setCurrentEnd] = useState(endYear);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  const animateYearChangeCompact = (newStart: number, newEnd: number) => {
    if (isAnimatingRef.current || !startRef.current || !endRef.current) return;

    isAnimatingRef.current = true;

    const startObj = { value: currentStart };
    const endObj = { value: currentEnd };

    gsap
      .timeline({
        onComplete: () => {
          setCurrentStart(newStart);
          setCurrentEnd(newEnd);
          isAnimatingRef.current = false;
          onYearChange?.(newStart, newEnd);
        },
      })
      .to(startObj, {
        value: newStart,
        duration: 0.5,
        ease: "power2.out",
        onUpdate: () => {
          startRef.current!.textContent = Math.floor(startObj.value).toString();
        },
      })
      .to(
        endObj,
        {
          value: newEnd,
          duration: 0.5,
          ease: "power2.out",
          onUpdate: () => {
            endRef.current!.textContent = Math.floor(endObj.value).toString();
          },
        },
        "-=0.6"
      );
  };

  useEffect(() => {
    if (
      (startYear !== currentStart || endYear !== currentEnd) &&
      !isAnimatingRef.current
    ) {
      animateYearChangeCompact(startYear, endYear);
    }
  }, [startYear, endYear]);

  useEffect(() => {
    return () => {
      gsap.killTweensOf(startRef.current);
      gsap.killTweensOf(endRef.current);
    };
  }, []);

  return (
    <div className={styles.datesContainer}>
      <div className={styles.dateWrapper}>
        <div
          ref={startRef}
          className={`${styles.date} ${styles.startDate}`}
          data-year={currentStart}
        >
          {currentStart}
        </div>
      </div>

      <div className={styles.dateWrapper}>
        <div
          ref={endRef}
          className={`${styles.date} ${styles.endDate}`}
          data-year={currentEnd}
        >
          {currentEnd}
        </div>
      </div>
    </div>
  );
};

export default AnimatedDateRange;
