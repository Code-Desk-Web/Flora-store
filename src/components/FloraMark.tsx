interface FloraMarkProps {
  className?: string;
}

export function FloraMark({ className = 'w-7 h-7' }: FloraMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="17" fill="#FFF9FB" stroke="#F8C8DC" strokeWidth="1.2" />
      <g transform="translate(18 18)">
        <ellipse cx="0" cy="-7" rx="3.4" ry="5.6" fill="#F8C8DC" />
        <ellipse cx="0" cy="-7" rx="3.4" ry="5.6" fill="#FADADD" transform="rotate(72)" />
        <ellipse cx="0" cy="-7" rx="3.4" ry="5.6" fill="#F8C8DC" transform="rotate(144)" />
        <ellipse cx="0" cy="-7" rx="3.4" ry="5.6" fill="#FADADD" transform="rotate(216)" />
        <ellipse cx="0" cy="-7" rx="3.4" ry="5.6" fill="#F8C8DC" transform="rotate(288)" />
        <path
          d="M0 -4.8C1.2 -4.8 2.2 -3.4 0 -1.1C-2.2 -3.4 -1.2 -4.8 0 -4.8Z"
          fill="#C2185B"
          opacity="0.88"
        />
        <path
          d="M0 -4.8C1.2 -4.8 2.2 -3.4 0 -1.1C-2.2 -3.4 -1.2 -4.8 0 -4.8Z"
          fill="#C2185B"
          opacity="0.88"
          transform="rotate(72)"
        />
        <path
          d="M0 -4.8C1.2 -4.8 2.2 -3.4 0 -1.1C-2.2 -3.4 -1.2 -4.8 0 -4.8Z"
          fill="#C2185B"
          opacity="0.88"
          transform="rotate(144)"
        />
        <path
          d="M0 -4.8C1.2 -4.8 2.2 -3.4 0 -1.1C-2.2 -3.4 -1.2 -4.8 0 -4.8Z"
          fill="#C2185B"
          opacity="0.88"
          transform="rotate(216)"
        />
        <path
          d="M0 -4.8C1.2 -4.8 2.2 -3.4 0 -1.1C-2.2 -3.4 -1.2 -4.8 0 -4.8Z"
          fill="#C2185B"
          opacity="0.88"
          transform="rotate(288)"
        />
        <circle cx="0" cy="0" r="2.2" fill="#AD1457" />
      </g>
    </svg>
  );
}
