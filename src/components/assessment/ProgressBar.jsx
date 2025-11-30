import React from "react";
import PropTypes from "prop-types";
import { ProgressBar as BSProgress, Tooltip, OverlayTrigger } from "react-bootstrap";

/**
 * Enhanced ProgressBar for assessments
 *
 * Props:
 *  - current (number)        : current step / progress (0..total)
 *  - total (number)          : total steps/questions
 *  - showLabel (bool|string) : true -> percent label, "fraction" -> "3 / 10"
 *  - variant (string)        : bootstrap variant (primary, success, info, warning, danger)
 *  - animated (bool)         : animate progress
 *  - striped (bool)          : show stripes
 *  - showSteps (bool)        : render clickable step indicators under the bar
 *  - onStepClick (fn)        : optional callback when step dot clicked (index 0-based)
 *  - size ("sm"|"md"|"lg")   : control vertical size
 *  - showRemaining (bool)    : show "X of Y" text
 */
export default function ProgressBar({
  current = 0,
  total = 1,
  showLabel = true,
  variant = "primary",
  animated = false,
  striped = false,
  showSteps = false,
  onStepClick = null,
  size = "md",
  showRemaining = true,
}) {
  const safeTotal = Math.max(1, Number(total || 1));
  const safeCurrent = Math.max(0, Math.min(Number(current || 0), safeTotal));
  const percent = Math.round((safeCurrent / safeTotal) * 100);

  const heightMap = { sm: 8, md: 12, lg: 18 };
  const barHeight = heightMap[size] || heightMap.md;

  const labelContent =
    showLabel === "fraction"
      ? `${safeCurrent} / ${safeTotal}`
      : showLabel
      ? `${percent}%`
      : null;

  const stepDots = [];
  if (showSteps) {
    for (let i = 1; i <= safeTotal; i++) {
      const active = i <= safeCurrent;
      stepDots.push(
        <div
          key={i}
          role={onStepClick ? "button" : "presentation"}
          tabIndex={onStepClick ? 0 : -1}
          aria-label={`Go to question ${i}`}
          onClick={() => onStepClick && onStepClick(i - 1)}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && onStepClick) onStepClick(i - 1);
          }}
          style={{
            ...styles.dot,
            ...(active ? styles.dotActive : styles.dotInactive),
            ...(onStepClick ? styles.dotClickable : {}),
          }}
        />
      );
    }
  }

  return (
    <div style={styles.container}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <BSProgress
            now={percent}
            variant={variant}
            animated={animated}
            striped={striped}
            style={{ height: barHeight, borderRadius: 12, overflow: "hidden", boxShadow: "inset 0 -1px 0 rgba(0,0,0,0.08)" }}
            aria-label="Assessment progress"
            aria-valuemin={0}
            aria-valuemax={safeTotal}
            aria-valuenow={safeCurrent}
          >
            {labelContent && (
              <div style={styles.labelWrap}>
                <span style={styles.labelText}>{labelContent}</span>
              </div>
            )}
          </BSProgress>
        </div>

        {showRemaining && (
          <div style={styles.remaining}>
            <div style={styles.remainingNum}>{safeCurrent}</div>
            <div style={styles.remainingLabel}>of {safeTotal}</div>
          </div>
        )}
      </div>

      {showSteps && (
        <div style={styles.stepsContainer} aria-hidden={!onStepClick}>
          {stepDots}
        </div>
      )}
    </div>
  );
}

ProgressBar.propTypes = {
  current: PropTypes.number,
  total: PropTypes.number,
  showLabel: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  variant: PropTypes.string,
  animated: PropTypes.bool,
  striped: PropTypes.bool,
  showSteps: PropTypes.bool,
  onStepClick: PropTypes.func,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  showRemaining: PropTypes.bool,
};

// Inline styles
const styles = {
  container: {
    width: "100%",
    padding: "8px 6px",
    background: "transparent",
  },
  labelWrap: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
  labelText: {
    color: "#fff",
    fontSize: "0.85rem",
    fontWeight: 600,
    textShadow: "0 1px 2px rgba(0,0,0,0.25)",
  },
  remaining: {
    minWidth: 64,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 0,
  },
  remainingNum: {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#212529",
  },
  remainingLabel: {
    fontSize: "0.75rem",
    color: "#6c757d",
  },
  stepsContainer: {
    display: "flex",
    gap: 8,
    marginTop: 10,
    paddingLeft: 6,
    flexWrap: "wrap",
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    transition: "all 0.15s ease",
    boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
  },
  dotActive: {
    background: "linear-gradient(90deg,#0d6efd,#6610f2)",
    transform: "scale(1.05)",
    border: "1px solid rgba(0,0,0,0.06)",
  },
  dotInactive: {
    background: "#e9ecef",
    transform: "scale(1)",
    border: "1px solid #dee2e6",
  },
  dotClickable: {
    cursor: "pointer",
    outline: "none",
  },
};
