import type { Metadata } from "next";
import DocPage from "../components/DocPage";

export const metadata: Metadata = { title: "소개 | 밈레이더" };

const SECTIONS = [
  {
    "h": "서비스",
    "p": [
      "밈레이더는 국내외에서 화제가 되는 밈과 트렌드를 모아 보여주는 서비스입니다."
    ]
  },
  {
    "h": "구성",
    "p": [
      "실시간 피드: 커뮤니티, 매체, 영상, 검색어 데이터를 자동 수집합니다.",
      "주간 밈: 운영자가 골라 뜻, 유래, 사용 시 주의점을 정리합니다."
    ]
  },
  {
    "h": "문의",
    "p": [
      "문의 이메일: (준비 중)"
    ]
  }
];

export default function Page() {
  return <DocPage title="소개" sections={SECTIONS} />;
}
