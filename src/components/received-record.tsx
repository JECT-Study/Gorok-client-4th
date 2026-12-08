"use client";

import { useState } from "react";

const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type ReceivedRecordProps = {
  text: string;
  meta: string;
  onHide?: () => void;
  onReport?: () => void;
};

export function ReceivedRecord({
  text,
  meta,
  onHide,
  onReport,
}: ReceivedRecordProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <article className="relative flex w-full flex-col gap-2 py-4">
      <p
        style={labelStyle}
        className="text-[16px] leading-[1.625] font-normal tracking-[0.0912px] text-[#171719]"
      >
        {text}
      </p>
      <div className="flex w-full items-center justify-between">
        <p
          style={labelStyle}
          className="text-[13px] leading-[1.385] font-normal tracking-[0.2522px] whitespace-nowrap text-[#2e2f33e0]"
        >
          {meta}
        </p>
        <button
          type="button"
          aria-label="더 보기"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
          className="flex size-8 items-center justify-center"
        >
          <img
            src="/icons/more.svg"
            alt=""
            width={20}
            height={20}
            className="block max-w-none"
          />
        </button>
      </div>
      {menuOpen ? (
        <div
          role="menu"
          className="absolute top-full right-0 z-10 w-40 overflow-hidden rounded-[12px] border border-solid border-[#70737c38] bg-white"
        >
          <button
            type="button"
            role="menuitem"
            style={labelStyle}
            onClick={() => {
              setMenuOpen(false);
              onHide?.();
            }}
            className="block w-full px-4 py-3 text-left text-[14px] leading-[1.429] font-normal tracking-[0.203px] text-[#171719]"
          >
            숨기기
          </button>
          <button
            type="button"
            role="menuitem"
            style={labelStyle}
            onClick={() => {
              setMenuOpen(false);
              onReport?.();
            }}
            className="block w-full px-4 py-3 text-left text-[14px] leading-[1.429] font-normal tracking-[0.203px] text-[#171719]"
          >
            신고하기
          </button>
        </div>
      ) : null}
    </article>
  );
}
