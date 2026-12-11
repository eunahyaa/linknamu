import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

// MONGODB_URL을 사용합니다. 예전 이름인 MONGODB_URI도 호환을 위해 함께 읽습니다.
const uri = process.env.MONGODB_URL ?? process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드에서 핫 리로드할 때마다 새 연결이 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결 실패를 캐시하지 않아야 다음 요청에서 다시 연결을 시도합니다.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** MONGODB_URL이 없으면 null을 돌려줍니다(클릭 집계만 꺼지고 페이지는 정상 동작). */
export async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  const clientPromise = getClientPromise();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client.db(dbName).collection<ClickDoc>("clicks");
}
