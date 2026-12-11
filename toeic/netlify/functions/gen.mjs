// 網站版 AI 出題：POST /api/gen，由 Claude 依弱點寫新的 Part 5 題目。
// 需要在 Netlify 的環境變數設定 ANTHROPIC_API_KEY（API 金鑰）和 GEN_PASSCODE（出題密碼）。
// 網站是公開的，所以要帶出題密碼才能用，每天還有次數上限，避免別人用掉你的額度。
// 回傳是串流文字（Claude 寫的 JSON），串流的 function 最多可以跑 60 秒。
import Anthropic from "@anthropic-ai/sdk";

const DAILY_LIMIT = 30; // 每天最多呼叫幾次（每次 8 題）
const SKILLS = ["pos", "tense", "voice", "agree", "verbal", "prep", "conj", "pron", "rel", "comp", "vocab"];
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

const SYSTEM = `You write original practice questions in the style of TOEIC Reading Part 5 (incomplete sentences) for a Taiwanese learner whose official score is around 400-500 and who is aiming higher.
Rules for every question:
- Business or workplace context, natural modern English, 12-25 words.
- Exactly one blank, written as "-------".
- Exactly 4 options. Exactly one option is unambiguously correct; the other three must be clearly wrong in this sentence, not merely less natural.
- Distractors should be the kind real TOEIC uses: other word forms of the same root, wrong tense or voice, near-synonyms that do not fit the collocation.
- Do not copy or closely paraphrase real TOEIC items, and do not repeat any sentence the learner has already seen.
- Explanations are in Traditional Chinese (Taiwan usage), 1-2 sentences, and must quote the option text in 「」 rather than referring to letters, because options are shuffled when shown.
Reply with only a JSON array, no prose before or after it.`;

function userPrompt(weak, n) {
  return `Write ${n} NEW questions. About half should test "${weak[0]}" and the rest "${weak[1]}"; mix in other skills only if needed for variety.
Skill codes: pos=word form/part of speech, tense=verb tense, voice=active/passive, agree=subject-verb agreement, verbal=infinitive/gerund/participle, prep=prepositions, conj=conjunctions, pron=pronouns, rel=relative clauses, comp=comparatives, vocab=business vocabulary.
Each array item: {"skill": "<code>", "stem": "...-------...", "options": ["","","",""], "answer": <0-3>, "explanation": "<Traditional Chinese>", "zh": "<Traditional Chinese translation of the full correct sentence>", "optionsZh": ["<short Chinese gloss of each option, same order>", "", "", ""]}`;
}

// 與外部服務分開，方便在本機用假的 store 和假的 client 測試
export async function handle(req, { store, client, env }) {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!env.ANTHROPIC_API_KEY || !env.GEN_PASSCODE) return json({ error: "not_configured" }, 503);
  let body;
  try { body = await req.json(); } catch (e) { return json({ error: "bad_json" }, 400); }
  if (!body || typeof body.pass !== "string" || body.pass !== env.GEN_PASSCODE) return json({ error: "bad_pass" }, 401);
  const day = new Date().toISOString().slice(0, 10);
  const used = Number(await store.get(day)) || 0;
  if (used >= DAILY_LIMIT) return json({ error: "daily_limit" }, 429);
  await store.set(day, String(used + 1));

  const weak = (Array.isArray(body.weak) ? body.weak : []).filter(s => SKILLS.includes(s)).slice(0, 2);
  while (weak.length < 2) weak.push(["verbal", "vocab"][weak.length]);
  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low" },
    system: SYSTEM,
    messages: [{ role: "user", content: userPrompt(weak, 8) }]
  });

  const enc = new TextEncoder();
  const out = new ReadableStream({
    async start(controller) {
      try {
        for await (const ev of stream) {
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") controller.enqueue(enc.encode(ev.delta.text));
        }
        const msg = await stream.finalMessage();
        if (msg.stop_reason === "refusal") controller.enqueue(enc.encode("\n[[ERROR:refused]]"));
        else if (msg.stop_reason === "max_tokens") controller.enqueue(enc.encode("\n[[ERROR:truncated]]"));
      } catch (e) {
        const code = e instanceof Anthropic.AuthenticationError ? "bad_api_key"
          : e instanceof Anthropic.RateLimitError ? "rate_limited"
          : e instanceof Anthropic.APIError ? "api_" + (e.status || "error") : "server_error";
        controller.enqueue(enc.encode("\n[[ERROR:" + code + "]]"));
      }
      controller.close();
    }
  });
  return new Response(out, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}

export default async req => {
  const { getStore } = await import("@netlify/blobs");
  return handle(req, {
    store: getStore({ name: "gen-usage", consistency: "strong" }),
    client: process.env.ANTHROPIC_API_KEY ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }) : null,
    env: process.env
  });
};

export const config = {
  path: "/api/gen",
  method: "POST"
};
