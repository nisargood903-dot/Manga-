interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const heightClass = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7';
  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${heightClass}`} aria-label="MangaPlaza">
      <svg
        viewBox="0 0 32 32"
        className="h-full w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="28" height="25" rx="7" fill="#FF9204" />
        <path d="M9 26L11 31L17 26H9Z" fill="#FF9204" />
        <path
          d="M8.5 19.5V10.5H11.6L16 15.8L20.4 10.5H23.5V19.5H20.6V14.7L16.5 19.4H15.5L11.4 14.7V19.5H8.5Z"
          fill="#FFFFFF"
        />
      </svg>
      <span className="font-extrabold tracking-tight text-[#1F1F1F] leading-none text-[1.15em]">
        Manga<span className="text-[#FF9204]">Plaza</span>
      </span>
    </span>
  );
}

export function AbjMark() {
  return (
    <span className="inline-flex items-center gap-1.5 border border-[#C7C7C7] bg-white px-2 py-1 text-[#1F1F1F]">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1F1F1F] text-[10px] font-extrabold text-white">
        ABJ
      </span>
      <span className="text-[10px] font-semibold leading-tight text-[#4A4A4A]">
        Authorized
        <br />
        Distribution
      </span>
    </span>
  );
}
