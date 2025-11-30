import React, { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { FaHourglassHalf, FaCheckCircle } from "react-icons/fa";

export default function Loader({
  size = "md",
  message = "Loading...",
  variant = "primary",
  overlay = false,
  type = "border", // 'border', 'grow', or 'dots'
  completed = false,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Smooth fade-in
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const getSize = () => {
    switch (size) {
      case "sm":
        return "1.5rem";
      case "lg":
        return "4rem";
      default:
        return "2.5rem";
    }
  };

  return (
    <div style={overlay ? styles.overlayContainer : styles.container}>
      <div
        style={{
          ...styles.loaderWrapper,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(10px)",
        }}
      >
        {!completed ? (
          <>
            {type === "dots" ? (
              <div style={styles.dotsWrapper}>
                <div style={{ ...styles.dot, backgroundColor: colors[variant] }}></div>
                <div style={{ ...styles.dot, backgroundColor: colors[variant] }}></div>
                <div style={{ ...styles.dot, backgroundColor: colors[variant] }}></div>
              </div>
            ) : (
              <Spinner
                animation={type}
                role="status"
                variant={variant}
                style={{
                  width: getSize(),
                  height: getSize(),
                  borderWidth: "0.25rem",
                  color: colors[variant],
                }}
              />
            )}
            {message && <div style={styles.message}>{message}</div>}
          </>
        ) : (
          <>
            <FaCheckCircle style={styles.successIcon} />
            <div style={styles.doneMessage}>Completed Successfully!</div>
          </>
        )}
      </div>
    </div>
  );
}

// 🎨 COLORS (Bootstrap-like)
const colors = {
  primary: "#0d6efd",
  secondary: "#6c757d",
  success: "#198754",
  danger: "#dc3545",
  warning: "#ffc107",
  info: "#0dcaf0",
};

// 💅 INLINE CSS
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    transition: "all 0.3s ease-in-out",
  },
  overlayContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
    backdropFilter: "blur(4px)",
  },
  loaderWrapper: {
    textAlign: "center",
    transition: "opacity 0.5s ease, transform 0.4s ease",
  },
  message: {
    marginTop: "12px",
    color: "#6c757d",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  doneMessage: {
    color: "#198754",
    fontWeight: "600",
    fontSize: "1rem",
    marginTop: "10px",
  },
  successIcon: {
    fontSize: "2.5rem",
    color: "#198754",
    marginBottom: "8px",
  },
  dotsWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "6px",
    animation: "pulse 1.5s infinite ease-in-out",
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    animation: "bounce 1.2s infinite ease-in-out",
  },
};
