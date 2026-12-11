import React from 'react';
import { useLanguage } from './i18n.js';
import SiteHeader from './SiteHeader.jsx';
import Footer from './Footer.jsx';

const styles = `
  .HASM_UseCases { min-height: 100vh; display: flex; flex-direction: column; color: var(--theme-text); background: var(--theme-textbackground); font-family: "Yu Mincho", "游明朝", Georgia, serif; letter-spacing: 0.03em; line-height: 1.7; }
  .HASM_UseCases_Inner { width: min(1120px, calc(100% - 32px)); margin: 0 auto; padding: 24px 0 56px; flex: 1; }
  .HASM_UseCases_Hero { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(360px, 1.1fr); align-items: center; gap: 20px; padding: 44px 0 52px; }
  .HASM_UseCases_Kicker { color: var(--theme-accent-readable); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.16em; }
  .HASM_UseCases_Title { margin: 10px 0 14px; font-size: clamp(2.1rem, 4vw, 3.5rem); line-height: 1.12; }
  .HASM_UseCases_Lead { max-width: 430px; margin: 0; color: var(--theme-muted); font-size: 1.08rem; }
  .HASM_UseCases_Visual { width: 100%; overflow: hidden; border: 1px solid var(--theme-border); border-radius: 20px; background: var(--theme-surface); }
  .HASM_UseCases_Visual svg { display: block; width: 100%; height: auto; }
  .HASM_UseCases_Path { fill: none; stroke: var(--theme-primary); stroke-width: 3; stroke-dasharray: 8 9; animation: hasm-usecases-flow 12s linear infinite; }
  .HASM_UseCases_Node { fill: var(--theme-surface); stroke: var(--theme-accent-readable); stroke-width: 4; }
  .HASM_UseCases_Card { fill: var(--theme-textbackground); stroke: var(--theme-border); stroke-width: 2; }
  .HASM_UseCases_CardLine { stroke: var(--theme-muted); stroke-width: 4; stroke-linecap: round; opacity: 0.55; }
  .HASM_UseCases_Float { animation: hasm-usecases-float 4s ease-in-out infinite; }
  .HASM_UseCases_Float:nth-of-type(2) { animation-delay: -1.2s; }
  .HASM_UseCases_Float:nth-of-type(3) { animation-delay: -2.4s; }
  .HASM_UseCases_Glow { fill: var(--theme-soft); stroke: var(--theme-primary); stroke-width: 3; }
  .HASM_UseCases_Check { fill: none; stroke: var(--theme-accent-readable); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
  .HASM_UseCases_FlowLabels { display: flex; justify-content: space-between; gap: 8px; padding: 0 14px 14px; color: var(--theme-muted); font-size: 0.72rem; font-weight: 700; }
  .HASM_UseCases_FlowLabels span { text-align: center; }
  .HASM_UseCases_Benefits { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .HASM_UseCases_Benefit { min-height: 132px; padding: 18px; border: 1px solid var(--theme-border); border-radius: 12px; background: var(--theme-surface); }
  .HASM_UseCases_BenefitIndex { color: var(--theme-accent-readable); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; }
  .HASM_UseCases_Benefit h2 { margin: 8px 0 2px; font-size: 1.05rem; line-height: 1.35; }
  .HASM_UseCases_Benefit p { margin: 0; color: var(--theme-muted); font-size: 0.88rem; }
  @keyframes hasm-usecases-flow { to { stroke-dashoffset: -68; } }
  @keyframes hasm-usecases-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
  @media (max-width: 760px) {
    .HASM_UseCases_Hero { grid-template-columns: 1fr; gap: 28px; padding: 32px 0 36px; }
    .HASM_UseCases_Visual { max-width: 560px; }
    .HASM_UseCases_Benefits { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 420px) {
    .HASM_UseCases_Benefit { min-height: 120px; padding: 14px; }
    .HASM_UseCases_FlowLabels { font-size: 0.62rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .HASM_UseCases_Path, .HASM_UseCases_Float { animation: none; }
  }
`;

function ExperienceIllustration({ labels }) {
  return (
    <figure className="HASM_UseCases_Visual" aria-label={labels.join(' → ')}>
      <svg viewBox="0 0 600 280" role="img" aria-hidden="true">
        <path className="HASM_UseCases_Path" d="M142 87 C220 87 215 145 300 145 S392 87 466 87 M142 145 C220 145 215 145 300 145 S392 203 466 203 M142 203 C220 203 215 145 300 145 S392 145 466 145" />
        <g className="HASM_UseCases_Float">
          <rect className="HASM_UseCases_Card" x="48" y="58" width="104" height="58" rx="8" />
          <path className="HASM_UseCases_CardLine" d="M64 77h48 M64 94h32" />
          <circle className="HASM_UseCases_Node" cx="142" cy="87" r="7" />
        </g>
        <g className="HASM_UseCases_Float">
          <rect className="HASM_UseCases_Card" x="48" y="116" width="104" height="58" rx="8" />
          <path className="HASM_UseCases_CardLine" d="M64 135h58 M64 152h38" />
          <circle className="HASM_UseCases_Node" cx="142" cy="145" r="7" />
        </g>
        <g className="HASM_UseCases_Float">
          <rect className="HASM_UseCases_Card" x="48" y="174" width="104" height="58" rx="8" />
          <path className="HASM_UseCases_CardLine" d="M64 193h44 M64 210h54" />
          <circle className="HASM_UseCases_Node" cx="142" cy="203" r="7" />
        </g>
        <circle className="HASM_UseCases_Node" cx="300" cy="145" r="18" />
        <circle className="HASM_UseCases_Glow" cx="486" cy="145" r="58" />
        <path className="HASM_UseCases_Check" d="M462 146l16 16 34-38" />
        <path className="HASM_UseCases_Path" d="M520 145h34" />
      </svg>
      <figcaption className="HASM_UseCases_FlowLabels">
        {labels.map((label) => <span key={label}>{label}</span>)}
      </figcaption>
    </figure>
  );
}

export const HASM_Use_Cases_Page = ({ onNavigateHome }) => {
  const { t } = useLanguage();

  return (
    <div className="HASM_UseCases">
      <style>{styles}</style>
      <SiteHeader onNavigateHome={onNavigateHome} />
      <main className="HASM_UseCases_Inner">
        <section className="HASM_UseCases_Hero">
          <div>
            <div className="HASM_UseCases_Kicker">{t.useCasesKicker}</div>
            <h1 className="HASM_UseCases_Title">{t.useCasesTitle}</h1>
            <p className="HASM_UseCases_Lead">{t.useCasesLead}</p>
          </div>
          <ExperienceIllustration labels={t.useCasesFlow} />
        </section>
        <section className="HASM_UseCases_Benefits" aria-label={t.useCasesKicker}>
          {t.useCasesBenefits.map(([title, benefit], index) => (
            <article className="HASM_UseCases_Benefit" key={title}>
              <div className="HASM_UseCases_BenefitIndex">{String(index + 1).padStart(2, '0')}</div>
              <h2>{title}</h2>
              <p>{benefit}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HASM_Use_Cases_Page;
