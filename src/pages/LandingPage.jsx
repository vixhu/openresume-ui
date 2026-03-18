import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
        --bg: #f3eacf8d;
        --bg2: #ffffff;
        --bg3: #eee9df;
        --ink: #1a1614;
        --ink2: #3d3530;
        --muted: black;
        --muted2: #b0a89e;
        --accent: #d4580a;
        --accent2: #f07239;
        --accent3: white;
        --green: #2a7d4f;
        --border: rgba(26, 22, 20, 0.09);
        --border2: rgba(26, 22, 20, 0.16);
        --serif: "Instrument Serif", Georgia, serif;
        --sans: "Geist", system-ui, sans-serif;
        --r: 14px;
      }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  .lp-banner {
    background: #f3eacf8d;;
    padding: 9px 20px;
    text-align: center;
    font-size: 13px;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .lp-banner a { color: #000; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
  .lp-banner-dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; flex-shrink: 0; animation: lp-pulse 2s infinite; }
  @keyframes lp-pulse { 0%,100%{opacity:1} 50%{opacity:.45} }

  .lp-nav {
    position: sticky; top: 37px; z-index: 99;
    background: var(--accent);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .lp-nav-logo { font-family: var(--serif); font-size: 21px; color: var(--ink); display: flex; align-items: center; gap: 7px; letter-spacing: -0.3px; cursor: pointer; text-decoration: none; }
  .lp-nav-dot { width:7px; height:7px; border-radius:50%; background:var(--bg2); }
  .lp-nav-links { display:flex; gap:28px; list-style:none; }
  .lp-nav-links a { color:var(--muted); text-decoration:none; font-size:14px; transition:color .2s; }
  .lp-nav-links a:hover { color:var(--ink); }
  .lp-nav-right { display:flex; align-items:center; gap:16px; }
  .lp-nav-signin { color:var(--muted); font-size:14px; text-decoration:none; transition:color .2s; cursor:pointer; background:none; border:none; font-family:var(--sans); }
  .lp-nav-signin:hover { color:var(--ink); }

  .lp-btn-primary { background:var(--ink); color:#f7f4ee; border:none; padding:8px 18px; border-radius:var(--r); font-size:13.5px; font-weight:500; font-family:var(--sans); cursor:pointer; transition:background .2s,transform .15s; }
  .lp-btn-primary:hover { background:var(--ink2); transform:translateY(-1px); }
  .lp-btn-accent { background:var(--accent3); color:#000; border:none; padding:8px 18px; border-radius:var(--r); font-size:13.5px; font-weight:500; font-family:var(--sans); cursor:pointer; transition:background .2s,transform .15s; }
  .lp-btn-accent:hover { background:var(--accent2); transform:translateY(-1px); }
  .lp-btn-ghost { background:transparent; color:var(--ink2); border:1.5px solid var(--border2); padding:8px 18px; border-radius:var(--r); font-size:13.5px; font-family:var(--sans); cursor:pointer; transition:all .2s; }
  .lp-btn-ghost:hover { border-color:var(--ink); transform:translateY(-1px); }

  @media(max-width:768px){.lp-nav-links,.lp-nav-signin{display:none!important}}

  .lp-hero { padding: clamp(60px,10vw,120px) clamp(16px,5vw,80px) clamp(60px,8vw,100px); position:relative; overflow:hidden; }
  .lp-hero::before { content:""; position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle,rgba(212,88,10,.1) 0%,transparent 70%); top:-180px; right:-100px; pointer-events:none; }
  .lp-hero-inner { max-width:1100px; margin:0 auto; display:grid; grid-template-columns:1fr 1fr; gap:clamp(40px,6vw,90px); align-items:center; }
  @media(max-width:820px){.lp-hero-inner{grid-template-columns:1fr;gap:48px}}

  .lp-hero-badge { display:inline-flex; align-items:center; gap:7px; background:rgba(212,88,10,.09); border:1px solid rgba(212,88,10,.22); border-radius:100px; padding:4px 14px 4px 7px; font-size:12px; color:var(--accent); font-weight:500; margin-bottom:22px; }
  .lp-hero h1 { font-family:var(--serif); font-size:clamp(40px,5.5vw,68px); line-height:1.08; letter-spacing:-1.2px; color:var(--ink); margin-bottom:20px; }
  .lp-hero h1 em { font-style:italic; color:var(--accent); }
  .lp-hero-sub { font-size:clamp(15px,1.8vw,17px); color:var(--muted); line-height:1.75; max-width:420px; margin-bottom:34px; font-weight:300; }
  .lp-hero-ctas { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .lp-hero-trust { margin-top:22px; font-size:12px; color:var(--muted2); }

  .lp-hero-mockup { position:relative; height:480px; }
  @media(max-width:820px){.lp-hero-mockup{height:320px}}
  .lp-resume-card { background:#fff; border-radius:14px; padding:26px 22px; width:270px; position:absolute; box-shadow:0 28px 70px rgba(26,22,20,.14),0 0 0 1px rgba(26,22,20,.05); animation:lp-floatA 6s ease-in-out infinite; }
  .lp-resume-card.back { transform:rotate(-4deg) translate(-18px,18px); opacity:.45; z-index:0; animation:lp-floatB 6s ease-in-out infinite; animation-delay:-3s; }
  .lp-resume-card.front { z-index:1; top:36px; left:36px; }
  @keyframes lp-floatA{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes lp-floatB{0%,100%{transform:rotate(-4deg) translate(-18px,18px)}50%{transform:rotate(-4deg) translate(-18px,10px)}}

  .lp-rc-stripe { height:4px; background:var(--accent); border-radius:2px; margin-bottom:16px; width:48px; }
  .lp-rc-name { font-family:var(--serif); font-size:17px; color:var(--ink); }
  .lp-rc-title { font-size:10px; color:var(--muted); text-transform:uppercase; letter-spacing:1px; margin-top:2px; margin-bottom:14px; }
  .lp-rc-divider { height:1px; background:var(--bg3); margin-bottom:12px; }
  .lp-rc-section { margin-bottom:11px; }
  .lp-rc-label { font-size:8px; text-transform:uppercase; letter-spacing:1.5px; color:var(--muted2); margin-bottom:5px; }
  .lp-rc-line { height:6px; background:var(--bg3); border-radius:3px; margin-bottom:4px; }
  .lp-rc-tag { display:inline-block; font-size:8px; background:rgba(212,88,10,.1); color:var(--accent); border-radius:4px; padding:3px 7px; margin:2px 2px 0 0; }

  .lp-section { padding:clamp(60px,8vw,100px) clamp(16px,5vw,80px); }
  .lp-container { max-width:1100px; margin:0 auto; }
  .lp-section-label { font-size:11px; text-transform:uppercase; letter-spacing:2px; color:var(--accent); font-weight:600; margin-bottom:16px; }
  .lp-section-h2 { font-family:var(--serif); font-size:clamp(30px,4vw,52px); line-height:1.1; letter-spacing:-.8px; color:var(--ink); margin-bottom:14px; }
  .lp-section-sub { font-size:16px; color:var(--muted); font-weight:300; max-width:520px; line-height:1.75; }
  hr.lp-divider { border:none; border-top:1px solid var(--border); margin:0 clamp(16px,5vw,80px); }

  .lp-proof { padding:48px 0; border-top:1px solid var(--border); border-bottom:1px solid var(--border); overflow:hidden; }
  .lp-proof-label { text-align:center; font-size:11px; text-transform:uppercase; letter-spacing:2px; color:var(--muted2); margin-bottom:28px; }
  .lp-marquee { display:flex; width:max-content; animation:lp-marquee 30s linear infinite; }
  .lp-marquee-inner { display:flex; }
  @keyframes lp-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .lp-marquee-item { padding:8px 28px; border-left:1px solid var(--border); font-size:13px; color:var(--muted); white-space:nowrap; }

  .lp-value-grid,.lp-feature-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:52px; border:1.5px solid var(--border); border-radius:20px; overflow:hidden; }
  @media(max-width:820px){.lp-value-grid,.lp-feature-grid{grid-template-columns:1fr 1fr}}
  @media(max-width:520px){.lp-value-grid,.lp-feature-grid{grid-template-columns:1fr}}

  .lp-value-card,.lp-feat { padding:36px 30px; border-right:1.5px solid var(--border); border-bottom:1.5px solid var(--border); background:var(--bg2); position:relative; transition:background .25s; overflow:hidden; cursor:default; }
  .lp-value-card:hover,.lp-feat:hover { background:var(--bg); }
  .lp-value-card:nth-child(3n),.lp-feat:nth-child(3n) { border-right:none; }
  .lp-value-card:nth-last-child(-n+3),.lp-feat:nth-last-child(-n+3) { border-bottom:none; }

  .lp-vc-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:20px; }
  .lp-vc-icon { width:42px; height:42px; border-radius:11px; background:var(--bg3); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; transition:background .25s,border-color .25s,transform .25s; }
  .lp-value-card:hover .lp-vc-icon { background:var(--accent); border-color:var(--accent); transform:scale(1.07); }
  .lp-vc-icon svg { width:18px; height:18px; stroke:var(--muted); fill:none; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; transition:stroke .25s; }
  .lp-value-card:hover .lp-vc-icon svg { stroke:#fff; }
  .lp-vc-num { font-family:var(--serif); font-size:12px; color:var(--muted2); letter-spacing:.5px; }
  .lp-value-card h3 { font-size:15.5px; font-weight:600; color:var(--ink); margin-bottom:8px; letter-spacing:-.2px; }
  .lp-value-card p { font-size:13.5px; color:var(--muted); line-height:1.7; font-weight:300; }
  .lp-vc-pill { display:inline-flex; align-items:center; gap:4px; margin-top:18px; font-size:11px; font-weight:500; color:var(--accent); opacity:0; transform:translateY(5px); transition:opacity .25s,transform .25s; }
  .lp-value-card:hover .lp-vc-pill { opacity:1; transform:translateY(0); }

  .lp-templates-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:18px; margin-top:48px; }
  .lp-template-card { background:#fff; border:1.5px solid var(--border); border-radius:var(--r); padding:24px 20px; min-height:300px; cursor:pointer; transition:transform .25s,box-shadow .25s,border-color .25s; position:relative; overflow:hidden; }
  .lp-template-card::after { content:""; position:absolute; bottom:0; left:0; right:0; height:3px; background:var(--accent); transform:scaleX(0); transform-origin:left; transition:transform .3s; }
  .lp-template-card:hover { transform:translateY(-5px); box-shadow:0 20px 50px rgba(26,22,20,.12); border-color:var(--border2); }
  .lp-template-card:hover::after { transform:scaleX(1); }
  .lp-tc-badge { position:absolute; top:12px; right:12px; font-size:10px; background:var(--bg3); color:var(--muted); padding:3px 8px; border-radius:100px; text-transform:uppercase; letter-spacing:.8px; }
  .lp-tc-name { font-family:var(--serif); font-size:20px; color:var(--ink); letter-spacing:-.3px; margin-bottom:2px; }
  .lp-tc-role { font-size:9px; text-transform:uppercase; letter-spacing:1.5px; color:var(--muted2); margin-bottom:14px; }
  .lp-tc-divider { height:1px; background:var(--bg3); margin-bottom:12px; }
  .lp-tc-sh { font-size:8px; text-transform:uppercase; letter-spacing:1.5px; color:var(--muted2); margin-bottom:6px; }
  .lp-tc-bar { height:5px; background:var(--bg3); border-radius:3px; margin-bottom:5px; }
  .lp-tc-tag { display:inline-block; font-size:8px; background:rgba(212,88,10,.09); color:var(--accent); border-radius:4px; padding:2px 7px; margin:2px 2px 0 0; }

  .lp-steps { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:1px; background:var(--border); border:1.5px solid var(--border); border-radius:16px; overflow:hidden; margin-top:48px; }
  .lp-step { background:var(--bg2); padding:clamp(24px,4vw,40px) clamp(20px,3vw,36px); }
  .lp-step-num { font-family:var(--serif); font-size:44px; color:var(--bg3); line-height:1; margin-bottom:18px; display:block; }
  .lp-step h3 { font-size:16px; font-weight:600; color:var(--ink); margin-bottom:8px; }
  .lp-step p { font-size:13.5px; color:var(--muted); line-height:1.7; font-weight:300; }

  .lp-ats-compare { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:48px; }
  @media(max-width:600px){.lp-ats-compare{grid-template-columns:1fr}}
  .lp-ats-box { border-radius:var(--r); padding:26px 22px; }
  .lp-ats-box.before { background:var(--bg2); border:1.5px solid var(--border); }
  .lp-ats-box.after { background:var(--ink); }
  .lp-ats-tag { font-size:10px; text-transform:uppercase; letter-spacing:1.5px; padding:3px 9px; border-radius:100px; display:inline-block; margin-bottom:18px; }
  .lp-ats-box.before .lp-ats-tag { background:var(--bg3); color:var(--muted); }
  .lp-ats-box.after .lp-ats-tag { background:rgba(255,255,255,.12); color:rgba(255,255,255,.6); }
  .lp-al { height:7px; border-radius:4px; margin-bottom:6px; }
  .lp-ats-box.before .lp-al { background:var(--bg3); }
  .lp-ats-box.after .lp-al { background:rgba(255,255,255,.15); }
  .lp-ats-box.after .lp-al.bright { background:rgba(255,255,255,.35); }
  .lp-ats-note { margin-top:12px; font-size:11px; }
  .lp-ats-box.before .lp-ats-note { color:var(--muted2); }
  .lp-ats-box.after .lp-ats-note { color:rgba(255,255,255,.45); }

  .lp-tgrid { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:14px; margin-top:48px; }
  .lp-tcard { background:var(--bg2); border:1.5px solid var(--border); border-radius:var(--r); padding:24px; transition:transform .2s,border-color .2s; }
  .lp-tcard:hover { transform:translateY(-3px); border-color:var(--border2); }
  .lp-tcard-stars { color:var(--accent); font-size:13px; margin-bottom:12px; letter-spacing:1px; }
  .lp-tcard-quote { font-size:14.5px; color:var(--ink2); line-height:1.7; margin-bottom:18px; font-weight:300; }
  .lp-tcard-foot { display:flex; align-items:center; gap:12px; }
  .lp-tcard-avatar { width:36px; height:36px; border-radius:50%; background:var(--bg3); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:500; color:var(--muted); flex-shrink:0; }
  .lp-tcard-name { font-size:13px; font-weight:500; color:var(--ink); }
  .lp-tcard-role { font-size:11.5px; color:var(--muted2); }

  .lp-metrics { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:52px; border:1.5px solid var(--border); border-radius:20px; overflow:hidden; }
  @media(max-width:600px){.lp-metrics{grid-template-columns:1fr}}
  .lp-metric { padding:40px 36px; border-right:1.5px solid var(--border); text-align:center; }
  .lp-metric:last-child { border-right:none; }
  .lp-metric-num { font-family:var(--serif); font-size:clamp(48px,6vw,72px); color:var(--ink); line-height:1; margin-bottom:10px; letter-spacing:-2px; }
  .lp-metric-num span { font-size:.45em; color:var(--accent); letter-spacing:0; font-style:italic; }
  .lp-metric-label { font-size:13.5px; color:var(--muted); font-weight:300; }

  .lp-final-cta { background:var(--ink); text-align:center; padding:clamp(70px,10vw,120px) 24px; position:relative; overflow:hidden; }
  .lp-final-cta::before { content:""; position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle,rgba(212,88,10,.25) 0%,transparent 70%); top:-150px; left:50%; transform:translateX(-50%); }
  .lp-final-cta h2 { font-family:var(--serif); font-size:clamp(32px,5vw,60px); color:#fff; letter-spacing:-1px; line-height:1.08; margin-bottom:16px; position:relative; }
  .lp-final-cta p { font-size:16px; color:rgba(255,255,255,.55); font-weight:300; margin-bottom:34px; position:relative; }
  .lp-cta-row { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; position:relative; }

  .lp-faq-list { margin-top:48px; border:1.5px solid var(--border); border-radius:var(--r); overflow:hidden; }
  .lp-faq-item { border-bottom:1px solid var(--border); }
  .lp-faq-item:last-child { border-bottom:none; }
  .lp-faq-question { width:100%; background:none; border:none; padding:20px 24px; display:flex; align-items:center; justify-content:space-between; font-family:var(--sans); font-size:15px; font-weight:500; color:var(--ink); cursor:pointer; text-align:left; transition:background .2s; }
  .lp-faq-question:hover { background:var(--bg3); }
  .lp-faq-item.active .lp-faq-question { background:var(--bg3); }
  .lp-faq-icon { font-size:20px; color:var(--muted2); transition:transform .25s; flex-shrink:0; }
  .lp-faq-item.active .lp-faq-icon { transform:rotate(45deg); }
  .lp-faq-answer { display:none; padding:0 24px 20px; font-size:14px; color:var(--muted); line-height:1.75; font-weight:300; }
  .lp-faq-answer.open { display:block; }

  .lp-footer { background:var(--bg); padding:clamp(48px,7vw,80px) clamp(16px,5vw,80px) 32px; }
  .lp-footer-top { max-width:1100px; margin:0 auto; display:grid; grid-template-columns:2fr 1fr 1fr 1fr 1fr; gap:clamp(24px,4vw,60px); margin-bottom:48px; }
  @media(max-width:820px){.lp-footer-top{grid-template-columns:1fr 1fr;gap:32px}}
  @media(max-width:500px){.lp-footer-top{grid-template-columns:1fr}}
  .lp-footer-logo { font-family:var(--serif); font-size:20px; color:var(--ink); display:flex; align-items:center; gap:7px; letter-spacing:-.3px; margin-bottom:10px; }
  .lp-footer-tagline { font-size:13px; color:var(--muted); font-weight:300; line-height:1.7; max-width:260px; }
  .lp-footer-col h4 { font-size:12px; font-weight:600; color:var(--ink2); text-transform:uppercase; letter-spacing:1px; margin-bottom:16px; }
  .lp-footer-col ul { list-style:none; }
  .lp-footer-col ul li { margin-bottom:10px; }
  .lp-footer-col ul li a { font-size:13.5px; color:var(--muted); text-decoration:none; transition:color .2s; }
  .lp-footer-col ul li a:hover { color:var(--ink); }
  .lp-footer-bottom { max-width:1100px; margin:0 auto; padding-top:24px; border-top:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; }
  .lp-footer-copy { font-size:12.5px; color:var(--muted2); }
  .lp-footer-links { display:flex; gap:20px; }
  .lp-footer-links a { font-size:12.5px; color:var(--muted2); text-decoration:none; transition:color .2s; }
  .lp-footer-links a:hover { color:var(--ink); }

  .lp-reveal { opacity:0; transform:translateY(22px); transition:opacity .6s,transform .6s; }
  .lp-reveal.visible { opacity:1; transform:translateY(0); }
  .lp-reveal-delay-1 { transition-delay:.12s; }
  .lp-reveal-delay-2 { transition-delay:.24s; }
  .lp-reveal-delay-3 { transition-delay:.36s; }
`;

const companies = [
  "Google",
  "Amazon",
  "Microsoft",
  "Apple",
  "Meta",
  "Netflix",
  "Spotify",
  "Airbnb",
  "Stripe",
  "Figma",
  "Notion",
  "Linear",
  "Vercel",
  "Shopify",
  "Salesforce",
  "Adobe",
  "Atlassian",
  "Dropbox",
  "Slack",
  "Twitter",
  "Uber",
  "LinkedIn",
  "GitHub",
  "HubSpot",
];

export default function LandingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".lp-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const toggleFaq = (e) => {
    const item = e.currentTarget.parentElement;
    const answer = item.querySelector(".lp-faq-answer");
    const isOpen = answer.classList.contains("open");
    document
      .querySelectorAll(".lp-faq-answer")
      .forEach((a) => a.classList.remove("open"));
    document
      .querySelectorAll(".lp-faq-item")
      .forEach((i) => i.classList.remove("active"));
    if (!isOpen) {
      answer.classList.add("open");
      item.classList.add("active");
    }
  };

  return (
    <>
      {/* BANNER */}
      <div className="lp-banner">
        <span className="lp-banner-dot" />
        🎉 Now in public beta — <a href="#">Try it free, no card needed</a>
      </div>

      {/* NAV */}
      <nav className="lp-nav">
        <span className="lp-nav-logo">
          <span className="lp-nav-dot" /> OpenResume
        </span>
        <ul className="lp-nav-links">
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#templates">Templates</a>
          </li>
          <li>
            <a href="#how">How it works</a>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
        </ul>
        <div className="lp-nav-right">
          <button className="lp-nav-signin" onClick={() => navigate("/login")}>
            Sign in
          </button>
          <button
            className="lp-btn-primary"
            onClick={() => navigate("/register")}
          >
            Get started
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-hero-inner">
          <div>
            <div className="lp-hero-badge">
              <span>✦</span> AI-Powered Resume Builder
            </div>
            <h1>
              Build a resume that <em>actually</em> gets you hired
            </h1>
            <p className="lp-hero-sub">
              OpenResume uses AI to help you write, format, and tailor a
              professional resume in minutes — not hours.
            </p>
            <div className="lp-hero-ctas">
              <button
                className="lp-btn-accent"
                style={{ padding: "13px 26px", fontSize: "15px" }}
                onClick={() => navigate("/register")}
              >
                Build my resume →
              </button>
              <button
                className="lp-btn-ghost"
                style={{ padding: "13px 22px", fontSize: "15px" }}
              >
                See examples
              </button>
            </div>
            <p className="lp-hero-trust">
              ✓ Free · No credit card · Export PDF
            </p>
          </div>
          <div className="lp-hero-mockup">
            <div className="lp-resume-card back">
              <div className="lp-rc-stripe" />
              <div className="lp-rc-name">Alex Johnson</div>
              <div className="lp-rc-title">Product Designer</div>
              <div className="lp-rc-divider" />
              <div className="lp-rc-section">
                <div className="lp-rc-label">Experience</div>
                <div className="lp-rc-line" style={{ width: "90%" }} />
                <div className="lp-rc-line" style={{ width: "70%" }} />
              </div>
            </div>
            <div className="lp-resume-card front">
              <div className="lp-rc-stripe" />
              <div className="lp-rc-name">Jordan Lee</div>
              <div className="lp-rc-title">Software Engineer · AI/ML</div>
              <div className="lp-rc-divider" />
              <div className="lp-rc-section">
                <div className="lp-rc-label">Experience</div>
                <div className="lp-rc-line" style={{ width: "100%" }} />
                <div className="lp-rc-line" style={{ width: "80%" }} />
                <div className="lp-rc-line" style={{ width: "60%" }} />
              </div>
              <div className="lp-rc-section">
                <div className="lp-rc-label">Skills</div>
                <span className="lp-rc-tag">Python</span>
                <span className="lp-rc-tag">React</span>
                <span className="lp-rc-tag">PyTorch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="lp-proof">
        <div className="lp-proof-label">
          Trusted by professionals at top companies worldwide
        </div>
        <div className="lp-marquee">
          <div className="lp-marquee-inner">
            {[...companies, ...companies].map((c, i) => (
              <span key={i} className="lp-marquee-item">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      <hr className="lp-divider" />

      {/* FEATURES */}
      <section className="lp-section" id="features">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">Why OpenResume</div>
            <h2 className="lp-section-h2">
              Everything you need,
              <br />
              nothing you don't
            </h2>
            <p className="lp-section-sub">
              Built for job seekers who want results — not frustration.
            </p>
          </div>
          <div className="lp-value-grid lp-reveal">
            {[
              {
                num: "01",
                title: "ATS-Optimised",
                desc: "Every template is built to pass automated screening systems.",
                pill: "Always compliant ↗",
              },
              {
                num: "02",
                title: "10-Minute Build",
                desc: "Answer simple questions and watch your resume take shape in real time.",
                pill: "3× faster ↗",
              },
              {
                num: "03",
                title: "AI Writing Help",
                desc: "Transform rough notes into polished, results-oriented bullet points.",
                pill: "Powered by AI ↗",
              },
              {
                num: "04",
                title: "Beautiful Templates",
                desc: "Dozens of clean, professional designs that look great on screen and in print.",
                pill: "Explore templates ↗",
              },
              {
                num: "05",
                title: "One-Click PDF Export",
                desc: "Download a print-ready PDF instantly. No watermarks on Pro.",
                pill: "Download now ↗",
              },
              {
                num: "06",
                title: "Multiple Versions",
                desc: "Tailor separate resumes for different roles or industries with ease.",
                pill: "Unlimited on Pro ↗",
              },
            ].map((vc) => (
              <div className="lp-value-card" key={vc.num}>
                <div className="lp-vc-top">
                  <div className="lp-vc-icon">
                    <svg
                      viewBox="0 0 24 24"
                      style={{
                        width: 18,
                        height: 18,
                        stroke: "var(--muted)",
                        fill: "none",
                        strokeWidth: 1.8,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }}
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <span className="lp-vc-num">{vc.num}</span>
                </div>
                <h3>{vc.title}</h3>
                <p>{vc.desc}</p>
                <span className="lp-vc-pill">{vc.pill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* TEMPLATES */}
      <section className="lp-section" id="templates">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">Templates</div>
            <h2 className="lp-section-h2">
              Designs that stand out,
              <br />
              formats that get read
            </h2>
            <p className="lp-section-sub">
              Each template is crafted to be clean, modern, and
              recruiter-approved.
            </p>
          </div>
          <div className="lp-templates-grid lp-reveal">
            {["Nova", "Atlas", "Serif", "Minimal"].map((name, i) => (
              <div className="lp-template-card" key={name}>
                <span className="lp-tc-badge">
                  {i === 0 ? "Popular" : i === 1 ? "New" : "Free"}
                </span>
                <div className="lp-tc-name">{name}</div>
                <div className="lp-tc-role">Template Style</div>
                <div className="lp-tc-divider" />
                <div className="lp-tc-sh">Experience</div>
                <div className="lp-tc-bar" style={{ width: "90%" }} />
                <div className="lp-tc-bar" style={{ width: "70%" }} />
                <div style={{ marginTop: 12 }} />
                <div className="lp-tc-sh">Skills</div>
                <span className="lp-tc-tag">Design</span>
                <span className="lp-tc-tag">Figma</span>
                <span className="lp-tc-tag">React</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* HOW IT WORKS */}
      <section className="lp-section" id="how">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">How it works</div>
            <h2 className="lp-section-h2">
              From blank to brilliant
              <br />
              in three steps
            </h2>
          </div>
          <div className="lp-steps lp-reveal">
            {[
              {
                num: "01",
                title: "Enter your details",
                desc: "Fill in your experience, education, and skills. Our smart form makes it fast and painless.",
              },
              {
                num: "02",
                title: "Let AI polish it",
                desc: "Our AI rewrites your bullet points into punchy, results-focused language that recruiters love.",
              },
              {
                num: "03",
                title: "Export & apply",
                desc: "Pick your template, preview, and download a PDF-ready resume. Start applying in minutes.",
              },
            ].map((s) => (
              <div className="lp-step" key={s.num}>
                <span className="lp-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* ATS */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">ATS-Ready</div>
            <h2 className="lp-section-h2">
              Built to pass the bots,
              <br />
              built to impress humans
            </h2>
            <p className="lp-section-sub">
              Most resumes never reach a recruiter. Ours do.
            </p>
          </div>
          <div className="lp-ats-compare lp-reveal">
            <div className="lp-ats-box before">
              <span className="lp-ats-tag">Before</span>
              {[100, 80, 60, 90, 70].map((w, i) => (
                <div key={i} className="lp-al" style={{ width: `${w}%` }} />
              ))}
              <div className="lp-ats-note">
                ❌ Rejected by ATS — wrong format
              </div>
            </div>
            <div className="lp-ats-box after">
              <span className="lp-ats-tag">After OpenResume</span>
              {[100, 85, 65, 90, 75].map((w, i) => (
                <div
                  key={i}
                  className={`lp-al${i % 2 === 0 ? " bright" : ""}`}
                  style={{ width: `${w}%` }}
                />
              ))}
              <div className="lp-ats-note">
                ✓ Passes ATS — reaches the recruiter
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* TESTIMONIALS */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">Testimonials</div>
            <h2 className="lp-section-h2">What job seekers say</h2>
          </div>
          <div className="lp-tgrid">
            {[
              {
                stars: "★★★★★",
                quote:
                  "I landed 3 interviews in one week after switching to OpenResume. The AI suggestions were spot on.",
                name: "Sarah K.",
                role: "UX Designer, NYC",
                initials: "SK",
                delay: 1,
              },
              {
                stars: "★★★★★",
                quote:
                  "Finally a resume tool that doesn't feel like it was built in 2010. Clean, fast, and smart.",
                name: "Marcus T.",
                role: "Marketing Lead, Austin",
                initials: "MT",
                delay: 2,
              },
              {
                stars: "★★★★★",
                quote:
                  "Tailoring my resume for multiple roles is now so much easier. I can't go back to Word.",
                name: "Jenna Park",
                role: "MBA Student, Chicago",
                initials: "JP",
                delay: 3,
              },
            ].map((t) => (
              <div
                className={`lp-tcard lp-reveal lp-reveal-delay-${t.delay}`}
                key={t.name}
              >
                <div className="lp-tcard-stars">{t.stars}</div>
                <div className="lp-tcard-quote">{t.quote}</div>
                <div className="lp-tcard-foot">
                  <div className="lp-tcard-avatar">{t.initials}</div>
                  <div>
                    <div className="lp-tcard-name">{t.name}</div>
                    <div className="lp-tcard-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* METRICS */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">Results</div>
            <h2 className="lp-section-h2">
              Move faster in
              <br />
              your job search
            </h2>
          </div>
          <div className="lp-metrics lp-reveal">
            <div className="lp-metric">
              <div className="lp-metric-num">
                10<span>min</span>
              </div>
              <div className="lp-metric-label">
                Average resume creation time
              </div>
            </div>
            <div className="lp-metric">
              <div className="lp-metric-num">3×</div>
              <div className="lp-metric-label">
                Faster than editing from scratch
              </div>
            </div>
            <div className="lp-metric">
              <div className="lp-metric-num">1k+</div>
              <div className="lp-metric-label">Resumes created worldwide</div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="lp-final-cta">
        <div className="lp-reveal">
          <h2>
            Your next opportunity starts
            <br />
            with a better resume
          </h2>
          <p>Build a clean, professional, ATS-friendly resume in minutes.</p>
          <div className="lp-cta-row">
            <button
              className="lp-btn-accent"
              style={{ padding: "13px 30px", fontSize: "15px" }}
              onClick={() => navigate("/register")}
            >
              Build my resume
            </button>
            <button
              className="lp-btn-ghost"
              style={{
                padding: "13px 22px",
                fontSize: "15px",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.3)",
              }}
            >
              View templates →
            </button>
          </div>
        </div>
      </div>

      <hr className="lp-divider" />

      {/* FAQ */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-reveal">
            <div className="lp-section-label">FAQ</div>
            <h2 className="lp-section-h2">Common questions</h2>
          </div>
          <div className="lp-faq-list lp-reveal">
            {[
              {
                q: "Is this resume builder free to use?",
                a: "Yes — OpenResume is completely free during our launch period. You can create, edit, and export resumes with no cost and no credit card required.",
              },
              {
                q: "Are the templates ATS-friendly?",
                a: "Every template is built to pass automated applicant tracking systems. We use clean, structured layouts with standard section headings and machine-readable formatting.",
              },
              {
                q: "Can I export my resume as PDF?",
                a: "Absolutely. You can download a high-quality, print-ready PDF from any resume you create — in one click. Pro users get clean exports without a watermark.",
              },
              {
                q: "Can I create multiple resumes?",
                a: "Free users get 3 resume versions. Pro users get unlimited resumes — perfect for tailoring to different roles, industries, or companies.",
              },
              {
                q: "Does the AI help write bullet points?",
                a: "Yes. Our AI rewrites your rough experience into polished, results-oriented bullet points that use strong action verbs and quantifiable outcomes.",
              },
              {
                q: "Can I edit everything manually?",
                a: "Of course. AI suggestions are just a starting point. You have full control over every section, word, and detail of your resume.",
              },
            ].map((faq) => (
              <div className="lp-faq-item" key={faq.q}>
                <button className="lp-faq-question" onClick={toggleFaq}>
                  {faq.q}
                  <span className="lp-faq-icon">+</span>
                </button>
                <div className="lp-faq-answer">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer">
        <div className="lp-footer-top">
          <div>
            <div className="lp-footer-logo">
              <span className="lp-nav-dot" />
              OpenResume
            </div>
            <div className="lp-footer-tagline">
              The fastest, smartest way to build a resume that gets you hired.
            </div>
            <div style={{ marginTop: 20 }}>
              <button
                className="lp-btn-accent"
                style={{ fontSize: "13px", padding: "8px 18px" }}
                onClick={() => navigate("/register")}
              >
                Build my resume
              </button>
            </div>
          </div>
          {[
            {
              title: "Product",
              links: ["Features", "Templates", "Pricing", "Changelog"],
            },
            {
              title: "Resources",
              links: ["Resume Guide", "ATS Tips", "Blog", "Examples"],
            },
            {
              title: "Company",
              links: ["About", "Careers", "Contact", "Press"],
            },
            {
              title: "Legal",
              links: ["Privacy", "Terms", "Cookies", "Security"],
            },
          ].map((col) => (
            <div className="lp-footer-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="lp-footer-bottom">
          <div className="lp-footer-copy">
            © 2025 OpenResume. All rights reserved.
          </div>
          <div className="lp-footer-links">
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
