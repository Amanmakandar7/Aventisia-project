const Modal = ({ open, setOpen }) => {
  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: "rgba(10, 10, 30, 0.55)", backdropFilter: "blur(2px)" }}
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Right Panel */}
      <div
        className={`fixed top-0 right-0 h-full z-50 transform transition-all duration-300 ease-in-out flex flex-col`}
        style={{
          width: "420px",
          background: "#ffffff",
          boxShadow: open ? "-8px 0 40px rgba(79,70,229,0.13), -2px 0 12px rgba(0,0,0,0.08)" : "none",
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Header */}
        <div
          className="flex justify-between items-center px-6 py-5"
          style={{
            borderBottom: "1.5px solid #f0efff",
            background: "linear-gradient(90deg, #fafafe 0%, #f5f3ff 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-lg"
              style={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #6366f1 0%, #4F46E5 100%)",
                boxShadow: "0 2px 8px rgba(99,102,241,0.28)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#1e1b4b", letterSpacing: "-0.01em" }}>
                Create Knowledge Base
              </h2>
              <p style={{ fontSize: 11.5, color: "#9ca3af", marginTop: 1 }}>Configure your new knowledge store</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="flex items-center justify-center rounded-lg transition-all"
            style={{
              width: 32,
              height: 32,
              background: "#f3f4f6",
              color: "#6b7280",
              border: "none",
              cursor: "pointer",
              fontSize: 15,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#ede9fe"; e.currentTarget.style.color = "#4F46E5"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#f3f4f6"; e.currentTarget.style.color = "#6b7280"; }}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-6" style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Name Field */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#4b5563", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Name
            </label>
            <input
              placeholder="e.g. Product Documentation"
              style={{
                width: "100%",
                border: "1.5px solid #e5e7eb",
                padding: "10px 14px",
                borderRadius: 10,
                fontSize: 14,
                color: "#111827",
                outline: "none",
                background: "#fafafa",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.background = "#fff"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.10)"; }}
              onBlur={e => { e.target.style.borderColor = "#e5e7eb"; e.target.style.background = "#fafafa"; e.target.style.boxShadow = "none"; }}
            />
          </div>

          {/* Description Field */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#4b5563", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Description
            </label>
            <textarea
              placeholder="Briefly describe what this knowledge base contains..."
              rows={4}
              style={{
                width: "100%",
                border: "1.5px solid #e5e7eb",
                padding: "10px 14px",
                borderRadius: 10,
                fontSize: 14,
                color: "#111827",
                outline: "none",
                background: "#fafafa",
                resize: "none",
                boxSizing: "border-box",
                fontFamily: "inherit",
                transition: "border-color 0.2s",
              }}
              onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.background = "#fff"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.10)"; }}
              onBlur={e => { e.target.style.borderColor = "#e5e7eb"; e.target.style.background = "#fafafa"; e.target.style.boxShadow = "none"; }}
            />
          </div>

          {/* Vector Store Field */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#4b5563", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Vector Store
            </label>
            <div style={{ position: "relative" }}>
              <select
                style={{
                  width: "100%",
                  border: "1.5px solid #e5e7eb",
                  padding: "10px 14px",
                  borderRadius: 10,
                  fontSize: 14,
                  color: "#111827",
                  outline: "none",
                  background: "#fafafa",
                  appearance: "none",
                  cursor: "pointer",
                  boxSizing: "border-box",
                }}
                onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.10)"; }}
                onBlur={e => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
              >
                <option>Qdrant</option>
              </select>
              <svg style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Embedding Model Field */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#4b5563", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Embedding Model
            </label>
            <div style={{ position: "relative" }}>
              <select
                style={{
                  width: "100%",
                  border: "1.5px solid #e5e7eb",
                  padding: "10px 14px",
                  borderRadius: 10,
                  fontSize: 14,
                  color: "#111827",
                  outline: "none",
                  background: "#fafafa",
                  appearance: "none",
                  cursor: "pointer",
                  boxSizing: "border-box",
                }}
                onFocus={e => { e.target.style.borderColor = "#6366f1"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.10)"; }}
                onBlur={e => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
              >
                <option>text-embedding-ada-002</option>
              </select>
              <svg style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div
          className="px-6 py-4"
          style={{ borderTop: "1.5px solid #f0efff", background: "#fafafe", display: "flex", gap: 10 }}
        >
          <button
            onClick={() => setOpen(false)}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: 10,
              border: "1.5px solid #e5e7eb",
              background: "#fff",
              color: "#6b7280",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#d1d5db"; e.currentTarget.style.background = "#f9fafb"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.background = "#fff"; }}
          >
            Cancel
          </button>
          <button
            style={{
              flex: 2,
              padding: "10px 0",
              borderRadius: 10,
              border: "none",
              background: "linear-gradient(135deg, #6366f1 0%, #4F46E5 100%)",
              color: "#fff",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 2px 12px rgba(79,70,229,0.25)",
              transition: "all 0.15s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(79,70,229,0.38)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 12px rgba(79,70,229,0.25)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Create Knowledge Base
          </button>
        </div>
      </div>
    </>
  );
};

export default Modal;