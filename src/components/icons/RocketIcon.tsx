const RocketIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    width="40"
    height="40"
  >
    <ellipse cx="32" cy="54" rx="8" ry="4" fill="currentColor" opacity="0.3" />
    <path
      d="M32 8c-8 8-12 20-12 30h24c0-10-4-22-12-30z"
      fill="currentColor"
      opacity="0.2"
    />
    <path
      d="M32 8c-8 8-12 20-12 30h24c0-10-4-22-12-30z"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
    />
    <circle cx="32" cy="26" r="4" fill="currentColor" />
    <path
      d="M20 38l-6 8h6v-8zM44 38l6 8h-6v-8z"
      fill="currentColor"
      opacity="0.6"
    />
    <path
      d="M28 38v8c0 2 1.8 4 4 4s4-2 4-4v-8"
      fill="#ff6b35"
      stroke="#ff6b35"
      strokeWidth="1"
    />
  </svg>
);

export default RocketIcon;
