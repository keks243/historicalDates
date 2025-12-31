import React from "react";
import styles from "./Controls.module.scss";

interface ControlsProps {
  onPrev: () => void;
  onNext: () => void;
  activeIndex: number;
  numberslength: number;
}

const Controls: React.FC<ControlsProps> = ({
  onPrev,
  onNext,
  activeIndex,
  numberslength,
}) => {
  return (
    <div className={styles.controls}>
      <span className={styles.counter}>
        {activeIndex}/{numberslength}
      </span>
      <div className={styles.buttons}>
        <button
          className={styles.arrowButton}
          onClick={onPrev}
          aria-label="Предыдущий"
        >
          <svg
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>

        <button
          className={styles.arrowButton}
          onClick={onNext}
          aria-label="Следующий"
        >
          <svg
            width="9"
            height="14"
            viewBox="0 0 9 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071"
              stroke="#42567A"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Controls;
