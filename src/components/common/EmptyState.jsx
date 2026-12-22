import { FolderOpen } from "lucide-react";
const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction
}) => {
  return <div className="glass-card flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl">
      <div className="h-12 w-12 rounded-xl bg-[#EDE9FE]/85 border border-white/80 flex items-center justify-center text-[#6956A5] mb-4 shadow-xs">
        <FolderOpen className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-[#292344] mb-1">{title}</h3>
      <p className="text-sm text-[#77718A] max-w-md mb-5">{description}</p>
      {actionLabel && onAction && <button
    type="button"
    onClick={onAction}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          {actionLabel}
        </button>}
    </div>;
};
export {
  EmptyState
};
