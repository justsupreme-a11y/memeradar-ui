import type { Metadata } from "next";
import DocPage from "../components/DocPage";

export const metadata: Metadata = { title: "개인정보처리방침 | 밈레이더" };

const SECTIONS = [
  {
    "h": "수집하는 정보",
    "p": [
      "밈레이더는 회원가입과 로그인이 없으며, 이름·연락처 등을 입력받지 않습니다. 현재 광고와 별도의 방문 분석 도구를 사용하지 않습니다."
    ]
  },
  {
    "h": "접속 기록",
    "p": [
      "서비스 제공 과정에서 IP 주소, 브라우저 정보, 접속 시각 등이 호스팅 업체(Vercel)와 데이터베이스 업체(Supabase)의 서버에 기록될 수 있습니다. 보관 기간과 처리 방식은 각 업체의 정책을 따릅니다."
    ]
  },
  {
    "h": "외부 콘텐츠",
    "p": [
      "썸네일 이미지는 원 사이트에서 직접 불러오며, 상세 창의 영상은 YouTube 임베드를 사용합니다. 이 과정에서 해당 업체에 접속 정보가 전달되고 쿠키가 사용될 수 있습니다.",
      "링크를 눌러 이동한 외부 사이트에는 그 사이트의 방침이 적용됩니다."
    ]
  },
  {
    "h": "문의 및 요청",
    "p": [
      "문의 이메일: (준비 중)",
      "개인정보 관련 문의는 위 창구로 접수합니다."
    ]
  },
  {
    "h": "변경",
    "p": [
      "방침이 바뀌면 이 페이지에 시행일과 함께 안내합니다."
    ]
  }
];

export default function Page() {
  return <DocPage title="개인정보처리방침" sections={SECTIONS} />;
}
