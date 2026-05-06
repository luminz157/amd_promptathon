import { useState, useEffect } from "react";
import GoalSelector from "./components/GoalSelector";
import FoodLog from "./components/FoodLog";
import FoodSearch from "./components/FoodSearch";
import GroceryPage from "./components/GroceryPage";

// SVG Icon components
const TargetIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
  </svg>
);
const JournalIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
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
const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const NudgeLogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const AlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const TABS = [
  { id: "goal",    label: "Goal",     Icon: TargetIcon },
  { id: "log",     label: "Journal",  Icon: JournalIcon },
  { id: "search",  label: "Search",   Icon: SearchIcon },
  { id: "grocery", label: "Grocery",  Icon: CartIcon },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("goal");
  const [selectedGoal, setSelectedGoal] = useState(() => localStorage.getItem("nudge_goalId") || "");
  const [goalLabel, setGoalLabel] = useState(() => localStorage.getItem("nudge_goalLabel") || "");
  const [theme, setTheme] = useState(() => localStorage.getItem("nudge_theme") || "dark");
  const [groceryItems, setGroceryItems] = useState(() => {
    const saved = localStorage.getItem("nudge_grocery");
    return saved ? JSON.parse(saved) : [];
  });
  const [mealLogs, setMealLogs] = useState(() => {
    const saved = localStorage.getItem("nudge_meals");
    return saved ? JSON.parse(saved) : { breakfast: "", lunch: "", snacks: "", dinner: "" };
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nudge_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("nudge_goalId", selectedGoal);
    localStorage.setItem("nudge_goalLabel", goalLabel);
  }, [selectedGoal, goalLabel]);

  useEffect(() => {
    localStorage.setItem("nudge_grocery", JSON.stringify(groceryItems));
  }, [groceryItems]);

  useEffect(() => {
    localStorage.setItem("nudge_meals", JSON.stringify(mealLogs));
  }, [mealLogs]);

  const handleGoalSet = (goal, label) => {
    setSelectedGoal(goal);
    setGoalLabel(label);
    setTimeout(() => setActiveTab("log"), 400);
  };

  const handleGroceryReady = (items) => {
    setGroceryItems(items);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div className="orb" style={{ width: "40vw", height: "40vw", top: "-10vw", right: "-10vw", background: "var(--accent)" }} />
      <div className="orb" style={{ width: "30vw", height: "30vw", bottom: "-5vw", left: "-5vw", background: "#ea580c" }} />

      {/* Nav bar */}
      <header style={{
        background: "var(--nav-bg)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, background: "var(--accent)", borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 16px rgba(249,115,22,0.2)"
            }}>
              <NudgeLogoIcon />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em", color: "var(--text-1)" }}>Nudge</div>
              <div style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 500 }}>AI Nutrition</div>
            </div>
          </div>

          {/* Tabs + Theme Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="btn"
                style={{
                  background: activeTab === tab.id ? "var(--bg-3)" : "transparent",
                  color: activeTab === tab.id ? "var(--accent)" : "var(--text-2)",
                  padding: "8px 14px",
                  position: "relative"
                }}
              >
                <tab.Icon />
                <span className="hide-mobile">{tab.label}</span>
                {/* Grocery badge */}
                {tab.id === "grocery" && groceryItems.length > 0 && (
                  <span style={{
                    position: "absolute", top: 4, right: 4,
                    width: 8, height: 8, borderRadius: "50%",
                    background: "var(--accent)"
                  }} />
                )}
              </button>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
              className="btn"
              style={{
                background: "var(--bg-3)",
                color: "var(--text-2)",
                padding: "8px 12px",
                marginLeft: 4,
                border: "1px solid var(--border)"
              }}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, position: "relative", zIndex: 1, padding: "40px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {!selectedGoal && activeTab !== "goal" && (
            <div className="animate-fadeUp" style={{
              background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)",
              padding: "16px 24px", borderRadius: 12, marginBottom: 32, display: "flex",
              alignItems: "center", gap: 16, color: "#FB923C", fontSize: 14
            }}>
              <AlertIcon />
              <span>Please set a goal before using other features.</span>
              <button
                onClick={() => setActiveTab("goal")}
                style={{ marginLeft: "auto", background: "var(--accent)", color: "white", border: "none", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontWeight: 600 }}
              >
                Set Goal
              </button>
            </div>
          )}

          {activeTab === "goal"    && <GoalSelector selectedGoal={selectedGoal} onGoalSet={handleGoalSet} />}
          {activeTab === "log"     && <FoodLog selectedGoal={selectedGoal} goalLabel={goalLabel} onGroceryReady={handleGroceryReady} mealLogs={mealLogs} setMealLogs={setMealLogs} />}
          {activeTab === "search"  && <FoodSearch selectedGoal={selectedGoal} goalLabel={goalLabel} />}
          {activeTab === "grocery" && <GroceryPage groceryItems={groceryItems} selectedGoal={selectedGoal} goalLabel={goalLabel} />}
        </div>
      </main>

      {/* Footer */}
      <footer style={{ padding: "40px 24px", borderTop: "1px solid var(--border)", textAlign: "center" }}>
        <div style={{ color: "var(--text-3)", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <ShieldIcon />
          Nudge Diet AI &bull; Private &amp; Secure
        </div>
      </footer>

      <style>{`
        @media (max-width: 600px) { .hide-mobile { display: none; } }
      `}</style>
    </div>
  );
}