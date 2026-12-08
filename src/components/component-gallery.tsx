"use client";

import { useState } from "react";
import { CollapseRow } from "@/components/collapse-row";
import { DueLine } from "@/components/due-line";
import { EmptyState } from "@/components/empty-state";
import { InfoRow } from "@/components/info-row";
import { NoticeBox } from "@/components/notice-box";
import { ReceivedRecord } from "@/components/received-record";
import { SectionTitle } from "@/components/section-title";
import { TopBar } from "@/components/top-bar";

const labelStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

export function ComponentGallery() {
  const [notice, setNotice] = useState("버튼을 누르면 여기 결과가 바뀝니다.");
  const [recordHidden, setRecordHidden] = useState(false);

  return (
    <div className="flex w-full max-w-[375px] flex-col">
      <p
        style={labelStyle}
        className="mb-4 text-[13px] leading-[1.385] tracking-[0.2522px] text-[#2e2f33e0]"
        aria-live="polite"
      >
        {notice}
      </p>
      <TopBar
        title="내 KPT 1/3"
        saveLabel="임시저장"
        onBack={() => setNotice("이전 화면으로 돌아갑니다.")}
        onSave={() => setNotice("임시저장했어요.")}
      />
      <div className="flex flex-col gap-6 px-5 py-6">
        <SectionTitle
          title="참여 중인 프로젝트"
          actionLabel="전체 보기"
          onAction={() => setNotice("프로젝트 목록으로 이동합니다.")}
        />
        <DueLine label="10월 31일 마감" daysLeft={1} />
        <DueLine label="11월 3일 마감" daysLeft={4} />
        <InfoRow icon="visibility">이름과 직무는 외부에도 보여요</InfoRow>
        <InfoRow>보낸 피드백은 마감 전까지 고칠 수 있어요</InfoRow>
        <NoticeBox
          title="이렇게 써도 좋아요"
          description="사람보다 상황과 작업 방식에 집중해 적어 주세요."
        />
        <CollapseRow
          title="이번 협업에서 내 모습도 남기기"
          description="선택 · 점수나 유형으로 합치지 않아요"
        >
          <p
            style={labelStyle}
            className="text-[14px] leading-[1.429] tracking-[0.203px] text-[#2e2f33e0]"
          >
            6문항이 여기에 펼쳐집니다.
          </p>
        </CollapseRow>
        <ReceivedRecord
          text={
            recordHidden
              ? "숨긴 기록이에요. 더 보기에서 다시 볼 수 있어요."
              : "기획 변경을 당일 공유해 줘서 재작업을 줄일 수 있었어요."
          }
          meta={recordHidden ? "숨김" : "이*윤 · 나만 보는 중"}
          onHide={() => {
            setRecordHidden(true);
            setNotice("이 기록을 숨겼습니다.");
          }}
          onReport={() => setNotice("신고를 접수했습니다.")}
        />
        <EmptyState
          title="동료 피드백은 아직 열리지 않아요"
          description="KPT를 제출하면 동료에게 피드백을 남길 수 있어요."
          actionLabel="KPT 작성하기"
          onAction={() => setNotice("KPT 작성 화면으로 이동합니다.")}
        />
        <EmptyState
          title="제출 없이 종료됐어요"
          description="이번 차수는 회고 완료로 세지 않아요."
        />
      </div>
    </div>
  );
}
