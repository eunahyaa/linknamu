import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, links } from "@/data/profile";

/**
 * 메인 페이지 (wireframe.png 구조)
 *
 *  ┌──────────────┐
 *  │   ( 사진 )    │  ← 원형 프로필 사진
 *  │    김클로     │  ← 이름
 *  │ 세계 최강 ... │  ← 한 줄 소개
 *  │ [  GitHub  ] │
 *  │ [ LinkedIn ] │  ← 링크 카드 목록 (세로 배치)
 *  │ [   Blog   ] │
 *  └──────────────┘
 *
 * 표시되는 내용은 src/data/profile.ts 에서 바꿉니다.
 */
export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-12 pt-16 sm:pt-24">
      {/* 다크모드 전환 버튼 */}
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <section aria-label="프로필">
        <ProfileHeader profile={profile} />
      </section>

      {/* 하단: 링크 카드 목록 */}
      <section aria-label="링크 목록">
        <LinkList links={links} />
      </section>

      <footer className="mt-auto pt-12 text-center text-xs text-slate-400 dark:text-slate-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
