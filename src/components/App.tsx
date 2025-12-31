import React, { useState } from "react";
import styles from "./App.module.scss";
import CircleOfHistoricalDates from "./CircleOfHistoricalDates/CircleOfHistoricalDates";

const App: React.FC = () => {
  return (
    <main className={styles.App}>
      <div className={styles.gridContainer}>
        <CircleOfHistoricalDates />
      </div>
    </main>
  );
};

export default App;
