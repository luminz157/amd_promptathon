import { useState } from "react";
import { nutritionData } from "../data/nutritionData";

export default function FoodSearch({ selectedGoal, goalLabel }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [localMatches, setLocalMatches] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;

    // Show ALL matches, not just 3
    const matches = nutritionData.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      q.split(" ").some(word => f.name.toLowerCase().includes(word) && word.length > 2)
    );
    setLocalMatches(matches);
    setSearched(query);

    const GROQ_KEY = import.meta.env.VITE_GROQ_KEY;
    if (!GROQ_KEY) { setError("Groq API key missing."); return; }
    setLoading(true); setError(""); setResult(null);

    const prompt = `You are a nutrition expert. User Goal: "${goalLabel || 'healthy eating'}".
User is asking about: "${query}".
Respond ONLY with valid JSON (no markdown):
{
  "verdict": "GOOD|MODERATE|AVOID",
  "reason": "One sentence explanation for this goal.",
  "alternatives": ["Alt 1", "Alt 2", "Alt 3"],
  "tip": "One quick tip."
}`;

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${GROQ_KEY}` },
        body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 400 }),
      });
      if (!res.ok) throw new Error(`API Error ${res.status}`);
      const data = await res.json();
      let raw = data.choices?.[0]?.message?.content || "{}";
      raw = raw.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(raw));
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getVerdictStyle = (v) => {
    if (v === "GOOD") return { color: "#4ade80", bg: "rgba(34,197,94,0.1)", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> };
    if (v === "AVOID") return { color: "#f87171", bg: "rgba(239,68,68,0.1)", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> };
    return { color: "#fb923c", bg: "rgba(249,115,22,0.1)", icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> };
  };

  return (
    <div className="animate-fadeUp" style={{ maxWidth: 800, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Smart <span style={{ color: "var(--accent)" }}>Search</span></h2>
        <p style={{ color: "var(--text-2)" }}>Get instant nutrition advice based on your current goal.</p>
      </div>

      <form onSubmit={handleSearch} className="card" style={{ padding: 12, display: "flex", gap: 12, marginBottom: 24, background: "var(--bg-2)" }}>
        <input
          className="input"
          style={{ border: "none", background: "transparent" }}
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search any food (e.g. eggs, chicken, samosa, dal)..."
        />
        <button className="btn btn-primary" type="submit" disabled={loading || !query.trim()}>
          {loading ? "..." : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>}
        </button>
      </form>

      {/* All DB matches */}
      {localMatches.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div className="section-label" style={{ marginBottom: 12 }}>
            {localMatches.length} result{localMatches.length > 1 ? "s" : ""} for "{searched}"
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {localMatches.map(food => (
              <div key={food.id} className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, color: "var(--text-1)", marginBottom: 2 }}>{food.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>{food.servingSize} · {food.category}</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <div className="chip chip-orange">{food.calories} kcal</div>
                  <div className="chip chip-green">{food.protein}g protein</div>
                  <div className="chip" style={{ background: "rgba(99,102,241,0.1)", color: "#818cf8" }}>{food.carbs}g carbs</div>
                  <div className="chip" style={{ background: "rgba(251,191,36,0.1)", color: "#fbbf24" }}>{food.fat}g fat</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {localMatches.length === 0 && searched && !loading && (
        <div className="card" style={{ padding: 16, marginBottom: 24, color: "var(--text-2)", fontSize: 14, textAlign: "center" }}>
          No matches in database for "{searched}" — see AI verdict below
        </div>
      )}

      {error && <div className="card" style={{ padding: 16, color: "#f87171", marginBottom: 24 }}>{error}</div>}

      {result && (
        <div className="animate-scaleIn">
          <div className="card-accent" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: getVerdictStyle(result.verdict).bg, color: getVerdictStyle(result.verdict).color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {getVerdictStyle(result.verdict).icon}
              </div>
              <div>
                <div className="section-label" style={{ marginBottom: 2 }}>AI Verdict for "{searched}"</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: getVerdictStyle(result.verdict).color }}>{result.verdict}</div>
              </div>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-1)" }}>{result.reason}</p>
            {result.tip && (
              <div style={{ marginTop: 16, padding: "12px 16px", background: "var(--bg-2)", borderRadius: 8, fontSize: 13, color: "var(--text-2)", display: "flex", gap: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" style={{ flexShrink: 0 }}><path d="M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75V19a2 2 0 11-4 0v-.25c0-1 .35-1.75.88-2.3l.548-.547z"/></svg>
                <span><strong>Quick Tip:</strong> {result.tip}</span>
              </div>
            )}
          </div>

          {result.alternatives?.length > 0 && (
            <div className="card" style={{ padding: 20 }}>
              <div className="section-label" style={{ marginBottom: 14 }}>Better Alternatives</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {result.alternatives.map((alt, i) => (
                  <button key={i} className="btn btn-ghost" onClick={() => { setQuery(alt); }}>
                    {alt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}