"use client";

import { useState, type ReactNode } from "react";

const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type CollapseRowProps = {
  title: string;
  description?: string;
  children?: ReactNode;
  defaultOpen?: boolean;
};

export function CollapseRow({
  title,
  description,
  children,
  defaultOpen = false,
}: CollapseRowProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="w-full">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-2 py-3 text-left"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span
            style={labelStyle}
            className="text-[15px] leading-[1.467] font-medium tracking-[0.144px] text-[#171719]"
          >
            {title}
          </span>
          {description ? (
            <span
              style={labelStyle}
              className="text-[13px] leading-[1.385] font-normal tracking-[0.2522px] text-[#2e2f33e0]"
            >
              {description}
            </span>
          ) : null}
        </span>
        <span
          className={`flex h-6 w-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out ${
            open ? "rotate-90" : "-rotate-90"
          }`}
        >
          <img
            src="/icons/chevron-down-source.svg"
            alt=""
            width={24}
            height={20}
            className="block max-w-none"
          />
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
