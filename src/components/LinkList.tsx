"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkIcon } from "./Icons";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 값과 이 페이지에서 누른 횟수를 따로 두어,
  // 조회 응답이 늦게 도착해도 먼저 누른 클릭이 덮어써지지 않게 합니다.
  const [serverCounts, setServerCounts] = useState<Counts>({});
  const [localClicks, setLocalClicks] = useState<Counts>({});

  useEffect(() => {
    // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
    fetch("/api/clicks", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: { counts?: Counts }) => setServerCounts(data.counts ?? {}))
      .catch(() => {}); // 실패하면 0회로 둡니다.
  }, []);

  const countOf = (id: string) => (serverCounts[id] ?? 0) + (localClicks[id] ?? 0);

  function recordClick(id: string) {
    // 새 탭이 열려도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
    const body = JSON.stringify({ linkId: id });
    const sent =
      typeof navigator !== "undefined" &&
      "sendBeacon" in navigator &&
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
    setLocalClicks((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-10 flex flex-col gap-5">
      {links.map((link) => {
        const isMail = link.url.startsWith("mailto:");
        return (
        <li key={link.id}>
          <a
            href={link.url}
            {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            onClick={() => recordClick(link.id)}
            aria-label={isMail ? `${link.title} 보내기` : `${link.title} 새 탭에서 열기`}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md hover:shadow-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-500 dark:hover:shadow-black/30 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-slate-700 dark:text-sky-300">
              {link.emoji ? (
                <span className="text-xl leading-none" aria-hidden="true">
                  {link.emoji}
                </span>
              ) : (
                <LinkIcon name={link.icon} />
              )}
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate font-semibold text-slate-900 dark:text-white">
                {link.title}
              </span>
              {link.description && (
                <span className="block truncate text-sm text-slate-500 dark:text-slate-400">
                  {link.description}
                </span>
              )}
            </span>
            <span
              className="shrink-0 text-xs tabular-nums text-slate-400 dark:text-slate-500"
              aria-label={`클릭 ${countOf(link.id)}회`}
            >
              {countOf(link.id).toLocaleString("ko-KR")}회
            </span>
          </a>
        </li>
        );
      })}
    </ul>
  );
}
