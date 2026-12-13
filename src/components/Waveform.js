import React from 'react';
import styles from './Waveform.module.css';

// Bar heights (0–1) of a stylised audio track.
const HEIGHTS = [
  0.35, 0.5, 0.8, 0.45, 0.6, 0.4, 0.55, 0.4, 0.5, 0.35, 0.9, 0.95, 0.6, 0.4,
  0.45, 0.55, 0.7, 0.5, 0.85, 1, 0.75, 0.5,
  0.35, 0.45, 0.9, 0.55, 0.4,
  0.5, 0.95, 1, 0.7, 0.6, 0.85, 0.45,
  0.35, 0.5, 0.4, 0.55, 0.75, 0.95,
];

// Segments in orange: the moments a summary keeps from the video.
const HIGHLIGHTS = [[14, 21], [27, 33]];

const isHighlighted = (i) => HIGHLIGHTS.some(([start, end]) => i >= start && i <= end);

export default function Waveform() {
  return (
    <div className={styles.wave} aria-hidden="true">
      {HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`${styles.bar} ${isHighlighted(i) ? styles.highlight : ''}`}
          style={{'--h': h, '--i': i}}
        />
      ))}
    </div>
  );
}
