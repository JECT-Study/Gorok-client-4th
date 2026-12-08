"use client";

import { useState } from "react";

const steps = [
  { step: 1, label: "KPT 작성" },
  { step: 2, label: "동료 피드백" },
  { step: 3, label: "팀 회고" },
  { step: 4, label: "결과 공개" },
] as const;

export type RetrospectiveStep = (typeof steps)[number]["step"];

const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

type RetrospectiveStepsProps = {
  current?: RetrospectiveStep;
  onCurrentChange?: (step: RetrospectiveStep) => void;
};

export function RetrospectiveSteps({
  current: currentProp,
  onCurrentChange,
}: RetrospectiveStepsProps) {
  const [uncontrolled, setUncontrolled] = useState<RetrospectiveStep>(1);
  const current = currentProp ?? uncontrolled;

  function select(step: RetrospectiveStep) {
    if (currentProp === undefined) {
      setUncontrolled(step);
    }

    onCurrentChange?.(step);
  }

  return (
    <div
      role="tablist"
      aria-label="회고 단계"
      className="flex w-full max-w-[335px] items-start gap-1"
    >
      {steps.map((item) => {
        const isCurrent = item.step === current;
        const isReached = item.step <= current;

        return (
          <button
            key={item.step}
            type="button"
            role="tab"
            aria-selected={isCurrent}
            onClick={() => select(item.step)}
            className="flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-2 text-left"
          >
            <span
              className={`h-1 w-full rounded-[2px] transition-colors duration-300 ease-out ${
                isReached ? "bg-[#0066ff]" : "bg-[#70737c14]"
              }`}
            />
            <span
              style={labelStyle}
              className={`w-full text-[13px] leading-[1.385] font-normal tracking-[0.2522px] whitespace-nowrap transition-colors duration-300 ease-out ${
                isCurrent ? "text-[#171719]" : "text-[#2e2f33e0]"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const actionClassName =
  "h-10 flex-1 rounded-[12px] border border-solid border-[#70737c38] bg-white text-[14px] leading-[1.429] font-medium tracking-[0.203px] text-[#171719] transition-colors duration-200 enabled:hover:bg-[#70737c14] enabled:active:bg-[#0066ff] enabled:active:text-white disabled:cursor-default disabled:text-[#37383c9c]";

export function RetrospectiveFlow() {
  const [current, setCurrent] = useState<RetrospectiveStep>(1);

  function move(delta: -1 | 1) {
    const next = current + delta;

    if (next < 1 || next > steps.length) {
      return;
    }

    setCurrent(next as RetrospectiveStep);
  }

  return (
    <div className="flex w-full max-w-[335px] flex-col gap-6">
      <RetrospectiveSteps current={current} onCurrentChange={setCurrent} />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={current === 1}
          style={labelStyle}
          className={actionClassName}
        >
          이전
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={current === steps.length}
          style={labelStyle}
          className={actionClassName}
        >
          다음
        </button>
      </div>
    </div>
  );
}
