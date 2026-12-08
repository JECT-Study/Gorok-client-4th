const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type NoticeBoxProps = {
  title: string;
  description: string;
};

export function NoticeBox({ title, description }: NoticeBoxProps) {
  return (
    <div className="flex w-full items-start gap-2 rounded-[12px] bg-[#70737c14] px-4 py-3">
      <img
        src="/icons/info-20.svg"
        alt=""
        width={20}
        height={20}
        className="block shrink-0 max-w-none"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p
          style={labelStyle}
          className="text-[14px] leading-[1.429] font-semibold tracking-[0.203px] text-[#171719]"
        >
          {title}
        </p>
        <p
          style={labelStyle}
          className="text-[14px] leading-[1.429] font-normal tracking-[0.203px] text-[#2e2f33e0]"
        >
          {description}
        </p>
      </div>
    </div>
  );
}
