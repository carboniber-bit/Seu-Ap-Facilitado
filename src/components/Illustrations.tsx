/** Ilustrações em traço dourado, desenhadas para os cartões de serviços. */
const G = '#f6b646'

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <pattern id="ill-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke={G} strokeOpacity="0.07" strokeWidth="0.6" />
        </pattern>
        <radialGradient id="ill-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor={G} stopOpacity="0.18" />
          <stop offset="1" stopColor={G} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="150" fill="url(#ill-grid)" />
      <rect width="240" height="150" fill="url(#ill-glow)" />
      <g fill="none" stroke={G} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  )
}

/** Prédio em obra com guindaste ao lado de um prédio pronto. */
export function ArtEmpreendimento() {
  return (
    <Frame label="Ilustração: prédio em construção com guindaste e prédio pronto ao lado">
      <path d="M8 125H232" />
      <path d="M12 125V98h14V84h12v18h10V90h12v35" strokeOpacity="0.3" />
      {/* prédio em obra */}
      <rect x="62" y="65" width="60" height="60" fill="rgba(246,182,70,0.05)" />
      <path d="M62 85h60M62 105h60M82 65v60M102 65v60" />
      <rect x="82.8" y="105.8" width="18.4" height="18.4" fill={G} fillOpacity="0.35" stroke="none" />
      <rect x="62.8" y="85.8" width="18.4" height="18.4" fill={G} fillOpacity="0.2" stroke="none" />
      <path d="M62 65V45M82 65V45M102 65V45M122 65V45M62 45h60" strokeDasharray="3 3" strokeOpacity="0.7" />
      {/* guindaste */}
      <path d="M146 125V22M156 125V22M146 125l10-14M146 111l10-14M146 97l10-14M146 83l10-14M146 69l10-14M146 55l10-14M146 41l10-14" strokeWidth="1.2" />
      <path d="M96 22h112M146 22l-22-8h-14M156 22l20-8" />
      <rect x="192" y="22" width="14" height="9" fill={G} fillOpacity="0.5" />
      <path d="M110 22v24" strokeWidth="1" />
      <rect x="105" y="46" width="10" height="7" fill={G} />
      {/* prédio pronto */}
      <rect x="176" y="52" width="40" height="73" fill="rgba(246,182,70,0.06)" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}${c}`}
            x={181 + c * 11}
            y={58 + r * 13}
            width="7"
            height="8"
            fill={G}
            fillOpacity={(r + c) % 3 === 0 ? 0.9 : 0.25}
            stroke="none"
          />
        )),
      )}
    </Frame>
  )
}

/** Conversa e proposta: contrato com selo, balões e caneta. */
export function ArtNegociar() {
  return (
    <Frame label="Ilustração: contrato com selo de aprovado, balões de conversa e caneta">
      <rect x="78" y="16" width="86" height="116" rx="8" fill="rgba(246,182,70,0.05)" />
      <path d="M92 36h30" strokeWidth="2.6" />
      <path d="M92 52h58M92 63h58M92 74h40" strokeOpacity="0.55" />
      <circle cx="136" cy="108" r="16" fill={G} stroke="none" />
      <path d="M128.5 108l5.5 5.5 10-11" stroke="#000" strokeWidth="2.4" />
      {/* balões */}
      <path d="M14 34h48a8 8 0 018 8v16a8 8 0 01-8 8H34l-10 9v-9h-10a8 8 0 01-8-8V42a8 8 0 018-8z" transform="translate(-4 -4)" fill="rgba(246,182,70,0.05)" />
      <g fill={G} stroke="none">
        <circle cx="20" cy="46" r="2.4" />
        <circle cx="31" cy="46" r="2.4" />
        <circle cx="42" cy="46" r="2.4" />
      </g>
      <rect x="180" y="62" width="52" height="34" rx="9" fill="rgba(246,182,70,0.05)" />
      <path d="M212 96l8 10v-10" fill="none" />
      <text x="206" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill={G} stroke="none">
        R$
      </text>
      {/* caneta */}
      <path d="M52 128l38-38" strokeWidth="6" strokeOpacity="0.9" />
      <path d="M52 128l-4 6 6-4z" fill={G} />
    </Frame>
  )
}

/** Papelada resolvida: documentos, assinatura e chave. */
export function ArtPapelada() {
  return (
    <Frame label="Ilustração: pilha de documentos assinados, carimbo de aprovado e chave">
      <rect x="54" y="26" width="84" height="102" rx="6" transform="rotate(-9 96 77)" strokeOpacity="0.35" />
      <rect x="52" y="24" width="84" height="102" rx="6" transform="rotate(6 94 75)" strokeOpacity="0.6" />
      <rect x="48" y="20" width="84" height="106" rx="6" fill="#0c0c0d" />
      <path d="M62 40h36" strokeWidth="2.6" />
      <path d="M62 56h56M62 67h56M62 78h38" strokeOpacity="0.55" />
      <path d="M62 108q8-16 14 0t14 0 14-8" strokeWidth="1.8" />
      <circle cx="114" cy="46" r="13" strokeDasharray="3 2.4" />
      <path d="M108 46l4.5 4.5 8-9" strokeWidth="2.2" />
      {/* chave */}
      <circle cx="198" cy="108" r="12" fill="rgba(246,182,70,0.08)" />
      <circle cx="198" cy="108" r="4" />
      <path d="M186 108h-34M164 108v9M172 108v7" strokeWidth="2.4" />
      {/* casinha */}
      <path d="M182 56l16-14 16 14M186 53v20h24V53" strokeOpacity="0.6" />
    </Frame>
  )
}
