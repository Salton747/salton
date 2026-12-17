export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

export default function ArrowLink({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label?: string }) {
  return (
    <button className="arrow-link" onClick={onClick} aria-label={label}>
      <span className="ar">
        <Arrow />
      </span>
      <span>{children}</span>
    </button>
  );
}
