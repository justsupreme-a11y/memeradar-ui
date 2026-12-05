import type { Metadata } from "next";
import DocPage from "../components/DocPage";

export const metadata: Metadata = { title: "정정·삭제 요청 | 밈레이더" };

const SECTIONS = [
  {
    "h": "대상",
    "p": [
      "저작권, 초상권, 명예훼손, 개인정보 노출 등 권리 침해가 있거나 사실과 다른 내용"
    ]
  },
  {
    "h": "보낼 내용",
    "p": [
      "해당 게시물의 제목 또는 주소, 요청 사유, 권리자임을 알 수 있는 정보, 회신받을 연락처"
    ]
  },
  {
    "h": "처리",
    "p": [
      "확인 후 숨김, 삭제, 정정 등의 조치를 하고 결과를 회신합니다."
    ]
  },
  {
    "h": "접수",
    "p": [
      "문의 이메일: (준비 중)"
    ]
  }
];

export default function Page() {
  return <DocPage title="정정·삭제 요청" sections={SECTIONS} />;
}
