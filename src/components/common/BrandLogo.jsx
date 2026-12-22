const BrandLogo = ({
  variant = "dark",
  size = "md",
  showText = true,
  showSubtitle = false,
  subtitleText = "Banjara Hills \xB7 Hyderabad"
}) => {
  const iconDimensions = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9";
  const titleSize = size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-lg";
  const titleColor = variant === "light" ? "text-white" : "text-[#292344]";
  const subColor = variant === "light" ? "text-[#D6CFE9]" : "text-[#6956A5]";
  return <span className="inline-flex items-center gap-2.5 select-none">
      <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${iconDimensions} shrink-0`}
    aria-hidden="true"
  >
        <defs>
          <linearGradient id="aureliaCrestBg" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6956A5" />
            <stop offset="100%" stopColor="#4F3D89" />
          </linearGradient>
          <linearGradient id="aureliaGoldAccent" x1="12" y1="10" x2="29" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4CB96" />
            <stop offset="100%" stopColor="#C5A66A" />
          </linearGradient>
        </defs>
        {
    /* Shield / Glass Crest */
  }
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#aureliaCrestBg)" />
        <rect x="2.75" y="2.75" width="34.5" height="34.5" rx="10.25" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
        {
    /* Cochlear / Acoustic Resonance Arc in Luxury Gold */
  }
        <path
    d="M27.5 19.5C27.5 14.8056 23.6944 11 19 11C14.3056 11 10.5 14.8056 10.5 19.5C10.5 23.3 12.95 26.55 16.4 27.65C18.6 28.35 20.6 26.85 20.6 24.55C20.6 22.9 19.45 21.6 18 21.3"
    stroke="url(#aureliaGoldAccent)"
    strokeWidth="2.1"
    strokeLinecap="round"
  />
        {
    /* Crisp ENT Medical Cross Core */
  }
        <path
    d="M22.2 17.5V22.5M19.7 20H24.7"
    stroke="#FFFFFF"
    strokeWidth="2.2"
    strokeLinecap="round"
  />
        {
    /* Subtle Nasal-Airway Harmony Arc */
  }
        <circle cx="27" cy="25.5" r="2" fill="#A78BFA" />
      </svg>

      {showText && <span className="flex flex-col leading-none">
          <span className={`font-display ${titleSize} font-bold tracking-tight ${titleColor} whitespace-nowrap`}>
            Aurelia <span className={variant === "light" ? "text-[#E4CB96]" : "text-[#6956A5]"}>ENT</span>
          </span>
          {showSubtitle && <span className={`text-[10px] font-medium tracking-wide mt-0.5 ${subColor} whitespace-nowrap`}>
              {subtitleText}
            </span>}
        </span>}
    </span>;
};
export {
  BrandLogo
};
