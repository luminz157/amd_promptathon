// GroceryPage.jsx – grocery list from journal analysis, toggleable items

import { useState } from "react";

const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const ZapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const TruckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const BasketIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);
const ClipboardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const JournalIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);

const CameraIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>
  </svg>
);
const ScanIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>
  </svg>
);
const LinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);

const RECOMMENDED_ITEMS = {
  "build-muscle": [
    { name: "Whey Protein", reason: "Muscle repair" },
    { name: "Greek Yogurt", reason: "High protein snack" },
    { name: "Chicken Breast", reason: "Lean protein source" },
    { name: "Peanut Butter", reason: "Healthy calorie dense" },
  ],
  "weight-loss": [
    { name: "Spinach", reason: "Low calorie volume" },
    { name: "Green Tea", reason: "Metabolism boost" },
    { name: "Apple", reason: "Fiber-rich snack" },
    { name: "Egg Whites", reason: "Pure protein" },
  ],
  "reduce-sugar": [
    { name: "Berries", reason: "Low GI fruit" },
    { name: "Almonds", reason: "Stop cravings" },
    { name: "Avocado", reason: "Healthy fats" },
    { name: "Dark Chocolate", reason: "Low sugar treat" },
  ],
  "budget-friendly": [
    { name: "Oats", reason: "Cheap complex carb" },
    { name: "Eggs", reason: "Inexpensive protein" },
    { name: "Lentils", reason: "High fiber bulk" },
    { name: "Frozen Veggies", reason: "Cost-effective nutrients" },
  ]
};

