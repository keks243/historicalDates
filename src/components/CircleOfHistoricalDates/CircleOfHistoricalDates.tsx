import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./CircleOfHistoricalDates.module.scss";
import Controls from "../Controls/Controls";
import AnimatedDateRange from "../AnimatedDateRange/AnimatedDateRange";
import { timelineSegments } from "./historicalPeriods";
import TimelineSlider from "../TimelineSlider/TimelineSlider";

export default function CircleOfHistoricalDates() {
  const angleStep = 360 / timelineSegments.length;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [rotationAngle, setRotationAngle] = useState<number>(angleStep / 2);
  const [delayedActiveIndex, setDelayedActiveIndex] = useState<number>(0);
  const [isTitleAnimating, setIsTitleAnimating] = useState<boolean>(false);
  const titleRefs = useRef<Record<number, HTMLSpanElement>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedActiveIndex(activeIndex);
    }, 400);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === delayedActiveIndex) return;

    setIsTitleAnimating(true);

    const animationTimeline = gsap.timeline({
      onComplete: () => {
        setIsTitleAnimating(false);
      },
    });

    const oldTitleRef = titleRefs.current[delayedActiveIndex];
    if (oldTitleRef) {
      animationTimeline.to(oldTitleRef, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => {
          const newTitleRef = titleRefs.current[activeIndex];
          if (newTitleRef) {
            animationTimeline.to(
              newTitleRef,
              {
                opacity: 1,
                duration: 0.3,
                ease: "power2.in",
                delay: 0.1,
              },
              "+=0.1"
            );
          }
        },
      });
    }

    return () => {
      animationTimeline.kill();
    };
  }, [activeIndex, delayedActiveIndex]);

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % timelineSegments.length;
    setRotationAngle((prev) => prev - angleStep);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex =
      (activeIndex - 1 + timelineSegments.length) % timelineSegments.length;
    setRotationAngle((prev) => prev + angleStep);
    setActiveIndex(prevIndex);
  };

  const handleNumberClick = (clickedIndex: number) => {
    if (clickedIndex === activeIndex) return;

    const diff = clickedIndex - activeIndex;
    let shortestDiff = diff;
    if (shortestDiff > timelineSegments.length / 2) {
      shortestDiff -= timelineSegments.length;
    } else if (shortestDiff < -timelineSegments.length / 2) {
      shortestDiff += timelineSegments.length;
    }

    setRotationAngle((prev) => prev - shortestDiff * angleStep);
    setActiveIndex(clickedIndex);
  };

  return (
    <main className={styles.circleContainer}>
      <div className={styles.titleContainer}>
        <p>Исторические даты</p>
      </div>
      <div
        className={styles.circle}
        style={{
          transform: `rotate(${rotationAngle}deg)`,
          transition: "transform 0.8s ease-in-out",
        }}
      >
        {timelineSegments.map((element) => {
          const angle = element.id * angleStep;
          const x = 50 + 50 * Math.cos((angle - 90) * (Math.PI / 180));
          const y = 50 + 50 * Math.sin((angle - 90) * (Math.PI / 180));

          const isActive = element.id === delayedActiveIndex;
          const isBecomingActive =
            element.id === activeIndex && activeIndex !== delayedActiveIndex;

          return (
            <div
              key={element.id}
              className={`${styles.numberWrapper} ${
                isActive ? styles.active : styles.inactive
              }`}
              style={{
                top: `${y}%`,
                left: `${x}%`,
                transform: `translate(-50%, -50%) rotate(${-rotationAngle}deg)`,
                transition: "transform 0.8s ease-in-out",
              }}
              onClick={() => handleNumberClick(element.id)}
            >
              <div className={styles.number}>
                <span className={styles.numberContent}>{element.id + 1}</span>
              </div>
              <span
                ref={(el) => {
                  if (el) {
                    titleRefs.current[element.id] = el;
                    if (element.id === delayedActiveIndex) {
                      gsap.set(el, { opacity: 1 });
                    } else {
                      gsap.set(el, { opacity: 0 });
                    }
                  } else if (titleRefs.current[element.id]) {
                    delete titleRefs.current[element.id];
                  }
                }}
                className={styles.informationTitle}
                style={{
                  display: isActive || isBecomingActive ? "block" : "none",
                  opacity: isTitleAnimating && isBecomingActive ? 0 : undefined,
                }}
              >
                {timelineSegments[delayedActiveIndex].title}
              </span>
            </div>
          );
        })}
      </div>

      <AnimatedDateRange
        startYear={timelineSegments[activeIndex].startYear}
        endYear={timelineSegments[activeIndex].endYear}
      />
      <Controls
        numberslength={timelineSegments.length}
        activeIndex={activeIndex + 1}
        onPrev={handlePrev}
        onNext={handleNext}
      />
      <TimelineSlider timelineSegments={timelineSegments[activeIndex].events} />
    </main>
  );
}
