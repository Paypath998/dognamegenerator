type PawMarkProps = {
  className?: string;
};

export function PawMark({ className }: PawMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 32 32"
    >
      <ellipse cx="16" cy="21" rx="7.5" ry="6" />
      <ellipse cx="7.8" cy="13.2" rx="3.1" ry="4.1" transform="rotate(-22 7.8 13.2)" />
      <ellipse cx="14.4" cy="8.5" rx="3" ry="4.2" transform="rotate(-7 14.4 8.5)" />
      <ellipse cx="21.4" cy="9.3" rx="3" ry="4.2" transform="rotate(10 21.4 9.3)" />
      <ellipse cx="26" cy="14.5" rx="3" ry="4" transform="rotate(24 26 14.5)" />
    </svg>
  );
}
