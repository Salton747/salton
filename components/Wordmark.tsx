import { forwardRef } from "react";

/** Logotipo tipográfico: SALT●N — o O é o ponto que salta. */
const Wordmark = forwardRef<HTMLDivElement, { className?: string; as?: "div" | "h1" | "p" }>(function Wordmark(
  { className = "", as: Tag = "div" },
  ref
) {
  const letters = ["S", "A", "L", "T"];
  return (
    <Tag ref={ref as never} className={`wordmark ${className}`} aria-label="SALTON">
      {letters.map((l) => (
        <span key={l} className="ch" aria-hidden="true">
          <span className="chi">{l}</span>
        </span>
      ))}
      <span className="o" aria-hidden="true">
        <i />
      </span>
      <span className="ch" aria-hidden="true">
        <span className="chi">N</span>
      </span>
    </Tag>
  );
});
export default Wordmark;

export function Logo() {
  return (
    <span className="logo" aria-label="SALTON">
      <span aria-hidden="true">SALT</span>
      <i aria-hidden="true" />
      <span aria-hidden="true">N</span>
    </span>
  );
}
