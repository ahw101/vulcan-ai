"use client";
import Nav from "@/components/Nav";

const REASONS = [
  { icon:"🧠", title:"Frontier intelligence", desc:"Access Claude Opus 4.6, GPT-5.4, Gemini 3 Pro and the newest models as soon as they launch — no waiting, no separate subscriptions." },
  { icon:"🔒", title:"Your data stays yours", desc:"Conversations are stored locally in your browser. We never train on your chats. Your ideas remain private." },
  { icon:"⚡", title:"Blazing fast responses", desc:"Our infrastructure is optimised for speed. Most responses begin streaming in under a second." },
  { icon:"🎨", title:"Beautiful by design", desc:"A thoughtfully designed interface that gets out of your way. Four themes, clean typography, zero clutter." },
  { icon:"🔄", title:"Fair usage model", desc:"100 credits every 2 hours, auto-regenerating. No surprise bills. No credit card required to start." },
  { icon:"🛠", title:"Built for power users", desc:"Custom system instructions, model switching mid-session, markdown output, code highlighting — it all just works." },
];

const COMPARISONS = [
  { feature:"Multiple AI models", vulcan:true, chatgpt:false, claude:false },
  { feature:"Auto-regenerating credits", vulcan:true, chatgpt:false, claude:false },
  { feature:"Local conversation storage", vulcan:true, chatgpt:false, claude:false },
  { feature:"Custom instructions", vulcan:true, chatgpt:true, claude:true },
  { feature:"Markdown rendering", vulcan:true, chatgpt:true, claude:true },
  { feature:"No subscription required", vulcan:true, chatgpt:false, claude:false },
  { feature:"Dark / light / custom themes", vulcan:true, chatgpt:false, claude:false },
];

export default function WhyUsPage() {
  return (
    <div className="marketing-bg">
      <div className="marketing-hero-glow" />
      <Nav />
      <section className="section">
        <div className="marketing-container" style={{ textAlign:"center" }}>
          <div className="section-tag">Why Vulcan AI</div>
          <h1 className="page-title">The smarter choice<br/>for AI power users</h1>
          <p className="page-subtitle" style={{ margin:"16px auto 0" }}>We built Vulcan AI because we were frustrated with the fragmentation of AI tools. Here's why thousands of users made the switch.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="marketing-container">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:16 }}>
            {REASONS.map(r => (
              <div key={r.title} className="card">
                <div style={{ fontSize:32, marginBottom:14 }}>{r.icon}</div>
                <h3 style={{ fontWeight:700, fontSize:16, color:"var(--text-1)", marginBottom:8 }}>{r.title}</h3>
                <p style={{ fontSize:13.5, color:"var(--text-2)", lineHeight:1.65 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="marketing-container">
          <div style={{ textAlign:"center", marginBottom:40 }}>
            <div className="section-tag">Comparison</div>
            <h2 className="page-title" style={{ fontSize:"clamp(22px,4vw,36px)" }}>How we stack up</h2>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ borderBottom:"1px solid var(--border)" }}>
                  <th style={{ padding:"12px 16px", textAlign:"left", color:"var(--text-2)", fontWeight:600, fontSize:13 }}>Feature</th>
                  <th style={{ padding:"12px 16px", textAlign:"center", color:"#8b5cf6", fontWeight:700, fontSize:13 }}>Vulcan AI</th>
                  <th style={{ padding:"12px 16px", textAlign:"center", color:"var(--text-3)", fontWeight:500, fontSize:13 }}>ChatGPT</th>
                  <th style={{ padding:"12px 16px", textAlign:"center", color:"var(--text-3)", fontWeight:500, fontSize:13 }}>Claude.ai</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISONS.map((row, i) => (
                  <tr key={row.feature} style={{ borderBottom:"1px solid var(--border)", background: i % 2 === 0 ? "transparent" : "var(--surface)" }}>
                    <td style={{ padding:"12px 16px", fontSize:13.5, color:"var(--text-1)" }}>{row.feature}</td>
                    <td style={{ padding:"12px 16px", textAlign:"center" }}>{row.vulcan ? "✅" : "❌"}</td>
                    <td style={{ padding:"12px 16px", textAlign:"center" }}>{row.chatgpt ? "✅" : "❌"}</td>
                    <td style={{ padding:"12px 16px", textAlign:"center" }}>{row.claude ? "✅" : "❌"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <footer className="marketing-footer">Vulcan AI © 2025 — by ahw101</footer>
    </div>
  );
}
