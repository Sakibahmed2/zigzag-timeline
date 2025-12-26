const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className={className}
    width="40"
    height="40"
  >
    <circle cx="28" cy="28" r="16" fill="currentColor" opacity="0.2" />
    <circle cx="28" cy="28" r="14" stroke="currentColor" strokeWidth="3" fill="none" />
    <line
      x1="38"
      y1="38"
      x2="52"
      y2="52"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="24" cy="24" r="4" fill="currentColor" opacity="0.4" />
  </svg>
);

export default SearchIcon;
