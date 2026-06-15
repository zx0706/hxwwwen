export function GridLines() {
  return (
    <div className="grid-lines hidden lg:block">
      {/* Grid line 1 - ~16.67% */}
      <div className="grid-line" style={{ left: '16.67%' }} />
      {/* Grid line 2 - ~33.33% */}
      <div className="grid-line" style={{ left: '33.33%' }} />
      {/* Grid line 3 - 50% */}
      <div className="grid-line" style={{ left: '50%' }} />
      {/* Grid line 4 - ~66.67% */}
      <div className="grid-line" style={{ left: '66.67%' }} />
      {/* Grid line 5 - ~83.33% */}
      <div className="grid-line" style={{ left: '83.33%' }} />
    </div>
  );
}
