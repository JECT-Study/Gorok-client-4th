const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type TopBarProps = {
  title: string;
  saveLabel?: string;
  onBack?: () => void;
  onSave?: () => void;
};

export function TopBar({ title, saveLabel, onBack, onSave }: TopBarProps) {
  return (
    <header className="flex h-14 w-full items-center bg-white px-2">
      <div className="flex h-10 w-[72px] shrink-0 items-center">
        <button
          type="button"
          aria-label="뒤로"
          onClick={onBack}
          className="flex size-10 items-center justify-center"
        >
          <img
            src="/icons/chevron-left.svg"
            alt=""
            width={24}
            height={24}
            className="block max-w-none"
          />
        </button>
      </div>
      <h1
        style={labelStyle}
        className="min-w-0 flex-1 truncate text-center text-[17px] leading-[1.412] font-semibold text-[#171719]"
      >
        {title}
      </h1>
      <div className="flex h-10 w-[72px] shrink-0 items-center justify-end">
        {saveLabel ? (
          <button
            type="button"
            onClick={onSave}
            style={labelStyle}
            className="px-1 py-1 text-[16px] leading-[1.5] font-semibold tracking-[0.0912px] whitespace-nowrap text-[#37383c9c]"
          >
            {saveLabel}
          </button>
        ) : null}
      </div>
    </header>
  );
}
