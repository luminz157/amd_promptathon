// GroceryPage.jsx – standalone grocery tab page (no emojis, SVG icons only)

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
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const STORES = (firstItem) => [
  {
    name: "Blinkit",
    tagline: "10 min delivery",
    accent: "#F0C929",
    textColor: "#111",
    Icon: ZapIcon,
    url: `https://blinkit.com/s/?q=${encodeURIComponent(firstItem || "vegetables")}`,
  },
  {
    name: "Zepto",
    tagline: "10 min delivery",
    accent: "#8B5CF6",
    textColor: "#fff",
    Icon: ZapIcon,
    url: `https://www.zeptonow.com/search?query=${encodeURIComponent(firstItem || "vegetables")}`,
  },
  {
    name: "Swiggy Instamart",
    tagline: "15–30 min delivery",
    accent: "#FC8019",
    textColor: "#fff",
    Icon: TruckIcon,
    url: `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(firstItem || "vegetables")}`,
  },
  {
    name: "BigBasket",
    tagline: "Scheduled delivery",
    accent: "#84C225",
    textColor: "#fff",
    Icon: BasketIcon,
    url: `https://www.bigbasket.com/ps/?q=${encodeURIComponent(firstItem || "vegetables")}`,
  },
];

export default function GroceryPage({ groceryItems = [], goalLabel }) {
  const firstItem = groceryItems[0] || "vegetables";
  const stores = STORES(firstItem);

  if (groceryItems.length === 0) {
    return (
      <div className="animate-fadeUp" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", padding: "60px 0" }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20,
          background: "var(--bg-3)", border: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 24px", color: "var(--text-3)"
        }}>
          <CartIcon />
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12, color: "var(--text-1)" }}>No grocery list yet</h2>
        <p style={{ color: "var(--text-2)", fontSize: 15, maxWidth: 400, margin: "0 auto 32px" }}>
          Analyze your daily journal first — we'll generate a personalized grocery list based on your goal.
        </p>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.15)",
          borderRadius: 10, padding: "12px 20px", color: "var(--accent)", fontSize: 13, fontWeight: 600
        }}>
          <InfoIcon />
          Go to Journal tab, log meals, and tap "Analyze My Day"
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeUp" style={{ maxWidth: 800, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: "var(--text-1)" }}>
          Your <span style={{ color: "var(--accent)" }}>Grocery</span> List
        </h2>
        <p style={{ color: "var(--text-2)" }}>
          {goalLabel ? <>Tailored for: <strong style={{ color: "var(--text-1)" }}>{goalLabel}</strong></> : "Based on your daily journal analysis"}
        </p>
      </div>

      {/* Items */}
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div className="section-label" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ClipboardIcon />
            {groceryItems.length} items to pick up
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {groceryItems.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: 10, padding: "8px 14px", fontSize: 14, color: "var(--text-1)",
              fontWeight: 500
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: 4,
                border: "1.5px solid var(--border-strong)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--accent)", flexShrink: 0
              }}>
                <CheckIcon />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Store Cards */}
      <div className="section-label" style={{ marginBottom: 16 }}>Order from</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 14, marginBottom: 24 }}>
        {stores.map(store => (
          <a
            key={store.name}
            href={store.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            style={{
              padding: 20,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 16,
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = store.accent;
              e.currentTarget.style.boxShadow = `0 4px 20px ${store.accent}22`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{
              width: 48, height: 48, borderRadius: 12, flexShrink: 0,
              background: store.accent, color: store.textColor,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <store.Icon />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-1)", marginBottom: 2 }}>{store.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-3)" }}>{store.tagline}</div>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              background: store.accent, color: store.textColor,
              borderRadius: 8, padding: "7px 14px",
              fontSize: 13, fontWeight: 700, flexShrink: 0
            }}>
              Order <ExternalLinkIcon />
            </div>
          </a>
        ))}
      </div>

      <div style={{
        fontSize: 12, color: "var(--text-3)", textAlign: "center",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6
      }}>
        <InfoIcon />
        Opens the store's app or website. Search each item to add to cart.
      </div>
    </div>
  );
}