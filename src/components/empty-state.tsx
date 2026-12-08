const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 py-20 text-center">
      <p
        style={labelStyle}
        className="w-full text-[17px] leading-[1.412] font-semibold text-[#171719]"
      >
        {title}
      </p>
      <p
        style={labelStyle}
        className="w-full text-[15px] leading-[1.467] font-normal tracking-[0.144px] text-[#2e2f33e0]"
      >
        {description}
      </p>
      {actionLabel ? (
        <>
          <span className="h-2" aria-hidden="true" />
          <button
            type="button"
            onClick={onAction}
            style={labelStyle}
            className="rounded-[10px] bg-[#0066ff] px-5 py-[9px] text-[15px] leading-[1.467] font-semibold tracking-[0.144px] whitespace-nowrap text-white"
          >
            {actionLabel}
          </button>
        </>
      ) : null}
    </div>
  );
}
