/** The SamforTech mark, redrawn as vectors: a shield with a lens inside it. */
export const LogoMark = ({ size = 34, className }: { size?: number; className?: string }) => (
  <svg viewBox="310 105 598 655" width={size} height={size * 1.095} className={className} aria-hidden="true">
    <g fill="none" stroke="#10c8be" strokeWidth="49">
      <path d="M808,537C850,460 871,370 871,280C871,262 866,250 853,241C790,190 700,150 609,142C518,150 428,190 365,241C352,250 347,262 347,280C347,480 440,650 609,720C660,700 710,665 750,618" />
      <circle cx="609" cy="407" r="145.5" />
      <path d="M722,520L729,527" />
      <path d="M716,514L818,616" strokeLinecap="round" />
    </g>
    <path d="M609,190C530,203 455,237 396,280C394,450 480,610 609,666V528A121,121 0 0 1 609,286Z" fill="#10c8be" />
  </svg>
);

export const Wordmark = () => (
  <span className="sf-word">
    SAMFOR<b>TECH</b>
  </span>
);