const STORES = (firstItem) => [
  { name: "Zepto",            tagline: "10 min delivery",    accent: "#8B5CF6", textColor: "#fff", Icon: ZapIcon,    url: `https://www.zeptonow.com/search?query=${encodeURIComponent(firstItem)}` },
  { name: "Blinkit",          tagline: "10 min delivery",    accent: "#F0C929", textColor: "#111", Icon: ZapIcon,    url: `https://blinkit.com/s/?q=${encodeURIComponent(firstItem)}` },
  { name: "Swiggy Instamart", tagline: "15–30 min delivery", accent: "#FC8019", textColor: "#fff", Icon: TruckIcon,  url: `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(firstItem)}` },
  { name: "BigBasket",        tagline: "Scheduled delivery", accent: "#84C225", textColor: "#fff", Icon: BasketIcon, url: `https://www.bigbasket.com/ps/?q=${encodeURIComponent(firstItem)}` },
];export default function GroceryPage({ groceryItems = [], selectedGoal, goalLabel }) {
  const [items, setItems] = useState(() =>
    groceryItems.map(item => typeof item === 'string' 
      ? { name: item, reason: "", selected: true } 
      : { name: item.name, reason: item.reason || "", selected: true }
    )
  );

  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [scanInput, setScanInput] = useState("");
  const [scanImage, setScanImage] = useState(null);

  // Re-sync when a new analysis comes in
  const [prevProp, setPrevProp] = useState(groceryItems);
  if (groceryItems !== prevProp) {
    setPrevProp(groceryItems);
    setItems(groceryItems.map(item => typeof item === 'string' 
      ? { name: item, reason: "", selected: true } 
      : { name: item.name, reason: item.reason || "", selected: true }
    ));
  }

  const toggleItem = (i) =>
    setItems(prev => prev.map((item, idx) => idx === i ? { ...item, selected: !item.selected } : item));

  const addRecommended = (name) => {
    if (!items.find(i => i.name === name)) {
      setItems(prev => [...prev, { name, selected: true }]);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScanImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!scanInput.trim() && !scanImage) return;
    const GROQ_KEY = import.meta.env.VITE_GROQ_KEY;
    if (!GROQ_KEY) return;

    setScanning(true);
    setScanResult(null);

    const promptText = `You are a nutrition coach. ${scanImage ? "A user uploaded an image." : `A user shared text: "${scanInput}"`}
    Their goal is "${goalLabel}".
    First, determine if the input/image actually contains grocery items or food. If it does NOT, set "validCart" to false, leave "suggestions" empty, and in "judgment" explain that you couldn't find any groceries.
    If it DOES contain groceries, set "validCart" to true, judge their cart and suggest up to 3 healthier alternatives or additions.
    Respond ONLY with valid JSON:
    {
      "validCart": true,
      "judgment": "A short encouraging judgment or error message.",
      "suggestions": [
        {"item": "Better Item", "reason": "Why it's better"}
      ]
    }`;

    let messages = [];
    if (scanImage) {
      messages = [{
        role: "user",
        content: [
          { type: "text", text: promptText + (scanInput ? ` Additional notes from user: ${scanInput}` : "") },
          { type: "image_url", image_url: { url: scanImage } }
        ]
      }];
    } else {
      messages = [{ role: "user", content: promptText }];
    }

    const model = scanImage ? "llama-3.2-11b-vision-preview" : "llama-3.3-70b-versatile";

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${GROQ_KEY}` },
        body: JSON.stringify({ model, messages, temperature: 0.7 }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error?.message || "API Error");
      }
      let raw = data.choices?.[0]?.message?.content || "{}";
      raw = raw.replace(/```json|```/g, "").trim();
      setScanResult(JSON.parse(raw));
    } catch (e) {
      console.error(e);
      setScanResult({ judgment: `Failed to scan: ${e.message || "Please check your network or try a smaller image."}`, suggestions: [] });
    } finally {
      setScanning(false);
    }
  };

  const selectedItems = items.filter(i => i.selected).map(i => i.name);
  const searchQuery = selectedItems.length > 0 ? selectedItems.join(" ") : "vegetables";
  const stores = STORES(searchQuery);

  let recommendations = [];
  const goalStr = selectedGoal ? selectedGoal.toLowerCase() : "";
  if (goalStr.includes("muscle") || goalStr.includes("gain") || goalStr.includes("protein")) {
    recommendations = RECOMMENDED_ITEMS["build-muscle"];
  } else if (goalStr.includes("loss") || goalStr.includes("fat") || goalStr.includes("weight") || goalStr.includes("cut")) {
    recommendations = RECOMMENDED_ITEMS["weight-loss"];
  } else if (goalStr.includes("sugar") || goalStr.includes("diabet")) {
    recommendations = RECOMMENDED_ITEMS["reduce-sugar"];
  } else if (goalStr.includes("budget") || goalStr.includes("cheap")) {
    recommendations = RECOMMENDED_ITEMS["budget-friendly"];
  } else {
    // Default healthy items
    recommendations = [
      { name: "Oats", reason: "Complex carbs for sustained energy" },
      { name: "Mixed Vegetables", reason: "Essential vitamins and minerals" },
      { name: "Lentils", reason: "Great source of plant protein" },
      { name: "Greek Yogurt", reason: "Probiotics for gut health" },
    ];
  }

  return (
    <div className="animate-fadeUp" style={{ maxWidth: 1050, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 800, marginBottom: 8, color: "var(--text-1)" }}>
          Your <span style={{ color: "var(--accent)" }}>Grocery</span> Command
        </h2>
        <p style={{ color: "var(--text-2)", fontSize: 15 }}>
          {goalLabel ? <>Tailored for <strong>{goalLabel}</strong></> : "Plan your shopping list"}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: 32, marginBottom: 40 }}>
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Main List */}
          <div className="card" style={{ padding: 32, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div className="section-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ClipboardIcon /> {selectedItems.length} items
              </div>
              <button
                onClick={() => setItems(prev => prev.map(i => ({ ...i, selected: false })))}
                style={{ fontSize: 12, color: "var(--text-3)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}
              >
                Clear all
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 24, flex: 1 }}>
              {items.length > 0 ? items.map((item, i) => (
                <div
                  key={i}
                  onClick={() => toggleItem(i)}
                  style={{
                    display: "flex", flexDirection: "column", gap: 4,
                    background: item.selected ? "var(--bg-3)" : "transparent",
                    border: `1px solid ${item.selected ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: 8, padding: "10px 14px",
                    cursor: "pointer", width: "100%",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: 14, color: item.selected ? "var(--text-1)" : "var(--text-3)" }}>{item.name}</strong>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", border: `1px solid ${item.selected ? "var(--accent)" : "var(--border)"}`, background: item.selected ? "var(--accent)" : "transparent" }} />
                  </div>
                  {item.reason && <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{item.reason}</div>}
                  {!item.reason && <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>Selected for your nutrition goal</div>}
                </div>
              )) : (
                <div style={{ color: "var(--text-3)", fontSize: 13, textAlign: "center", width: "100%", padding: "20px 0" }}>
                  List is empty. Add from recommendations or log meals.
                </div>
              )}
            </div>

            {/* Stores info */}
            {selectedItems.length > 0 && (
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, fontSize: 12, color: "var(--text-3)", textAlign: "center", fontStyle: "italic" }}>
                Items available on Zepto, Blinkit, Swiggy Instamart, & BigBasket
              </div>
            )}
          </div>

          {/* Recs */}
          {recommendations.length > 0 && (
            <div className="card-accent" style={{ padding: 20 }}>
              <div className="section-label" style={{ color: "var(--accent)", marginBottom: 16 }}>Recommended for you</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {recommendations.map(rec => (
                  <div key={rec.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)" }}>{rec.name}</div>
                      <div style={{ fontSize: 11, color: "var(--text-3)" }}>{rec.reason}</div>
                    </div>
                    <button
                      onClick={() => addRecommended(rec.name)}
                      className="btn"
                      style={{ padding: "4px 10px", fontSize: 11, background: "var(--bg-3)", border: "1px solid var(--border)" }}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Scan */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* AI Scan */}
          <div className="card" style={{ padding: 20 }}>
            <div className="section-label" style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <ScanIcon /> Cart Scanner (BETA)
            </div>
            {!scanImage ? (
              <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", background: "var(--bg-3)", padding: "32px 20px", borderRadius: 8, border: "2px dashed var(--border)", textAlign: "center" }}>
                <CameraIcon />
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>Upload Cart Screenshot</span>
                <span style={{ fontSize: 12, color: "var(--text-3)" }}>Tap to select an image (Max 4MB)</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
              </label>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ position: "relative" }}>
                   <img src={scanImage} alt="Cart Preview" style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: 8, opacity: 0.9 }} />
                   <button onClick={() => setScanImage(null)} style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.6)", border: "none", color: "#fff", cursor: "pointer", fontSize: 11, padding: "4px 8px", borderRadius: 4 }}>
                     Remove
                   </button>
                </div>
                <button
                  className="btn btn-primary"
                  onClick={handleScan}
                  disabled={scanning}
                  style={{ width: "100%", padding: "12px", fontSize: 14 }}
                >
                  {scanning ? "Scanning..." : "Scan Uploaded Cart"}
                </button>
              </div>
            )}

            {scanResult && (
              <div className="animate-scaleIn" style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
                <div style={{ background: "rgba(249,115,22,0.1)", padding: "10px 14px", borderRadius: 8, marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", marginBottom: 4 }}>AI JUDGMENT</div>
                  <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.4 }}>{scanResult.judgment}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {scanResult.suggestions?.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <div className="num-badge" style={{ width: 16, height: 16, fontSize: 9 }}>+</div>
                      <div style={{ fontSize: 12 }}>
                        <strong style={{ color: "var(--text-1)" }}>{s.item}</strong>: <span style={{ color: "var(--text-3)" }}>{s.reason}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .card { border-radius: 0; border-left: none; border-right: none; }
        }
      `}</style>
    </div>
  );
}