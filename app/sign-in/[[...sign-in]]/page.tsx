import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d0f14", fontFamily: "'Inter', sans-serif" }}>
      {/* Subtle glow */}
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(107,99,246,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none" style={{ filter: "drop-shadow(0 0 8px rgba(107,99,246,0.6))" }}>
            <circle cx="20" cy="20" r="17" stroke="rgba(107,99,246,0.5)" strokeWidth="1.5" fill="rgba(107,99,246,0.07)"/>
            <circle cx="20" cy="20" r="9"  stroke="rgba(107,99,246,0.3)" strokeWidth="1" fill="none"/>
            <circle cx="20" cy="20" r="3.5" fill="rgba(107,99,246,0.95)"/>
            <line x1="20" y1="3"  x2="20" y2="9"  stroke="rgba(107,99,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="20" y1="31" x2="20" y2="37" stroke="rgba(107,99,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="3"  y1="20" x2="9"  y2="20" stroke="rgba(107,99,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="31" y1="20" x2="37" y2="20" stroke="rgba(107,99,246,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 16, color: "#eeeef2", letterSpacing: "-0.01em" }}>Vulcan AI</span>
        </div>

        <SignIn
          appearance={{
            variables: {
              colorPrimary: "#6b63f6",
              colorBackground: "#181b23",
              colorText: "#eeeef2",
              colorTextSecondary: "#8b8fa8",
              colorInputBackground: "#1e2130",
              colorInputText: "#eeeef2",
              colorTextOnPrimaryBackground: "#ffffff",
              borderRadius: "10px",
              fontFamily: "'Inter', -apple-system, sans-serif",
              fontSize: "14px",
            },
            elements: {
              card: {
                background: "#181b23",
                border: "1px solid #2e3248",
                boxShadow: "0 8px 48px rgba(0,0,0,0.5)",
                borderRadius: "14px",
                padding: "28px",
              },
              headerTitle: {
                fontFamily: "'Inter', sans-serif",
                fontWeight: "700",
                fontSize: "20px",
                color: "#eeeef2",
                letterSpacing: "-0.02em",
              },
              headerSubtitle: {
                fontFamily: "'Inter', sans-serif",
                color: "#8b8fa8",
                fontSize: "13.5px",
              },
              socialButtonsBlockButton: {
                border: "1px solid #2e3248",
                background: "#1e2130",
                color: "#eeeef2",
                fontFamily: "'Inter', sans-serif",
                fontWeight: "500",
                fontSize: "13.5px",
                borderRadius: "8px",
              },
              formFieldInput: {
                background: "#1e2130",
                border: "1px solid #2e3248",
                color: "#eeeef2",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                borderRadius: "8px",
              },
              formButtonPrimary: {
                background: "#6b63f6",
                fontFamily: "'Inter', sans-serif",
                fontWeight: "600",
                fontSize: "14px",
                borderRadius: "8px",
                boxShadow: "0 4px 16px rgba(107,99,246,0.3)",
              },
              footerActionLink: {
                color: "#6b63f6",
                fontFamily: "'Inter', sans-serif",
              },
              identityPreviewText: {
                fontFamily: "'Inter', sans-serif",
                color: "#eeeef2",
              },
              formFieldLabel: {
                fontFamily: "'Inter', sans-serif",
                color: "#8b8fa8",
                fontSize: "12.5px",
                fontWeight: "500",
              },
              dividerText: {
                fontFamily: "'Inter', sans-serif",
                color: "#4a4e65",
                fontSize: "12px",
              },
            },
          }}
        />
      </div>
    </div>
  );
}
