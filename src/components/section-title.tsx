const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type SectionTitleProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionTitle({ title, actionLabel, onAction }: SectionTitleProps) {
  return (
    <div className="flex w-full items-center justify-between gap-3">
      <h2
        style={labelStyle}
        className="text-[20px] leading-[1.4] font-semibold tracking-[-0.24px] whitespace-nowrap text-[#171719]"
      >
        {title}
      </h2>
      {actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          style={labelStyle}
          className="shrink-0 py-1 text-[14px] leading-[1.429] font-semibold tracking-[0.203px] whitespace-nowrap text-[#37383c9c]"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
