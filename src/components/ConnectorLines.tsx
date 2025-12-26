const ConnectorLines = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
      style={{ zIndex: 0 }}
    >
      {/* Line from Card 1 (bottom-right) to Card 2 (top-left) */}
      <path
        d="M 460 200 L 460 280 L 680 280 L 680 340"
        fill="none"
        stroke="hsl(var(--connector-line))"
        strokeWidth="2"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
      
      {/* Line from Card 2 (bottom-left) to Card 3 (top-right) */}
      <path
        d="M 640 520 L 640 580 L 420 580 L 420 640"
        fill="none"
        stroke="hsl(var(--connector-line))"
        strokeWidth="2"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
      
      {/* Line from Card 3 (bottom-right) to Card 4 (top-left) */}
      <path
        d="M 460 820 L 460 880 L 680 880 L 680 920"
        fill="none"
        stroke="hsl(var(--connector-line))"
        strokeWidth="2"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default ConnectorLines;
