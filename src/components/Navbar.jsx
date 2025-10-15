export default function Navbar({ title = "SLU-Stagram" }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        background: "white",
        borderBottom: "1px solid #dbdbdb",
        padding: "12px 16px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
      aria-label="app navigation"
    >
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <h1 style={{ 
          fontSize: "22px", 
          margin: 0,
          color: "#262626",
          fontWeight: "600",
          fontFamily: "cursive, sans-serif"
        }}>
          📸 {title}
        </h1>
        <div style={{ display: "flex", gap: 8 }}>
          <button 
            aria-label="Upload (placeholder)" 
            disabled
            style={{
              background: "#f5f5f5",
              border: "1px solid #dbdbdb",
              borderRadius: "6px",
              padding: "6px 10px",
              color: "#8e8e8e",
              fontSize: "12px"
            }}
          >
            ⬆︎ Upload
          </button>
          <button 
            aria-label="Messages (placeholder)" 
            disabled
            style={{
              background: "#f5f5f5",
              border: "1px solid #dbdbdb",
              borderRadius: "6px",
              padding: "6px 10px",
              color: "#8e8e8e",
              fontSize: "12px"
            }}
          >
            ✉︎
          </button>
        </div>
      </div>
    </header>
  );
}
