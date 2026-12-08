export function WireframePlaceholder({
  label = 'IMG',
  width = 64,
  height = 64,
  fullWidth = false,
}) {
  return (
    <div
      className="wf-placeholder-box"
      style={{
        width: fullWidth ? '100%' : `${width}px`,
        height: `${height}px`,
      }}
      aria-hidden="true"
    >
      <svg
        className="wf-placeholder-cross"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          stroke="#bfbfbf"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="100"
          y1="0"
          x2="0"
          y2="100"
          stroke="#bfbfbf"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="wf-placeholder-label">[{label}]</span>
    </div>
  );
}
