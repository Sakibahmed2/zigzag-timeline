const HourglassIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    width="40"
    height="40"
  >
    <path
      d="M20 8h24v12c0 6-6 12-12 12S20 26 20 20V8z"
      fill="currentColor"
      opacity="0.3"
    />
    <path
      d="M20 56h24V44c0-6-6-12-12-12s-12 6-12 12v12z"
      fill="currentColor"
      opacity="0.2"
    />
    <rect x="18" y="6" width="28" height="4" rx="1" fill="currentColor" />
    <rect x="18" y="54" width="28" height="4" rx="1" fill="currentColor" />
    <path
      d="M22 10v10c0 5 4.5 10 10 10s10-5 10-10V10"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M22 54V44c0-5 4.5-10 10-10s10 5 10 10v10"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
    />
    <circle cx="32" cy="48" r="3" fill="currentColor" />
  </svg>
);

export default HourglassIcon;
