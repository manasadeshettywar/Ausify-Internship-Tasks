import './BrandMark.css';

export function BrandMark({ size = 38 }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="48" rx="14" fill="#1B4332" />
        <circle cx="24" cy="24" r="14" stroke="#FAF7F0" strokeWidth="2.2" />
        <path
          d="M17.5 27.5C17.5 21.5 22.5 16.5 30.5 16.5C30.5 24.5 25.5 29.5 19.5 29.5"
          stroke="#E76F51"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 29.5L24.5 22.5"
          stroke="#95D5B2"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
