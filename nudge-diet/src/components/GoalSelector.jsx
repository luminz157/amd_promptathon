import { useState } from "react";

const EXAMPLES = [
  "Lose belly fat",
  "High energy for workouts",
  "Budget-friendly healthy eating",
  "Build muscle",
  "Reduce sugar",
  "Balanced diet",
];

export default function GoalSelector({ selectedGoal, onGoalSet }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [parsed, setParsed] = useState(null);

  const analyzeGoal = async (text) => {
    if (!text.trim()) return;
    const GROQ_KEY = import.meta.env.VITE_GROQ_KEY;
    if (!GROQ_KEY) {
      setError("Groq API key missing. Add VITE_GROQ_KEY to your .env file.");
      return;
    }
    setLoading(true); setError(""); setParsed(null);

    const prompt = `You are a nutrition goal analyzer. The user typed: "${text}"
Extract their core nutrition goal and respond ONLY with valid JSON (no markdown):
{
  "goalId": "slug-id",
  "goalLabel": "Short Label",
  "summary": "One sentence explanation.",
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}`;

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(`API Error ${res.status}: ${errData?.error?.message || res.statusText}`);
      }

      const data = await res.json();
      let raw = data.choices?.[0]?.message?.content || "{}";
      raw = raw.replace(/```json|```/g, "").trim();
      const result = JSON.parse(raw);
      setParsed(result);
    } catch (e) {
      console.error("Groq error:", e);
      setError(`Error: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const confirmGoal = () => {
    if (parsed) onGoalSet(parsed.goalId, parsed.goalLabel);
  };

  return (
    <div className="animate-fadeUp" style={{ maxWidth: 800, margin: "0 auto", padding: "20px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 style={{
          fontSize: "clamp(32px, 5vw, 48px)",
          fontWeight: 800,
          color: "var(--text-1)",
          marginBottom: 12,
          letterSpacing: "-0.03em"
        }}>
          What's your <span style={{ color: "var(--accent)" }}>goal?</span>
        </h2>
        <p style={{ color: "var(--text-2)", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
          Tell us what you want to achieve, and we'll tailor your nutrition plan.
        </p>
      </div>

      <div className="card" style={{ padding: 32, marginBottom: 24 }}>
        <div className="section-label" style={{ marginBottom: 16 }}>Describe your target</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <input
            className="input"
            style={{ flex: 1, minWidth: "280px" }}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && analyzeGoal(input)}
            placeholder="e.g. I want to build muscle and stay lean..."
          />
          <button
            className="btn btn-primary"
            onClick={() => analyzeGoal(input)}
            disabled={loading || !input.trim()}
          >
            {loading ? (
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25"/>
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {EXAMPLES.map(ex => (
            <button
              key={ex}
              onClick={() => { setInput(ex); analyzeGoal(ex); }}
              style={{
                background: "var(--bg-3)",
                border: "1px solid var(--border)",
                borderRadius: 8, fontSize: 13, color: "var(--text-2)",
                padding: "6px 14px", cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="animate-scaleIn" style={{
          padding: "16px", borderRadius: 12, marginBottom: 24,
          background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
          color: "#f87171", fontSize: 14, display: "flex", alignItems: "center", gap: 12
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </div>
      )}

      {parsed && (
        <div className="card-accent animate-scaleIn" style={{ padding: 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <div className="chip chip-orange" style={{ marginBottom: 12 }}>PROPOSED GOAL</div>
              <h3 style={{ fontSize: 28, fontWeight: 700, color: "var(--text-1)", marginBottom: 8 }}>{parsed.goalLabel}</h3>
              <p style={{ color: "var(--text-2)", lineHeight: 1.6, fontSize: 15 }}>{parsed.summary}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {parsed.tips?.map((tip, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, background: "var(--bg-2)", padding: 16, borderRadius: 12 }}>
                  <div className="num-badge">{i + 1}</div>
                  <span style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <button className="btn btn-primary" onClick={confirmGoal} style={{ padding: "12px 24px" }}>
                Confirm Goal
              </button>
              <button className="btn btn-ghost" onClick={() => { setParsed(null); setInput(""); }}>
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}