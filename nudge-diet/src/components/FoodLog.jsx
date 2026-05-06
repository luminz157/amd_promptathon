import { useState } from "react";

// SVG Icons
const SunriseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="2" x2="12" y2="9"/>
    <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/>
    <line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/>
    <line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/>
  </svg>
);
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);
const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20.94c1.5 0 4.11-1.98 4.5-5.43M12 20.94c-1.5 0-4.11-1.98-4.5-5.43M12 20.94V8M7.5 15.51C6.27 13.98 6 11.7 7 9.5c.49-1.09 1.25-2 2-2.5M16.5 15.51C17.73 13.98 18 11.7 17 9.5c-.49-1.09-1.25-2-2-2.5M9 7c0-2.21 1.34-4 3-4s3 1.79 3 4"/>
  </svg>
);
const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const LightbulbIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.663 17h4.674M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75V19a2 2 0 11-4 0v-.25c0-1 .35-1.75.88-2.3l.548-.547z"/>
  </svg>
);

const MEAL_SLOTS = [
  { key: "breakfast", label: "Breakfast", time: "7–9 AM",  Icon: SunriseIcon, placeholder: "e.g. 2 eggs, oats, banana..." },
  { key: "lunch",     label: "Lunch",     time: "12–2 PM", Icon: SunIcon,     placeholder: "e.g. dal rice, roti sabzi, chicken..." },
  { key: "snacks",    label: "Snacks",    time: "4–6 PM",  Icon: AppleIcon,   placeholder: "e.g. peanuts, fruit, chai..." },
  { key: "dinner",    label: "Dinner",    time: "7–9 PM",  Icon: MoonIcon,    placeholder: "e.g. grilled fish, salad, soup..." },
];

function ScoreRing({ score }) {
  const color = score >= 75 ? "#22c55e" : score >= 50 ? "#F97316" : "#ef4444";
  const r = 40, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  return (
    <div style={{ position: "relative", width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg style={{ position: "absolute", transform: "rotate(-90deg)" }} width="100" height="100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--bg-3)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" className="score-circle" />
      </svg>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontWeight: 800, fontSize: 24, color: "var(--text-1)" }}>{score}</div>
        <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 700 }}>PTS</div>
      </div>
    </div>
  );
}

