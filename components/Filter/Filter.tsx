"use client";

import styles from "./Filter.module.css";

interface FilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function Filter({
  value,
  onChange,
}: FilterProps) {
  return (
    <div className={styles.container}>
      <span>Filtrer par :</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option>Tous</option>
        <option>Disponible</option>
        <option>Emprunté</option>
      </select>
    </div>
  );
}