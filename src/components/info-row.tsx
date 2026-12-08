const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type InfoRowProps = {
  icon?: "visibility" | "info";
  children: string;
};

export function InfoRow({ icon = "info", children }: InfoRowProps) {
  const source = icon === "visibility" ? "/icons/eye.svg" : "/icons/info-16.svg";

  return (
    <div className="flex w-full items-start gap-2">
      <span className="flex h-5 w-4 shrink-0 items-center justify-center">
        <img
          src={source}
          alt=""
          width={16}
          height={16}
          className="block max-w-none"
        />
      </span>
      <p
        style={labelStyle}
        className="min-w-0 flex-1 text-[14px] leading-[1.429] font-normal tracking-[0.203px] text-[#2e2f33e0]"
      >
        {children}
      </p>
    </div>
  );
}
