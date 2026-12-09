import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={144}
        height={144}
        priority
        unoptimized
        className="h-36 w-36 rounded-full object-cover ring-4 ring-white shadow-lg shadow-sky-200/60 dark:ring-slate-800 dark:shadow-black/40"
      />
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {profile.name}
      </h1>
      <p className="mt-2 text-[15px] text-slate-500 dark:text-slate-400">{profile.bio}</p>
    </header>
  );
}
