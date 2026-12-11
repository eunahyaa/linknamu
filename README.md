# 🌳 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.example .env.local   # MongoDB Atlas 연결 문자열 입력 (없어도 실행은 됩니다)
npm run dev                  # http://localhost:3000
```

## 수정 위치

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 이름 · 소개 · 사진 · 링크 목록 | `src/data/profile.ts` |
| 프로필 사진 파일 | `public/` (예: `public/me.jpg` → `image: "/me.jpg"`) |
| 링크 카드 디자인 | `src/components/LinkList.tsx` |
| 배경 · 다크모드 색 | `src/app/globals.css` |

## 구조

```
src/
├─ app/
│  ├─ api/clicks/route.ts   # GET: 클릭 수 조회, POST: 클릭 1회 기록
│  ├─ layout.tsx            # 폰트, 다크모드 초기화
│  └─ page.tsx              # 메인 페이지
├─ components/              # ProfileHeader, LinkList, ThemeToggle, Icons
├─ data/profile.ts          # 프로필 · 링크 데이터
└─ lib/mongodb.ts           # MongoDB 연결
```

## 배포 (Vercel)

Vercel 프로젝트 설정 → Environment Variables에 `MONGODB_URL`, `MONGODB_DB`를 추가하세요.
MongoDB Atlas의 Network Access에서 Vercel 접속을 허용해야 합니다(예: `0.0.0.0/0`).
