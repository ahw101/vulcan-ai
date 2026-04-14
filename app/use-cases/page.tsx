"use client";
import Nav from "@/components/Nav";
import { useRouter } from "next/navigation";

const CASES = [
  { icon:"💻", category:"Development", title:"Code faster", desc:"Generate boilerplate, debug errors, review PRs, write tests, and get architecture advice from the best coding models including Claude Sonnet, GPT-5.4, and DeepSeek.", examples:["Generate a REST API in FastAPI","Debug this TypeScript error","Review my React component","Explain this algorithm"] },
  { icon:"✍️", category:"Writing", title:"Write better", desc:"Draft emails, write blog posts, create marketing copy, proofread documents, and get feedback on your writing style — all with context-aware AI.", examples:["Write a cold outreach email","Improve this blog intro","Summarise this document","Write product descriptions"] },
  { icon:"📚", category:"Learning", title:"Learn anything", desc:"Get clear, accurate explanations of complex topics. From quantum physics to tax law, Vulcan AI breaks down difficult subjects into digestible answers.", examples:["Explain neural networks","How does compound interest work?","Teach me basic Japanese","What is mRNA technology?"] },
  { icon:"📊", category:"Analysis", title:"Analyse data", desc:"Paste in spreadsheets, reports, or raw data and ask Vulcan AI to find patterns, summarise findings, and suggest next steps.", examples:["Analyse this sales data","Find trends in this dataset","Summarise this report","Compare these metrics"] },
  { icon:"🎨", category:"Creativity", title:"Create boldly", desc:"Brainstorm ideas, write fiction, generate scripts, create social media content, and produce creative work at scale.", examples:["Write a short story about...","Brainstorm startup ideas","Create a YouTube script","Write 10 tweet ideas"] },
  { icon:"🏢", category:"Business", title:"Move faster", desc:"Draft contracts, write proposals, create business plans, prepare for meetings, and get strategic advice without expensive consultants.", examples:["Draft a client proposal","Write a business plan outline","Prepare interview questions","Review this contract clause"] },
];

export default function UseCasesPage() {
  const router = useRouter();
  return (
    <div className="marketing-bg">
      <div className="marketing-hero-glow" />
      <Nav />
      <section className="section">
        <div className="marketing-container" style={{ textAlign:"center" }}>
          <div className="section-tag">Use Cases</div>
          <h1 className="page-title">What can you do<br/>with Vulcan AI?</h1>
          <p className="page-subtitle" style={{ margin:"16px auto 0" }}>From coding to creativity, analysis to writing — Vulcan AI handles it all with the right model for each job.</p>
        </div>
      </section>
      <section className="section-sm">
        <div className="marketing-container">
          <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
            {CASES.map((c, i) => (
              <div key={c.title} className="card" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32, alignItems:"center", flexDirection: i%2===1?"row-reverse":"row" }}>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"var(--accent-l)", letterSpacing:".1em", textTransform:"uppercase", marginBottom:8 }}>{c.category}</div>
                  <div style={{ fontSize:32, marginBottom:10 }}>{c.icon}</div>
                  <h3 style={{ fontSize:22, fontWeight:800, color:"var(--text-1)", marginBottom:12, letterSpacing:"-.02em" }}>{c.title}</h3>
                  <p style={{ fontSize:14, color:"var(--text-2)", lineHeight:1.75 }}>{c.desc}</p>
                </div>
                <div style={{ background:"var(--surface-2)", borderRadius:12, padding:20, border:"1px solid var(--border)" }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"var(--text-3)", letterSpacing:".08em", textTransform:"uppercase", marginBottom:12 }}>Try asking:</p>
                  <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                    {c.examples.map(ex => (
                      <div key={ex} style={{ fontSize:13, color:"var(--text-2)", padding:"8px 12px", background:"var(--surface)", borderRadius:8, border:"1px solid var(--border)" }}>
                        "{ex}"
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-sm" style={{ textAlign:"center" }}>
        <div className="marketing-container">
          <h2 className="page-title" style={{ fontSize:"clamp(22px,4vw,32px)", marginBottom:16 }}>Start your first conversation</h2>
          <p style={{ color:"var(--text-2)", marginBottom:28, fontSize:15 }}>100 free credits waiting for you.</p>
          <button className="btn btn-primary" style={{ padding:"14px 36px", fontSize:15 }} onClick={() => router.push("/sign-in")}>Get started free</button>
        </div>
      </section>
      <footer className="marketing-footer">Vulcan AI © 2025 — by ahw101</footer>
    </div>
  );
}
