import type { Metadata } from "next";
import DocPage from "../components/DocPage";

export const metadata: Metadata = { title: "이용약관 | 밈레이더" };

const SECTIONS = [
  {
    "h": "서비스 성격",
    "p": [
      "밈과 트렌드 정보를 무료로 제공합니다. 서비스 내용은 예고 없이 바뀌거나 중단될 수 있습니다."
    ]
  },
  {
    "h": "저작권",
    "p": [
      "수집된 게시물의 제목, 이미지, 영상의 권리는 원 저작자에게 있습니다. 권리자의 요청이 있으면 확인 후 조치합니다."
    ]
  },
  {
    "h": "면책",
    "p": [
      "정보의 정확성과 최신성을 보증하지 않습니다. 밈을 광고나 콘텐츠에 사용하기 전에 권리와 맥락을 직접 확인해야 합니다.",
      "외부 링크의 내용은 해당 사이트의 책임입니다."
    ]
  },
  {
    "h": "이용 제한",
    "p": [
      "서비스에 과도한 부하를 주거나 정상 운영을 방해하는 행위를 해서는 안 됩니다."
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
  return <DocPage title="이용약관" sections={SECTIONS} />;
}
