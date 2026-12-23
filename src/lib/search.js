// Small hybrid search: BM25 for exact words, letter trigrams for near-matches,
// then reciprocal rank fusion. The chat and the playground both use it.
const STOP = new Set("a an and are as at be been by can could did do does for from had has have he her him his how i in is it its me my of on or our she so tell that the their them there they this to us was we were what when where which who why will with you your about any aryaroop majumder whats many much people person please give get got some there been".split(" "));

// Common in every question here, so they say little about the topic.
const VAGUE = new Set(["experienc", "work", "built", "build", "project", "use", "know", "approach", "mak", "show"]);

const stem = (word) => {
  if (word.length < 5) return word;
  return word.replace(/(ations?|ings?|ments?|ers?|ies|ed|es|s|e)$/, "") || word;
};
const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const words = (text) => (plain(text).match(/[a-z0-9+#]+/g) ?? []).filter((w) => !STOP.has(w)).map(stem);
const grams = (text) => {
  const out = new Set();
  for (const w of plain(text).match(/[a-z0-9]+/g) ?? []) {
    if (STOP.has(w) || VAGUE.has(stem(w))) continue;
    const s = ` ${w} `;
    for (let i = 0; i < s.length - 2; i++) out.add(s.slice(i, i + 3));
  }
  return out;
};

export function createIndex(docs) {
  const items = docs.map((doc) => {
    const terms = words(`${doc.title} ${doc.title} ${doc.keys ?? ""} ${doc.keys ?? ""} ${doc.text}`);
    const counts = new Map();
    terms.forEach((w) => counts.set(w, (counts.get(w) ?? 0) + 1));
    return { doc, counts, size: terms.length, grams: grams(`${doc.title} ${doc.keys ?? ""}`) };
  });
  const mean = items.reduce((n, d) => n + d.size, 0) / items.length;
  const df = (w) => items.filter((d) => d.counts.has(w)).length;

  return function search(query) {
    const terms = [...new Set(words(query))];
    const q = grams(query);
    const idf = new Map(terms.map((w) => { const n = df(w); return [w, Math.log(1 + (items.length - n + 0.5) / (n + 0.5)) * (VAGUE.has(w) ? 0.25 : 1)]; }));
    const total = terms.reduce((sum, w) => sum + idf.get(w), 0) || 1;
    const scored = items.map((d) => {
      let exact = 0, known = 0;
      for (const w of terms) {
        const f = d.counts.get(w) ?? 0;
        if (f) known += idf.get(w);
        if (f) exact += (idf.get(w) * f * 2.2) / (f + 1.2 * (0.25 + (0.75 * d.size) / mean));
      }
      let shared = 0;
      for (const g of q) if (d.grams.has(g)) shared++;
      return { doc: d.doc, exact, known: known / total, fuzzy: q.size ? shared / Math.sqrt(q.size * d.grams.size) : 0, cover: q.size ? shared / q.size : 0 };
    });
    const rank = (key, floor) => scored.filter((s) => s[key] > floor).sort((a, b) => b[key] - a[key]);
    const exact = rank("exact", 0), fuzzy = rank("fuzzy", 0.08);
    const fused = new Map();
    for (const list of [exact, fuzzy]) list.forEach((s, i) => fused.set(s, (fused.get(s) ?? 0) + 1 / (60 + i + 1)));
    const combined = [...fused].sort((a, b) => b[1] - a[1] || b[0].exact - a[0].exact).map(([s, score]) => ({ ...s, score }));
    return { exact, fuzzy, combined, terms };
  };
}
