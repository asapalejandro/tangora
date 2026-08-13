/* Tangora wordmark. Keeps the HandyTextLogo name/props so existing call
   sites (onboarding screens) work unchanged; rename in a later cleanup. */
const HandyTextLogo = ({
  width,
  height,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 48"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Tangora"
    >
      <g fill="var(--color-logo-primary)">
        <rect x="2" y="18" width="5" height="12" rx="2.5" />
        <rect x="11" y="12" width="5" height="24" rx="2.5" />
        <rect x="20" y="6" width="5" height="36" rx="2.5" />
        <rect x="29" y="14" width="5" height="20" rx="2.5" />
      </g>
      <text
        x="44"
        y="35"
        fontFamily="'IBM Plex Sans', -apple-system, system-ui, sans-serif"
        fontWeight="600"
        fontSize="30"
        letterSpacing="0.5"
        fill="var(--color-text)"
      >
        Tangora
      </text>
    </svg>
  );
};

export default HandyTextLogo;
