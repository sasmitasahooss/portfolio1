// DecorativeCurve.jsx
import React from 'react';

const DecorativeCurve = ({ className, color = 'currentColor' }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 0 100 C 30 100, 70 0, 100 0"
      fill="none"
      stroke={color}
      strokeWidth="1"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export default DecorativeCurve;
