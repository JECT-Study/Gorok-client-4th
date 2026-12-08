const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type DueLineProps = {
  label: string;
  daysLeft: number;
};

export function DueLine({ label, daysLeft }: DueLineProps) {
  const urgent = daysLeft <= 1;

  return (
    <div className="flex items-center gap-2">
      <p
        style={labelStyle}
        className="text-[14px] leading-[1.429] font-normal tracking-[0.203px] whitespace-nowrap text-[#2e2f33e0]"
      >
        {label}
      </p>
      <span
        style={labelStyle}
        className={`rounded-[6px] px-1.5 py-[3px] text-[11px] leading-[1.273] font-normal tracking-[0.3421px] whitespace-nowrap ${
          urgent
            ? "bg-[#0098b214] text-[#0098b2]"
            : "bg-[#70737c14] text-[#37383c9c]"
        }`}
      >
        D-{daysLeft}
      </span>
    </div>
  );
}
