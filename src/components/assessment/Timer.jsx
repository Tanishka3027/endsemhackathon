import React, { useEffect, useState } from "react";

export default function Timer({ seconds = 0, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [isRunning, setIsRunning] = useState(true);

  // reset when new assessment starts
  useEffect(() => {
    setTimeLeft(seconds);
    setIsRunning(true);
  }, [seconds]);

  // countdown effect
  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      onTimeUp && onTimeUp();
      return;
    }
    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, onTimeUp]);

  // format mm:ss
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  // percentage and color change
  const percent = Math.max(0, (timeLeft / seconds) * 100);
  let color = "#28a745"; // green
  if (percent < 40) color = "#ffc107"; // yellow
  if (percent < 20) color = "#dc3545"; // red

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div style={styles.wrapper}>
      {/* SVG Circular Timer */}
      <svg width="120" height="120" style={styles.svg}>
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke="#e9ecef"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.5s linear, stroke 0.5s" }}
        />
      </svg>

      {/* Time Display */}
      <div style={styles.timeContainer}>
        <h2 style={{ ...styles.timeText, color }}>{mm}:{ss}</h2>
        <p style={styles.label}>Time Remaining</p>
      </div>

      {/* Control Buttons (optional, can remove if you want auto only) */}
      <div style={styles.controls}>
        <button
          onClick={() => setIsRunning((r) => !r)}
          style={{
            ...styles.button,
            backgroundColor: isRunning ? "#ffc107" : "#28a745",
          }}
        >
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button
          onClick={() => {
            setTimeLeft(seconds);
            setIsRunning(true);
          }}
          style={{ ...styles.button, backgroundColor: "#0d6efd" }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

// ===================== INLINE CSS =====================
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "linear-gradient(145deg, #ffffff, #f8f9fa)",
    border: "1px solid #e9ecef",
    borderRadius: "16px",
    padding: "20px",
    width: "fit-content",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },
  svg: {
    transform: "rotate(-90deg)",
    marginBottom: "10px",
  },
  timeContainer: {
    textAlign: "center",
    marginTop: "-130px",
    marginBottom: "20px",
  },
  timeText: {
    fontSize: "2rem",
    fontWeight: "700",
    letterSpacing: "1px",
  },
  label: {
    color: "#6c757d",
    fontSize: "0.9rem",
  },
  controls: {
    display: "flex",
    gap: "10px",
  },
  button: {
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
};
