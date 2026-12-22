import { useState, useEffect } from "react";
import { Stethoscope } from "lucide-react";
function deriveWebpSrc(src) {
  if (!src) return void 0;
  if (src.startsWith("/src/assets/images/") && src.endsWith(".jpg")) {
    return src.slice(0, -4) + ".webp";
  }
  return void 0;
}
const SafeImage = ({
  src,
  alt,
  className = "",
  fallbackTitle,
  variant = "portrait",
  priority = false,
  width,
  height
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);
  useEffect(() => {
    setFailed(false);
    setLoaded(priority);
  }, [src, priority]);
  if (!src || failed) {
    const initials = (fallbackTitle || alt).replace(/^Dr\.\s*/i, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
    return <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE9FE] via-[#FAF9FF] to-[#F3F0FA] text-[#292344] border border-[#E8E3F2] ${className}`}
    >
        {variant === "portrait" && initials ? <div className="flex flex-col items-center gap-2 p-4 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#6956A5] text-white font-display text-lg font-bold">
              {initials}
            </span>
            <span className="text-xs font-medium text-[#292344] max-w-[160px] truncate">
              {fallbackTitle || alt}
            </span>
          </div> : <div className="flex flex-col items-center gap-2 p-6 text-center">
            <Stethoscope className="h-8 w-8 text-[#6956A5]" />
            <span className="text-xs font-medium text-[#292344]">
              {fallbackTitle || alt}
            </span>
          </div>}
      </div>;
  }
  const webpSrc = deriveWebpSrc(src);
  const imgProps = {
    src,
    alt,
    width,
    height,
    loading: priority ? "eager" : "lazy",
    decoding: priority ? "sync" : "async",
    fetchPriority: priority ? "high" : "low",
    referrerPolicy: "no-referrer",
    onLoad: () => setLoaded(true),
    onError: () => setFailed(true),
    className: `${className} bg-[#F3F0FA] transition-opacity duration-200 ${loaded ? "opacity-100" : "opacity-90"}`
  };
  if (webpSrc) {
    return <picture className="contents">
        <source srcSet={webpSrc} type="image/webp" />
        <img {...imgProps} />
      </picture>;
  }
  return <img {...imgProps} />;
};
export {
  SafeImage
};
