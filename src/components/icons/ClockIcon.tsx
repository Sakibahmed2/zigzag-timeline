const ClockIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    width="40"
    height="40"
  >
    <circle cx="32" cy="32" r="24" fill="currentColor" opacity="0.2" />
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="3" fill="none" />
    <path
      d="M32 18v16l10 6"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M28 8l4-4 4 4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <line x1="32" y1="4" x2="32" y2="10" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default ClockIcon;
