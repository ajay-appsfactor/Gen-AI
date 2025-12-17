import { groq } from "./groq";

export async function createEmbedding(text) {
  const res = await groq.embeddings.create({
    model: "nomic-embed-text",
    input: text,
  });

  return res.data[0].embedding;
}
