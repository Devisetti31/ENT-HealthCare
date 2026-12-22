import { Info } from "lucide-react";
const DemoNoticeBanner = ({ message }) => {
  return <div className="glass-card flex items-start gap-3 px-4 py-3.5 text-xs sm:text-sm text-[#292344]">
      <Info className="h-4 w-4 text-[#6956A5] shrink-0 mt-0.5" />
      <p className="leading-relaxed">{message}</p>
    </div>;
};
export {
  DemoNoticeBanner
};
