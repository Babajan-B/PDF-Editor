import bbMarkUrl from "@editor/assets/brand/modern-logo/logo192.png";

interface BrandMarkProps {
  /** Height of the mark (CSS length). */
  height?: string;
  className?: string;
}

/**
 * BB logo mark rendered cleanly in the navbar and shared surfaces.
 */
export function BrandMark({ height = "1.6rem", className }: BrandMarkProps) {
  return (
    <img
      src={bbMarkUrl}
      alt="BB"
      title="BB"
      style={{ height, width: "auto", display: "block", objectFit: "contain" }}
      className={className}
    />
  );
}
