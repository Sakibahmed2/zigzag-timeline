const HandWaveIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    width="40"
    height="40"
  >
    <path
      d="M16 48c0 4 2 8 8 8h16c6 0 10-4 10-10V28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      opacity="0.3"
    />
    <path
      d="M32 12c-2 0-4 2-4 4v20M24 16c-2 0-4 2-4 4v16M40 20c-2 0-4 2-4 4v12M48 24c-2 0-4 2-4 4v8"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <ellipse cx="28" cy="54" rx="12" ry="3" fill="currentColor" opacity="0.2" />
    <path
      d="M20 48c-4 0-6-2-6-6v-8c0-2 2-4 4-4s4 2 4 4v8"
      fill="currentColor"
      opacity="0.3"
    />
    <path
      d="M14 56h36"
      stroke="#4da6ff"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M18 52c2 2 6 4 10 4"
      stroke="#4da6ff"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export default HandWaveIcon;
