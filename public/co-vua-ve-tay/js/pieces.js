// Renders the hand-drawn chess pieces extracted from the EPS vector set

export function createPieceSVG(pieceCode, extraClass = '') {
  const img = document.createElement('img');
  img.src = `assets/pieces/${pieceCode}.svg`;
  img.alt = pieceCode;
  img.draggable = false;
  img.className = `chess-piece ${extraClass}`.trim();
  return img;
}

// Hand-drawn spiky impact burst + motion arcs + sparkles (matching #12 of the EPS)
export function createCaptureBurstSVG(inkColor = '#1b4ea8') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.setAttribute('class', 'capture-burst-svg');
  svg.innerHTML = `
    <!-- Spiky impact starburst -->
    <path d="M60,12 L68,36 L94,20 L80,44 L108,52 L84,64 L102,88 L74,78 L66,108 L54,82 L28,98 L40,72 L12,64 L36,52 L18,28 L46,38 Z"
      fill="rgba(252,251,247,0.85)" stroke="${inkColor}" stroke-width="2.6" stroke-linejoin="round"/>
    <!-- Inner impact lines -->
    <path d="M60,26 L60,40 M84,36 L74,46 M92,62 L78,62 M76,86 L68,74 M42,84 L50,72 M28,58 L42,58 M38,34 L48,44"
      stroke="${inkColor}" stroke-width="2" stroke-linecap="round"/>
    <!-- Motion swoosh arcs -->
    <path d="M10,22 Q32,6 56,10" fill="none" stroke="${inkColor}" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>
    <path d="M88,16 Q108,28 110,50" fill="none" stroke="${inkColor}" stroke-width="2" stroke-linecap="round"/>
    <!-- Sparkle stars -->
    <path d="M20,90 L23,82 L26,90 L34,93 L26,96 L23,104 L20,96 L12,93 Z" fill="${inkColor}"/>
    <path d="M96,94 L98,89 L100,94 L105,96 L100,98 L98,103 L96,98 L91,96 Z" fill="${inkColor}"/>
  `;
  return svg;
}
