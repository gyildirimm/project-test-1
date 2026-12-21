"use client";

import { addDays, fromDateKey, todayKey, weekOf, weekdayName } from "@/lib/dates";
import styles from "./todo.module.css";

interface Props {
  selected: string;
  today: string;
  onSelect: (date: string) => void;
}

export default function DayPicker({ selected, today, onSelect }: Props) {
  const days = weekOf(selected);
  const long = fromDateKey(selected).toLocaleDateString(undefined, {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <section aria-label="Choose day" className={styles.picker}>
      <h2 className={styles.dayTitle} aria-live="polite">
        {weekdayName(selected)}, {long}
        {selected === today && <span className={styles.badge}>Today</span>}
      </h2>

      <div className={styles.pickerControls}>
        <button type="button" onClick={() => onSelect(addDays(selected, -7))} aria-label="Previous week">‹ Week</button>
        <button type="button" onClick={() => onSelect(todayKey())}>Today</button>
        <button type="button" onClick={() => onSelect(addDays(selected, 7))} aria-label="Next week">Week ›</button>
        <label className={styles.dateLabel}>
          <span className="sr-only">Pick a date</span>
          <input
            type="date"
            value={selected}
            onChange={(e) => e.target.value && onSelect(e.target.value)}
          />
        </label>
      </div>

      <ul className={styles.week}>
        {days.map((d) => (
          <li key={d}>
            <button
              type="button"
              className={styles.weekDay}
              aria-pressed={d === selected}
              aria-label={`${weekdayName(d)} ${fromDateKey(d).getDate()}${d === today ? " (today)" : ""}`}
              data-today={d === today}
              onClick={() => onSelect(d)}
            >
              <span>{weekdayName(d, true)}</span>
              <strong>{fromDateKey(d).getDate()}</strong>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
