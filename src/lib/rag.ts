/**
 * RAG pipeline (lightweight in-memory implementation).
 *
 * Real production should use a vector store (pgvector, Qdrant, etc.) plus
 * embeddings. This module exposes the same surface so callers can be wired
 * up before that's in place.
 */

import { prisma } from "./prisma";

export type Chunk = { id: string; documentId: string; text: string };

const CHUNK_SIZE = 800;
const CHUNK_OVERLAP = 80;

export function chunkText(text: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < text.length) {
    out.push(text.slice(i, i + CHUNK_SIZE));
    i += CHUNK_SIZE - CHUNK_OVERLAP;
  }
  return out;
}

/** Naive keyword overlap scorer — placeholder for proper embeddings. */
function score(query: string, chunk: string): number {
  const q = new Set(query.toLowerCase().split(/\W+/).filter((w) => w.length > 2));
  const c = chunk.toLowerCase();
  let s = 0;
  q.forEach((w) => {
    if (c.includes(w)) s += 1;
  });
  return s;
}

export async function retrieveContext(args: {
  knowledgeBaseId: string | null;
  query: string;
  topK?: number;
}): Promise<string[]> {
  if (!args.knowledgeBaseId) return [];
  const docs = await prisma.document.findMany({
    where: { knowledgeBaseId: args.knowledgeBaseId },
  });
  const candidates: Chunk[] = [];
  for (const d of docs) {
    const chunks = (d.chunks as string[] | null) ?? chunkText(d.content ?? "");
    chunks.forEach((text, i) =>
      candidates.push({ id: `${d.id}-${i}`, documentId: d.id, text }),
    );
  }
  return candidates
    .map((c) => ({ ...c, s: score(args.query, c.text) }))
    .filter((c) => c.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, args.topK ?? 4)
    .map((c) => c.text);
}
