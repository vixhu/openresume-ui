import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --charcoal: #242424;
    --midnight: #111111;
    --white: #ffffff;
    --gray: #898989;
    --light-gray: #f5f5f5;
    --border-shadow: rgba(34, 42, 53, 0.08);
    --shadow-contact: rgba(19, 19, 22, 0.7);
    --link-blue: #0099ff;
    --shadow-card: rgba(19,19,22,0.7) 0px 1px 5px -4px, rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    --r: 8px;
    --r-lg: 12px;
    --sans: "Inter", system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--white);
    color: var(--charcoal);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* ---- BANNER ---- */
  .lp-banner {
    background: var(--charcoal);
    padding: 9px 20px;
    text-align: center;
    font-size: 13px;
    color: rgba(255,255,255,0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: sticky;
    top: 0;
    z-index: 100;
    font-family: var(--sans);
    font-weight: 400;
  }
  .lp-banner a { color: #fff; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
  .lp-banner-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.4); flex-shrink: 0; animation: lp-pulse 2s infinite; }
  @keyframes lp-pulse { 0%,100%{opacity:1} 50%{opacity:.35} }

  /* ---- NAV ---- */
  .lp-nav {
    position: sticky; top: 37px; z-index: 99;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: rgba(34,42,53,0.06) 0px 1px 0px 0px;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .lp-nav-logo {
    font-family: var(--sans);
    font-size: 17px;
    font-weight: 600;
    color: var(--midnight);
    display: flex; align-items: center; gap: 8px;
    letter-spacing: -0.3px; cursor: pointer; text-decoration: none;
  }
  .lp-nav-logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--charcoal); }
  .lp-nav-links { display:flex; gap:6px; list-style:none; }
  .lp-nav-links a {
    color: var(--midnight);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    padding: 6px 10px;
    border-radius: var(--r);
    transition: background .15s;
  }
  .lp-nav-links a:hover { background: var(--light-gray); }
  .lp-nav-right { display:flex; align-items:center; gap:10px; }
  .lp-nav-signin {
    color: var(--midnight); font-size: 14px; font-weight: 500;
    text-decoration: none; cursor: pointer; background: none; border: none;
    font-family: var(--sans); padding: 6px 10px; border-radius: var(--r);
    transition: background .15s;
  }
  .lp-nav-signin:hover { background: var(--light-gray); }

  /* ---- BUTTONS ---- */
  .lp-btn-primary {
    background: var(--charcoal);
    color: #fff;
    border: none;
    padding: 9px 18px;
    border-radius: var(--r);
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    transition: opacity .2s;
    box-shadow: rgba(255,255,255,0.15) 0px 2px 0px inset;
    letter-spacing: -0.1px;
  }
  .lp-btn-primary:hover { opacity: 0.75; }

  .lp-btn-ghost {
    background: #fff;
    color: var(--charcoal);
    border: none;
    padding: 9px 18px;
    border-radius: var(--r);
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    box-shadow: var(--shadow-card);
    transition: opacity .2s;
    letter-spacing: -0.1px;
  }
  .lp-btn-ghost:hover { opacity: 0.75; }

  .lp-btn-accent {
    background: var(--charcoal);
    color: #fff;
    border: none;
    padding: 9px 18px;
    border-radius: var(--r);
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    box-shadow: rgba(255,255,255,0.15) 0px 2px 0px inset;
    transition: opacity .2s;
    letter-spacing: -0.1px;
  }
  .lp-btn-accent:hover { opacity: 0.75; }

  @media(max-width:768px){
    .lp-nav-links { display:none!important }
    .lp-desktop-only { display: none !important; }
  }
  @media(min-width:769px){
    .lp-mobile-only { display: none !important; }
  }

  /* ---- HERO ---- */
  .lp-hero {
    padding: clamp(80px,10vw,140px) clamp(16px,5vw,80px) clamp(80px,8vw,120px);
    text-align: center;
    position: relative;
    overflow: hidden;
    color: var(--charcoal);
    background: #fff;
  }
  .lp-hero-bg {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: #fff;
    overflow: hidden;
    z-index: 1;
  }
  .lp-hero-orb {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,0,0,0.03) 0%, transparent 70%);
    filter: blur(80px);
    pointer-events: none;
  }
  .orb-1 {
    width: 600px; height: 600px;
    top: -200px; left: -200px;
    animation: orb-move-1 25s infinite alternate ease-in-out;
  }
  .orb-2 {
    width: 500px; height: 500px;
    bottom: -150px; right: -150px;
    animation: orb-move-2 30s infinite alternate-reverse ease-in-out;
  }
  .orb-3 {
    width: 400px; height: 400px;
    top: 30%; left: 40%;
    animation: orb-move-3 20s infinite ease-in-out;
  }

  @keyframes orb-move-1 {
    0% { transform: translate(0, 0); }
    100% { transform: translate(30vw, 20vh); }
  }
  @keyframes orb-move-2 {
    0% { transform: translate(0, 0); }
    100% { transform: translate(-20vw, -30vh); }
  }
  @keyframes orb-move-3 {
    0% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(15vw, -10vh) scale(1.2); }
    66% { transform: translate(-10vw, 15vh) scale(0.9); }
    100% { transform: translate(0, 0) scale(1); }
  }
  .lp-hero-overlay {
    display: none;
  }
  .lp-hero-inner { max-width: 760px; margin: 0 auto; }

  .lp-hero-badge {
    display: inline-flex; align-items: center; gap: 7px;
    background: var(--light-gray);
    border-radius: 9999px;
    padding: 5px 14px 5px 7px;
    font-size: 12px;
    color: var(--midnight);
    font-weight: 500;
    margin-bottom: 28px;
    box-shadow: var(--shadow-card);
    letter-spacing: 0.2px;
  }
  .lp-hero-badge-dot { width:6px; height:6px; border-radius:50%; background: var(--charcoal); }

  .lp-hero h1 {
    font-family: var(--sans);
    font-size: clamp(40px,6vw,68px);
    font-weight: 600;
    line-height: 1.10;
    letter-spacing: -2px;
    color: var(--charcoal);
    margin-bottom: 22px;
  }
  .lp-hero-sub {
    font-size: clamp(15px,1.8vw,18px);
    color: var(--gray);
    line-height: 1.65;
    max-width: 480px;
    margin: 0 auto 36px;
    font-weight: 300;
    letter-spacing: -0.2px;
  }
  .lp-hero-ctas { display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content: center; }
  .lp-hero-trust { margin-top: 20px; font-size: 13px; color: var(--gray); font-weight: 400; letter-spacing: -0.1px; }

  /* ---- RESUME MOCKUP ---- */
  .lp-hero-mockup-wrap {
    max-width: 900px;
    margin: 64px auto 0;
    position: relative;
  }
  .lp-hero-mockup-card {
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(20px);
    border-radius: 12px;
    padding: 28px 32px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.2), var(--shadow-card);
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 24px;
    text-align: left;
    animation: lp-float 6s ease-in-out infinite;
  }
  @keyframes lp-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  @media(max-width:600px){.lp-hero-mockup-card{grid-template-columns:1fr}}
  .lp-mock-sidebar {}
  .lp-mock-name { font-size: 18px; font-weight: 600; color: var(--charcoal); letter-spacing: -0.5px; margin-bottom: 2px; }
  .lp-mock-title { font-size: 11px; color: var(--gray); font-weight: 400; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
  .lp-mock-section-label { font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--gray); margin-bottom: 6px; margin-top: 14px; font-weight: 600; }
  .lp-mock-bar { height: 5px; background: var(--light-gray); border-radius: 3px; margin-bottom: 5px; box-shadow: rgba(34,42,53,0.06) 0px 0px 0px 1px; }
  .lp-mock-tag { display:inline-block; font-size:9px; background: var(--light-gray); color: var(--charcoal); border-radius: 4px; padding: 3px 7px; margin: 2px 2px 0 0; font-weight: 500; box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px; }
  .lp-mock-divider { height:1px; background: var(--light-gray); margin: 16px 0; box-shadow: rgba(34,42,53,0.06) 0px 0px 0px 1px; }
  .lp-mock-main {}
  .lp-mock-exp-title { font-size: 13px; font-weight: 600; color: var(--charcoal); margin-bottom: 4px; letter-spacing: -0.2px; }
  .lp-mock-exp-company { font-size: 11px; color: var(--gray); margin-bottom: 8px; }
  .lp-mock-exp-line { height: 5px; background: var(--light-gray); border-radius: 3px; margin-bottom: 4px; }
  .lp-mock-ai-chip {
    display: inline-flex; align-items: center; gap: 5px;
    background: var(--charcoal); color: #fff;
    font-size: 10px; font-weight: 500;
    padding: 4px 10px; border-radius: 9999px;
    margin-top: 12px;
    letter-spacing: 0.2px;
  }

  /* ---- PROOF / MARQUEE ---- */
  .lp-proof {
    padding: 40px 0;
    border-top: 1px solid rgba(34,42,53,0.08);
    border-bottom: 1px solid rgba(34,42,53,0.08);
    overflow: hidden;
  }
  .lp-proof-label {
    text-align: center;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--gray);
    margin-bottom: 24px;
    font-weight: 500;
  }
  .lp-marquee { display:flex; width:max-content; animation:lp-marquee 30s linear infinite; }
  .lp-marquee-inner { display:flex; }
  @keyframes lp-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .lp-marquee-item {
    padding: 6px 28px;
    border-left: 1px solid rgba(34,42,53,0.08);
    font-size: 13px;
    color: var(--gray);
    white-space: nowrap;
    font-weight: 500;
    letter-spacing: -0.1px;
  }

  /* ---- SECTIONS ---- */
  .lp-section { padding: clamp(72px,8vw,100px) clamp(16px,5vw,80px); }
  .lp-container { max-width: 1100px; margin: 0 auto; }
  .lp-section-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--gray);
    font-weight: 600;
    margin-bottom: 16px;
  }
  .lp-section-h2 {
    font-family: var(--sans);
    font-size: clamp(32px,4vw,52px);
    font-weight: 600;
    line-height: 1.10;
    letter-spacing: -1.5px;
    color: var(--charcoal);
    margin-bottom: 16px;
  }
  .lp-section-sub {
    font-size: 16px;
    color: var(--gray);
    font-weight: 300;
    max-width: 480px;
    line-height: 1.65;
    letter-spacing: -0.2px;
  }
  hr.lp-divider { border: none; border-top: 1px solid rgba(34,42,53,0.08); margin: 0 clamp(16px,5vw,80px); }

  /* ---- FEATURE CARDS ---- */
  .lp-value-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 0;
    margin-top: 52px;
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    border-radius: 12px;
    overflow: hidden;
  }
  @media(max-width:820px){.lp-value-grid{grid-template-columns:1fr 1fr}}
  @media(max-width:520px){.lp-value-grid{grid-template-columns:1fr}}

  .lp-value-card {
    padding: 36px 30px;
    border-right: 1px solid rgba(34,42,53,0.08);
    border-bottom: 1px solid rgba(34,42,53,0.08);
    background: #fff;
    transition: background .2s;
    cursor: default;
  }
  .lp-value-card:hover { background: var(--light-gray); }
  .lp-value-card:nth-child(3n) { border-right: none; }
  .lp-value-card:nth-last-child(-n+3) { border-bottom: none; }
  @media(max-width:820px){
    .lp-value-card:nth-child(2n) { border-right: none; }
    .lp-value-card:nth-child(3n) { border-right: 1px solid rgba(34,42,53,0.08); }
  }

  .lp-vc-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:18px; }
  .lp-vc-icon {
    width: 40px; height: 40px; border-radius: 8px;
    background: var(--light-gray);
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px;
    display: flex; align-items: center; justify-content: center;
    transition: background .2s, box-shadow .2s;
  }
  .lp-value-card:hover .lp-vc-icon { background: var(--charcoal); box-shadow: none; }
  .lp-vc-icon svg { width:18px; height:18px; stroke: var(--gray); fill:none; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; transition: stroke .2s; }
  .lp-value-card:hover .lp-vc-icon svg { stroke: #fff; }
  .lp-vc-num { font-size: 11px; color: var(--gray); font-weight: 500; letter-spacing: 0.5px; }
  .lp-value-card h3 { font-size: 15px; font-weight: 600; color: var(--charcoal); margin-bottom: 8px; letter-spacing: -0.3px; }
  .lp-value-card p { font-size: 13.5px; color: var(--gray); line-height: 1.7; font-weight: 300; }
  .lp-vc-pill {
    display: inline-flex; align-items: center; gap: 4px;
    margin-top: 16px; font-size: 11px; font-weight: 500;
    color: var(--charcoal);
    opacity: 0; transform: translateY(5px);
    transition: opacity .2s, transform .2s;
  }
  .lp-value-card:hover .lp-vc-pill { opacity: 1; transform: translateY(0); }

  /* ---- TEMPLATES ---- */
  .lp-templates-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
    gap: 16px;
    margin-top: 48px;
  }
  .lp-template-card {
    background: #fff;
    box-shadow: var(--shadow-card);
    border-radius: var(--r-lg);
    padding: 24px 20px;
    min-height: 280px;
    cursor: pointer;
    transition: box-shadow .2s;
    position: relative;
    overflow: hidden;
  }
  .lp-template-card:hover { box-shadow: rgba(19,19,22,0.12) 0px 8px 30px, rgba(34,42,53,0.08) 0px 0px 0px 1px; }
  .lp-tc-badge {
    position: absolute; top: 12px; right: 12px;
    font-size: 10px; background: var(--light-gray);
    color: var(--gray); padding: 3px 8px; border-radius: 9999px;
    text-transform: uppercase; letter-spacing: .8px; font-weight: 500;
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px;
  }
  .lp-tc-name { font-size: 16px; font-weight: 600; color: var(--charcoal); letter-spacing: -0.4px; margin-bottom: 2px; }
  .lp-tc-role { font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--gray); margin-bottom: 14px; font-weight: 500; }
  .lp-tc-divider { height: 1px; background: rgba(34,42,53,0.08); margin-bottom: 12px; }
  .lp-tc-sh { font-size: 8px; text-transform: uppercase; letter-spacing: 1.5px; color: var(--gray); margin-bottom: 6px; font-weight: 600; }
  .lp-tc-bar { height: 5px; background: var(--light-gray); border-radius: 3px; margin-bottom: 5px; box-shadow: rgba(34,42,53,0.06) 0px 0px 0px 1px; }
  .lp-tc-tag { display:inline-block; font-size:8px; background: var(--light-gray); color: var(--charcoal); border-radius: 4px; padding: 2px 7px; margin: 2px 2px 0 0; font-weight: 500; }

  /* ---- HOW IT WORKS ---- */
  .lp-steps {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(240px,1fr));
    gap: 1px;
    background: rgba(34,42,53,0.08);
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    border-radius: 12px;
    overflow: hidden;
    margin-top: 48px;
  }
  .lp-step { background: #fff; padding: clamp(28px,4vw,44px) clamp(24px,3vw,40px); }
  .lp-step-num {
    font-size: 48px;
    font-weight: 600;
    color: rgba(34,42,53,0.08);
    line-height: 1;
    margin-bottom: 18px;
    display: block;
    letter-spacing: -2px;
  }
  .lp-step h3 { font-size: 16px; font-weight: 600; color: var(--charcoal); margin-bottom: 8px; letter-spacing: -0.3px; }
  .lp-step p { font-size: 13.5px; color: var(--gray); line-height: 1.7; font-weight: 300; }

  /* ---- ATS ---- */
  .lp-ats-compare { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:48px; }
  @media(max-width:600px){.lp-ats-compare{grid-template-columns:1fr}}
  .lp-ats-box { border-radius: var(--r-lg); padding: 28px 24px; }
  .lp-ats-box.before {
    background: #fff;
    box-shadow: var(--shadow-card);
  }
  .lp-ats-box.after {
    background: var(--charcoal);
    box-shadow: rgba(19,19,22,0.25) 0px 8px 30px, rgba(34,42,53,0.12) 0px 0px 0px 1px;
  }
  .lp-ats-tag {
    font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px;
    padding: 3px 9px; border-radius: 9999px; display: inline-block;
    margin-bottom: 18px; font-weight: 600;
  }
  .lp-ats-box.before .lp-ats-tag { background: var(--light-gray); color: var(--gray); }
  .lp-ats-box.after .lp-ats-tag { background: rgba(255,255,255,.1); color: rgba(255,255,255,.6); }
  .lp-al { height: 6px; border-radius: 4px; margin-bottom: 6px; }
  .lp-ats-box.before .lp-al { background: var(--light-gray); box-shadow: rgba(34,42,53,0.06) 0px 0px 0px 1px; }
  .lp-ats-box.after .lp-al { background: rgba(255,255,255,.12); }
  .lp-ats-box.after .lp-al.bright { background: rgba(255,255,255,.3); }
  .lp-ats-note { margin-top: 14px; font-size: 12px; font-weight: 500; letter-spacing: -0.1px; }
  .lp-ats-box.before .lp-ats-note { color: var(--gray); }
  .lp-ats-box.after .lp-ats-note { color: rgba(255,255,255,.5); }

  /* ---- TESTIMONIALS ---- */
  .lp-tgrid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
    gap: 14px;
    margin-top: 48px;
  }
  .lp-tcard {
    background: #fff;
    box-shadow: var(--shadow-card);
    border-radius: var(--r-lg);
    padding: 26px;
    transition: box-shadow .2s;
  }
  .lp-tcard:hover { box-shadow: rgba(19,19,22,0.1) 0px 8px 24px, rgba(34,42,53,0.08) 0px 0px 0px 1px; }
  .lp-tcard-stars { color: var(--charcoal); font-size: 12px; margin-bottom: 12px; letter-spacing: 2px; }
  .lp-tcard-quote { font-size: 14px; color: var(--charcoal); line-height: 1.7; margin-bottom: 18px; font-weight: 300; letter-spacing: -0.1px; }
  .lp-tcard-foot { display:flex; align-items:center; gap:12px; }
  .lp-tcard-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--light-gray);
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; color: var(--charcoal); flex-shrink: 0;
  }
  .lp-tcard-name { font-size: 13px; font-weight: 600; color: var(--charcoal); letter-spacing: -0.2px; }
  .lp-tcard-role { font-size: 11.5px; color: var(--gray); }

  /* ---- METRICS ---- */
  .lp-metrics {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 0;
    margin-top: 52px;
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    border-radius: 12px;
    overflow: hidden;
  }
  @media(max-width:600px){.lp-metrics{grid-template-columns:1fr}}
  .lp-metric {
    padding: 44px 40px;
    border-right: 1px solid rgba(34,42,53,0.08);
    text-align: center;
    background: #fff;
  }
  .lp-metric:last-child { border-right: none; }
  .lp-metric-num {
    font-size: clamp(48px,6vw,72px);
    font-weight: 600;
    color: var(--charcoal);
    line-height: 1;
    margin-bottom: 10px;
    letter-spacing: -3px;
  }
  .lp-metric-num span { font-size: .45em; color: var(--gray); letter-spacing: 0; font-weight: 400; }
  .lp-metric-label { font-size: 13px; color: var(--gray); font-weight: 300; letter-spacing: -0.1px; }

  /* ---- FINAL CTA ---- */
  .lp-final-cta {
    background: var(--charcoal);
    text-align: center;
    padding: clamp(80px,10vw,130px) 24px;
    position: relative;
    overflow: hidden;
  }
  .lp-final-cta h2 {
    font-family: var(--sans);
    font-size: clamp(34px,5vw,62px);
    font-weight: 600;
    color: #fff;
    letter-spacing: -2px;
    line-height: 1.08;
    margin-bottom: 18px;
    position: relative;
  }
  .lp-final-cta p { font-size: 16px; color: rgba(255,255,255,.5); font-weight: 300; margin-bottom: 36px; position: relative; letter-spacing: -0.2px; }
  .lp-cta-row { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; position:relative; }
  .lp-final-cta .lp-btn-ghost { background: rgba(255,255,255,0.1); color: rgba(255,255,255,.8); box-shadow: rgba(255,255,255,0.08) 0px 0px 0px 1px; }
  .lp-final-cta .lp-btn-ghost:hover { background: rgba(255,255,255,0.15); }

  /* ---- FAQ ---- */
  .lp-faq-list {
    margin-top: 48px;
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    border-radius: 12px;
    overflow: hidden;
  }
  .lp-faq-item { border-bottom: 1px solid rgba(34,42,53,0.08); }
  .lp-faq-item:last-child { border-bottom: none; }
  .lp-faq-question {
    width: 100%; background: #fff; border: none;
    padding: 20px 24px;
    display: flex; align-items: center; justify-content: space-between;
    font-family: var(--sans); font-size: 15px; font-weight: 500;
    color: var(--charcoal); cursor: pointer; text-align: left;
    transition: background .15s; letter-spacing: -0.2px;
  }
  .lp-faq-question:hover { background: var(--light-gray); }
  .lp-faq-item.active .lp-faq-question { background: var(--light-gray); }
  .lp-faq-icon { font-size: 18px; color: var(--gray); transition: transform .2s; flex-shrink: 0; font-weight: 300; }
  .lp-faq-item.active .lp-faq-icon { transform: rotate(45deg); }
  .lp-faq-answer { display: none; padding: 0 24px 20px; font-size: 14px; color: var(--gray); line-height: 1.75; font-weight: 300; background: var(--light-gray); letter-spacing: -0.1px; }
  .lp-faq-answer.open { display: block; }

  /* ---- FOOTER ---- */
  .lp-footer { background: #fff; padding: clamp(56px,7vw,88px) clamp(16px,5vw,80px) 32px; border-top: 1px solid rgba(34,42,53,0.08); }
  .lp-footer-top { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; gap: clamp(24px,4vw,60px); margin-bottom: 48px; }
  @media(max-width:820px){.lp-footer-top{grid-template-columns:1fr 1fr;gap:32px}}
  @media(max-width:500px){.lp-footer-top{grid-template-columns:1fr}}
  .lp-footer-logo { font-size: 16px; font-weight: 600; color: var(--charcoal); display: flex; align-items: center; gap: 7px; letter-spacing: -.3px; margin-bottom: 10px; }
  .lp-footer-tagline { font-size: 13px; color: var(--gray); font-weight: 300; line-height: 1.7; max-width: 240px; letter-spacing: -0.1px; }
  .lp-footer-col h4 { font-size: 11px; font-weight: 600; color: var(--charcoal); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
  .lp-footer-col ul { list-style: none; }
  .lp-footer-col ul li { margin-bottom: 10px; }
  .lp-footer-col ul li a { font-size: 13.5px; color: var(--gray); text-decoration: none; transition: color .15s; font-weight: 400; }
  .lp-footer-col ul li a:hover { color: var(--charcoal); }
  .lp-footer-bottom { max-width: 1100px; margin: 0 auto; padding-top: 24px; border-top: 1px solid rgba(34,42,53,0.08); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
  .lp-footer-copy { font-size: 12.5px; color: var(--gray); }
  .lp-footer-links { display: flex; gap: 20px; }
  .lp-footer-links a { font-size: 12.5px; color: var(--gray); text-decoration: none; transition: color .15s; }
  .lp-footer-links a:hover { color: var(--charcoal); }

  /* ---- REVEAL ---- */
  .lp-reveal { opacity: 0; transform: translateY(18px); transition: opacity .55s, transform .55s; }
  .lp-reveal.visible { opacity: 1; transform: translateY(0); }
  .lp-reveal-delay-1 { transition-delay: .1s; }
  .lp-reveal-delay-2 { transition-delay: .2s; }
  .lp-reveal-delay-3 { transition-delay: .3s; }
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
  "Tesla",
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
      <style>{styles}</style>
      {/* BANNER */}
      <div className="lp-banner">
        <span className="lp-banner-dot" />
        New: Templates are now live —{" "}
        <a href="/register">Try it free →</a>
      </div>
      {/* NAV */}
      <nav className="lp-nav">
        <a className="lp-nav-logo" href="#">
          <span className="lp-nav-logo-dot" />
          OpenResume
        </a>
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
            <a href="#">Pricing</a>
          </li>
        </ul>
        <div className="lp-nav-right">
          <button className="lp-nav-signin lp-desktop-only" onClick={() => navigate("/login")}>
            Sign in
          </button>
          
          {/* Desktop "Get Started" */}
          <button
            className="lp-btn-primary lp-desktop-only"
            style={{ padding: "8px 16px", fontSize: "13px" }}
            onClick={() => navigate("/register")}
          >
            Get started
          </button>

          {/* Mobile "Sign In" */}
          <button
            className="lp-btn-primary lp-mobile-only"
            style={{ padding: "8px 16px", fontSize: "13px" }}
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>
        </div>
      </nav>
      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-hero-bg">
          <div className="lp-hero-orb orb-1" />
          <div className="lp-hero-orb orb-2" />
          <div className="lp-hero-orb orb-3" />
        </div>
        <div className="lp-hero-overlay" />

        <div className="lp-hero-inner lp-reveal" style={{ position: 'relative', zIndex: 3 }}>
          <div className="lp-hero-badge">
            <span className="lp-hero-badge-dot" />
            AI-Powered Resume Builder
          </div>
          <h1>
            Build a resume that
            <br />
            actually gets you hired
          </h1>
          <p className="lp-hero-sub">
            OpenResume uses AI to help you write, format, and tailor a
            professional resume in minutes — not hours.
          </p>
          <div className="lp-hero-ctas">
            <button
              className="lp-btn-primary"
              style={{ padding: "12px 24px", fontSize: "15px" }}
              onClick={() => navigate("/register")}
            >
              Build my resume →
            </button>
            <button
              className="lp-btn-ghost"
              style={{ padding: "12px 20px", fontSize: "15px" }}
            >
              See examples
            </button>
          </div>
          <p className="lp-hero-trust">✓ Free · No credit card · Export PDF</p>
        </div>

        {/* Hero mockup */}
        <div
          className="lp-hero-mockup-wrap lp-reveal"
          style={{ transitionDelay: ".15s", position: 'relative', zIndex: 3 }}
        >
          <div className="lp-hero-mockup-card">
            <div className="lp-mock-sidebar">
              <div className="lp-mock-name">Jordan Lee</div>
              <div className="lp-mock-title">Software Engineer · AI/ML</div>
              <div className="lp-mock-divider" />
              <div className="lp-mock-section-label">Contact</div>
              <div className="lp-mock-bar" style={{ width: "80%" }} />
              <div className="lp-mock-bar" style={{ width: "65%" }} />
              <div className="lp-mock-section-label">Skills</div>
              <span className="lp-mock-tag">Python</span>
              <span className="lp-mock-tag">React</span>
              <span className="lp-mock-tag">PyTorch</span>
              <span className="lp-mock-tag">SQL</span>
            </div>
            <div className="lp-mock-main">
              <div className="lp-mock-exp-title">Senior ML Engineer</div>
              <div className="lp-mock-exp-company">
                Acme Corp · 2022 – Present
              </div>
              <div className="lp-mock-exp-line" style={{ width: "100%" }} />
              <div className="lp-mock-exp-line" style={{ width: "88%" }} />
              <div className="lp-mock-exp-line" style={{ width: "75%" }} />
              <div className="lp-mock-ai-chip">✦ AI-polished</div>
              <div style={{ marginTop: 20 }} />
              <div className="lp-mock-exp-title">ML Engineer</div>
              <div className="lp-mock-exp-company">Beta Inc · 2019 – 2022</div>
              <div className="lp-mock-exp-line" style={{ width: "90%" }} />
              <div className="lp-mock-exp-line" style={{ width: "70%" }} />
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
                    <svg viewBox="0 0 24 24">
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
            {["Nova", "Atlas", "Ink", "Minimal"].map((name, i) => (
              <div className="lp-template-card" key={name}>
                <span className="lp-tc-badge">
                  {i === 2 ? "Popular" : i === 1 ? "New" : "Free"}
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
              className="lp-btn-primary"
              style={{ padding: "13px 28px", fontSize: "15px" }}
              onClick={() => navigate("/register")}
            >
              Build my resume
            </button>
            <button
              className="lp-btn-ghost"
              style={{ padding: "13px 20px", fontSize: "15px" }}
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
              <span
                className="lp-nav-logo-dot"
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--charcoal)",
                  display: "inline-block",
                }}
              />
              OpenResume
            </div>
            <div className="lp-footer-tagline">
              The fastest, smartest way to build a resume that gets you hired.
            </div>
            <div style={{ marginTop: 20 }}>
              <button
                className="lp-btn-primary"
                style={{ fontSize: "13px", padding: "8px 16px" }}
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
            © {new Date().getFullYear()} OpenResume. All rights reserved.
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
