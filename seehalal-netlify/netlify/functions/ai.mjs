// Server kecil SeeHalal untuk Netlify: meneruskan permintaan aplikasi ke Google Gemini.
// Kunci API disimpan di Netlify (Environment variable GEMINI_API_KEY), tidak pernah terlihat di browser.
const json = (status, obj) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Gunakan POST" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return json(500, { error: "GEMINI_API_KEY belum diisi di Netlify" });

  let body = {};
  try { body = await req.json(); } catch (e) { body = {}; }
  const { prompt, image } = body || {};
  if (typeof prompt !== "string" || !prompt || prompt.length > 8000) return json(400, { error: "Prompt tidak valid" });

  const parts = [{ text: prompt }];
  if (image) {
    const m = /^data:(image\/[a-z+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(String(image));
    if (!m) return json(400, { error: "Format gambar tidak valid" });
    if (m[2].length > 4000000) return json(413, { error: "Gambar terlalu besar" });
    parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.6-flash";
  try {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ role: "user", parts }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
        })
      }
    );
    if (!r.ok) {
      console.error("Gemini error", r.status, (await r.text()).slice(0, 500));
      return json(r.status === 429 ? 429 : 502, { error: "AI sedang tidak tersedia" });
    }
    const d = await r.json();
    const text = (d?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
    return json(200, { text });
  } catch (e) {
    console.error(e);
    return json(502, { error: "Gagal menghubungi AI" });
  }
};

// Alamat yang dipanggil aplikasi
export const config = { path: "/api/ai" };
