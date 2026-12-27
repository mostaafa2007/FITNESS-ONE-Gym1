interface BrandLogoProps {
  variant?: 'inline' | 'stacked';
  className?: string;
}

/**
 * Faithful vector reconstruction of the original FITNESS ONE F1 triangular mark
 * and slanted athletic wordmark seen across the supplied promotional graphics.
 */
export function BrandLogo({ variant = 'inline', className = '' }: BrandLogoProps) {
  const mark = (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={variant === 'stacked' ? 'w-14 h-12 shrink-0' : 'w-8 h-7 shrink-0'}
      aria-hidden="true"
    >
      {/* Yellow F top bar */}
      <path d="M2 2H42L37 11H7.5L2 2Z" fill="#FFC400" />
      {/* Yellow F mid bar */}
      <path d="M11 16H34.2L29.5 24.5H15.8L11 16Z" fill="#FFC400" />
      {/* Yellow F lower chevron leg */}
      <path d="M19 30H26.4L32.5 41.5L27.2 51L19 30Z" fill="#FFC400" />
      {/* White angled 1 slash */}
      <path d="M46.5 2H59L54.2 11H41.7L46.5 2Z" fill="#FFFFFF" />
      <path d="M39 16H51.5L36.8 43.2L31.5 33.8L39 16Z" fill="#FFFFFF" />
    </svg>
  );

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center gap-2 select-none ${className}`}>
        {mark}
        <span className="font-display italic font-extrabold text-xl tracking-[0.14em] text-white leading-none whitespace-nowrap">
          FITNESS <span className="text-[#FFC400]">ON</span>
          <span className="inline-flex flex-col justify-between h-[13px] w-[11px] ml-[2px] align-baseline translate-y-[1px]">
            <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
            <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
            <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
          </span>
        </span>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {mark}
      <span className="font-display italic font-extrabold text-xl tracking-[0.08em] text-white leading-none whitespace-nowrap">
        FITNESS <span className="text-[#FFC400]">ON</span>
        <span
          className="inline-flex flex-col justify-between h-[13px] w-[11px] ml-[2px] align-baseline translate-y-[1px]"
          aria-hidden="true"
        >
          <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
          <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
          <span className="block h-[2.5px] w-full bg-[#FFC400] -skew-x-[14deg]" />
        </span>
        <span className="sr-only">E</span>
      </span>
    </span>
  );
}
