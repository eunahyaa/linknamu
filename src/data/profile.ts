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
  /** 있으면 아이콘 대신 이 이모지를 카드 앞에 보여 줍니다. */
  emoji?: string;
};

export const profile: Profile = {
  name: "고은아",
  bio: "AI학습 배우는 초등 고학년 학부모 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg", // public/profile.jpg
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "깃허브",
    url: "https://github.com/?locale=ko-kr",
    description: "만든 프로젝트 모아보기",
    icon: "github",
    emoji: "💻",
  },
  {
    id: "blog",
    title: "블로그",
    url: "https://blog.naver.com/aibaobei238",
    description: "AI 공부 기록",
    icon: "blog",
    emoji: "✍️",
  },
  {
    id: "email",
    title: "이메일",
    url: "mailto:kea8648@gmail.com",
    description: "kea8648@gmail.com",
    icon: "link",
    emoji: "📧",
  },
];

export const linkIds = new Set(links.map((l) => l.id));