export default function FoodLog({ selectedGoal, goalLabel, onGroceryReady, mealLogs, setMealLogs }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const filledMeals = Object.entries(mealLogs).filter(([, v]) => v.trim());
  const emptyMeals = MEAL_SLOTS.filter(s => !mealLogs[s.key].trim());

  const analyze = async () => {
    if (filledMeals.length === 0) return;
    const GROQ_KEY = import.meta.env.VITE_GROQ_KEY;
    if (!GROQ_KEY) { setError("Groq API key missing."); return; }
    setLoading(true); setError(""); setResult(null);

    const mealSummary = filledMeals.map(([k, v]) => `${k}: ${v}`).join("\n");
    const missingMeals = emptyMeals.map(s => s.label).join(", ");

    const suggestionsSchema = emptyMeals.length > 0
      ? `"suggestions": { ${emptyMeals.map(s => `"${s.key}": "specific ${s.label} suggestion"`).join(", ")} },`
      : `"suggestions": {},`;

    const prompt = `You are a nutrition assistant. User goal: "${goalLabel || 'healthy eating'}".

Meals logged:
${mealSummary}
${missingMeals ? `Meals not yet eaten: ${missingMeals}` : "All meals logged."}

Respond ONLY with valid JSON (no markdown, no extra text):
{
  "score": <number 0-100>,
  "summary": "2 sentence feedback.",
  "positives": ["point 1", "point 2"],
  "negatives": ["point 1", "point 2"],
  "nextSteps": ["step 1", "step 2"],
  ${suggestionsSchema}
  "groceryList": [
    {"name": "item1", "reason": "why it helps the goal"},
    {"name": "item2", "reason": "why it helps the goal"}
  ]
}`;

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${GROQ_KEY}` },
        body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 900 }),
      });
      if (!res.ok) throw new Error(`API Error ${res.status}`);
      const data = await res.json();
      let raw = data.choices?.[0]?.message?.content || "{}";
      raw = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(raw);
      setResult(parsed);
      if (parsed.groceryList?.length && onGroceryReady) {
        onGroceryReady(parsed.groceryList);
      }
    } catch (e) {
      setError(`Error: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fadeUp" style={{ maxWidth: 800, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: "var(--text-1)" }}>
          Daily <span style={{ color: "var(--accent)" }}>Journal</span>
        </h2>
        <p style={{ color: "var(--text-2)" }}>Log meals to align with: <strong style={{ color: "var(--text-1)" }}>{goalLabel || "No Goal Set"}</strong></p>
      </div>

      {/* Meal Slots */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 14, marginBottom: 20 }}>
        {MEAL_SLOTS.map(slot => (
          <div key={slot.key} className="card" style={{ padding: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: "var(--bg-3)", border: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--accent)", flexShrink: 0
              }}>
                <slot.Icon />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-1)" }}>{slot.label}</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>{slot.time}</div>
              </div>
              {mealLogs[slot.key].trim() && (
                <span style={{ marginLeft: "auto", background: "rgba(34,197,94,0.1)", color: "#4ade80", borderRadius: 99, padding: "2px 10px", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                  <CheckIcon /> Logged
                </span>
              )}
            </div>
            <textarea
              className="input"
              value={mealLogs[slot.key]}
              onChange={e => setMealLogs(prev => ({ ...prev, [slot.key]: e.target.value }))}
              rows={2}
              placeholder={slot.placeholder}
              style={{ resize: "none", fontSize: 13 }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 10 }}>
        <div style={{ fontSize: 13, color: "var(--text-3)" }}>
          {filledMeals.length} of 4 meals logged
          {emptyMeals.length > 0 && <span style={{ color: "var(--accent)" }}> · {emptyMeals.map(s => s.label).join(", ")} pending</span>}
        </div>
        <button className="btn btn-primary" onClick={analyze} disabled={loading || filledMeals.length === 0}>
          {loading && <div className="animate-spin" style={{ width: 16, height: 16, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%" }} />}
          {loading ? "Analyzing..." : "Analyze My Day"}
        </button>
      </div>

      {error && <div className="card" style={{ padding: 16, borderLeft: "4px solid #ef4444", color: "#f87171", fontSize: 14, marginBottom: 24 }}>{error}</div>}

      {result && (
        <div className="animate-scaleIn">
          {/* Score */}
          <div className="card-accent" style={{ padding: 24, marginBottom: 16, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <ScoreRing score={result.score} />
            <div style={{ flex: 1, minWidth: 250 }}>
              <div className="section-label" style={{ color: "var(--accent)", marginBottom: 4 }}>Daily Score</div>
              <p style={{ fontSize: 15, lineHeight: 1.6, fontWeight: 500, color: "var(--text-1)" }}>{result.summary}</p>
            </div>
          </div>

          {/* Suggestions for missing meals */}
          {emptyMeals.length > 0 && result.suggestions && Object.keys(result.suggestions).length > 0 && (
            <div className="card" style={{ padding: 20, marginBottom: 16, borderLeft: "3px solid var(--accent)" }}>
              <div className="section-label" style={{ color: "var(--accent)", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
                <LightbulbIcon /> What to Eat Next
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {emptyMeals.map(slot => result.suggestions[slot.key] && (
                  <div key={slot.key} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: "var(--bg-3)", border: "1px solid var(--border)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--accent)"
                    }}>
                      <slot.Icon />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3, color: "var(--text-1)" }}>{slot.label} suggestion</div>
                      <div style={{ fontSize: 13, color: "var(--text-2)" }}>{result.suggestions[slot.key]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Positives & Negatives */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <div className="section-label" style={{ color: "#4ade80", marginBottom: 14 }}>Positives</div>
              {result.positives?.map((p, i) => (
                <div key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "var(--text-2)", marginBottom: 8 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}><polyline points="20 6 9 17 4 12"/></svg>
                  {p}
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 20 }}>
              <div className="section-label" style={{ color: "#f87171", marginBottom: 14 }}>Improvements</div>
              {result.negatives?.map((n, i) => (
                <div key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "var(--text-2)", marginBottom: 8 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  {n}
                </div>
              ))}
            </div>
          </div>

          {/* Action Steps */}
          <div className="card" style={{ padding: 20, marginBottom: 16 }}>
            <div className="section-label" style={{ marginBottom: 14 }}>Action Steps</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              {result.nextSteps?.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 10, background: "var(--bg-2)", padding: 14, borderRadius: 10 }}>
                  <div className="num-badge">{i + 1}</div>
                  <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.4 }}>{s}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Grocery CTA — now redirects to Grocery tab */}
          {result.groceryList?.length > 0 && (
            <div className="card-accent" style={{ padding: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 8 }}>
                  <CartIcon /> Grocery list is ready
                </div>
                <div style={{ fontSize: 13, color: "var(--text-2)" }}>
                  {result.groceryList.slice(0, 3).join(", ")}{result.groceryList.length > 3 ? ` +${result.groceryList.length - 3} more` : ""}
                </div>
              </div>
              <div style={{ fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>
                See the Grocery tab above
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}