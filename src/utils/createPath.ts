const pathPoints = [
  { x: 50, y: 0 }, // Start top center
  { x: 25, y: 12.5 }, // Card 1
  { x: 75, y: 37.5 }, // Card 2
  { x: 25, y: 62.5 }, // Card 3
  { x: 75, y: 87.5 }, // Card 4
  { x: 50, y: 100 }, // End bottom center
];

// This function generates the path string:
const createPath = () => {
  let d = `M ${pathPoints[0].x} ${pathPoints[0].y}`;
  for (let i = 1; i < pathPoints.length; i++) {
    d += ` L ${pathPoints[i].x} ${pathPoints[i].y}`;
  }
  return d;
};
const pathD = createPath();

export { pathD, pathPoints };
