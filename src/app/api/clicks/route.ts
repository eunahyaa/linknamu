import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { linkIds } from "@/data/profile";

export const dynamic = "force-dynamic";

/** 링크별 클릭 수 조회: { counts: { [linkId]: number }, enabled: boolean } */
export async function GET() {
  try {
    const col = await getClicksCollection();
    if (!col) return NextResponse.json({ counts: {}, enabled: false });

    const docs = await col.find({ _id: { $in: Array.from(linkIds) } }).toArray();
    const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));
    return NextResponse.json({ counts, enabled: true });
  } catch (err) {
    console.error("[clicks GET]", err);
    return NextResponse.json({ counts: {}, enabled: false }, { status: 500 });
  }
}

/** 클릭 1회 기록: body { linkId: string } */
export async function POST(req: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계해서 임의의 키가 DB에 쌓이지 않게 합니다.
  if (typeof linkId !== "string" || !linkIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const col = await getClicksCollection();
    if (!col) return NextResponse.json({ ok: false, enabled: false });

    const doc = await col.findOneAndUpdate(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ ok: true, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[clicks POST]", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
