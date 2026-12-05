import type { Metadata } from "next";
import DocPage from "../components/DocPage";

export const metadata: Metadata = { title: "편집 원칙 | 밈레이더" };

const SECTIONS = [
  {
    "h": "실시간 피드",
    "p": [
      "자동 수집한 결과이며 개별 게시물을 사전에 검토하지 않습니다. 제목과 내용은 원 게시자의 것입니다."
    ]
  },
  {
    "h": "주간 밈",
    "p": [
      "참고한 자료의 링크를 표시합니다. 원 게시물을 확인하지 못한 경우가 있습니다.",
      "뜨는 중·정점·끝물 상태와 브랜드 사용 의견은 측정값이 아닌 편집자 판단입니다.",
      "초안 작성에 AI 도구를 활용합니다. 오류가 있을 수 있습니다."
    ]
  },
  {
    "h": "정정",
    "p": [
      "잘못된 내용은 확인 후 고치거나 삭제합니다."
    ]
  }
];

export default function Page() {
  return <DocPage title="편집 원칙" sections={SECTIONS} />;
}
