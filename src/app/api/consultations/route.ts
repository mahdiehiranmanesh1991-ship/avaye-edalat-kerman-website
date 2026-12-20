import { mkdir, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { consultation } from "@/lib/consultation";

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return new Response(null, { status: 415 });

  const reader = request.body?.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 32768) return new Response(null, { status: 413 });
    chunks.push(value);
  }
  let body: unknown;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return new Response(null, { status: 400 });
  }
  const parsed = consultation.safeParse(body);
  if (!parsed.success) return new Response(null, { status: 422 });

  const id = crypto.randomUUID();
  const record = { id, createdAt: new Date().toISOString(), ...parsed.data };
  const directory = process.env.CONSULTATION_DIR || "data";
  const path = join(directory, id);
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(path + ".tmp", JSON.stringify(record), { flag: "wx", mode: 0o600 });
    await rename(path + ".tmp", path + ".pending.json");
  } catch {
    return new Response(null, { status: 503 });
  }

  // A notification failure must never prompt a second intake submission.
  const webhook = process.env.CONSULTATION_WEBHOOK;
  if (webhook) {
    try {
      const result = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, phone: record.phone, method: record.method }),
        signal: AbortSignal.timeout(5000),
        redirect: "error",
      });
      if (!result.ok) throw new Error();
      await rename(path + ".pending.json", path + ".json");
    } catch {
      console.error("Consultation notification pending", id);
    }
  } else {
    console.info("New consultation pending", id);
  }
  return Response.json({ id }, { status: 201 });
}
