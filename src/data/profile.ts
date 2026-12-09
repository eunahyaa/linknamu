// 프로필과 링크 목록은 이 파일만 고치면 됩니다.
// ⚠️ 지금 값은 모두 보여 주기용 더미입니다. 나중에 진짜 내용으로 바꿔 주세요.

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 외부 이미지 URL */
  image: string;
};

export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 키. 한 번 정하면 바꾸지 마세요(바꾸면 집계가 새로 시작됩니다). */
  id: string;
  title: string;
  url: string;
  description?: string;
  icon: "github" | "linkedin" | "instagram" | "youtube" | "blog" | "link";
};

export const profile: Profile = {
  name: "김클로", // TODO: 내 이름
  bio: "세계 최강 바이브코더", // TODO: 한 줄 소개
  image: "/profile.svg", // TODO: public/에 내 사진을 넣고 경로 변경 (예: "/me.jpg")
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/", // TODO: 내 GitHub 주소
    description: "만든 프로젝트 모아보기",
    icon: "github",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/", // TODO: 내 LinkedIn 주소
    description: "경력과 이력",
    icon: "linkedin",
  },
  {
    id: "blog",
    title: "Blog",
    url: "https://example.com/", // TODO: 내 블로그 주소
    description: "개발 일지와 회고",
    icon: "blog",
  },
];

export const linkIds = new Set(links.map((l) => l.id));
