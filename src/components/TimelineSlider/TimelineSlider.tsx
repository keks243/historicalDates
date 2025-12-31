import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { gsap } from "gsap";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "./TimelineSlider.module.scss";
import { Pagination } from "swiper/modules";

export interface TimelineEvent {
  id: number;
  year: number;
  description: string;
}

export interface TimelineSliderProps {
  timelineSegments: TimelineEvent[];
}

const TimelineSlider: React.FC<TimelineSliderProps> = ({
  timelineSegments,
}) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const prevTimelineSegments = useRef<TimelineEvent[]>(timelineSegments);
  const [displaySegments, setDisplaySegments] =
    useState<TimelineEvent[]>(timelineSegments);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const animateTransition = async () => {
      if (!containerRef.current) return;

      setIsAnimating(true);

      await gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });

      setDisplaySegments(timelineSegments);

      if (
        swiperRef.current &&
        JSON.stringify(prevTimelineSegments.current) !==
          JSON.stringify(timelineSegments)
      ) {
        setTimeout(() => {
          if (swiperRef.current) {
            swiperRef.current.slideTo(0);
            setIsBeginning(true);
            setActiveIndex(0);
            // Обновляем логику определения isEnd с учетом адаптивности
            const slidesPerView = window.innerWidth <= 480 ? 2 : 3;
            setIsEnd(timelineSegments.length <= slidesPerView);
          }
        }, 0);
      }

      prevTimelineSegments.current = timelineSegments;

      await gsap.to(containerRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });

      setIsAnimating(false);
    };

    if (
      JSON.stringify(prevTimelineSegments.current) !==
      JSON.stringify(timelineSegments)
    ) {
      animateTransition();
    } else if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [timelineSegments]);

  const handlePrev = () => {
    if (swiperRef.current && !isAnimating) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current && !isAnimating) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <div ref={containerRef} className={styles.sliderContainer}>
      {/* Пагинация для мобильных устройств */}
      <div className={styles.paginationContainer}>
        <div className={styles.paginationWrapper}>
          <button
            className={`${styles.navButton} ${
              isBeginning || isAnimating ? styles.disabled : ""
            }`}
            style={{ transform: "rotate(180deg)" }}
            onClick={handlePrev}
            disabled={isBeginning || isAnimating}
          >
            <svg
              width="8"
              height="12"
              viewBox="0 0 8 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.707092 0.707093L5.70709 5.70709L0.707093 10.7071"
                stroke="#3877EE"
                strokeWidth="2"
              />
            </svg>
          </button>

          <Swiper
            modules={[Pagination]}
            slidesPerView={3}
            spaceBetween={30}
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              480: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            pagination={{
              clickable: true,
              el: `.${styles.pagination}`,
              bulletClass: styles.paginationBullet,
              bulletActiveClass: styles.paginationBulletActive,
            }}
            className={styles.swiper}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
              setActiveIndex(swiper.activeIndex);
            }}
            onResize={(swiper) => {
              const slidesPerView = window.innerWidth <= 480 ? 2 : 3;
              setIsEnd(timelineSegments.length <= slidesPerView);
            }}
          >
            {displaySegments.map((event) => (
              <SwiperSlide key={event.id} className={styles.slide}>
                <div className={styles.eventCard}>
                  <div className={styles.eventYear}>{event.year}</div>
                  <div className={styles.eventDescription}>
                    {event.description}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className={`${styles.navButton} ${
              isEnd || isAnimating ? styles.disabled : ""
            }`}
            onClick={handleNext}
            disabled={isEnd || isAnimating}
          >
            <svg
              width="8"
              height="12"
              viewBox="0 0 8 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.707092 0.707093L5.70709 5.70709L0.707093 10.7071"
                stroke="#3877EE"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>

        <div className={styles.pagination}></div>
      </div>
    </div>
  );
};

export default TimelineSlider;
