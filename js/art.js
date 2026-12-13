// Placeholder jewelry drawings (SVG) used until real photos are added.
(function () {
  const METALS = {
    "Yellow Gold": ["#f6e3a6", "#c9a14a", "#8f6d22"],
    "White Gold": ["#f4f5f7", "#c3c7cd", "#80868f"],
    "Platinum": ["#f2f3f5", "#b9bec6", "#767c86"],
    "Rose Gold": ["#f7d9cf", "#d59a85", "#9a5e4b"]
  };
  const BGS = ["#faf7f2", "#f4efe6", "#f2f0ec", "#f7f1ea"];

  function defs(uid, m) {
    return `<defs>
      <linearGradient id="m${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${m[0]}"/><stop offset=".5" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/>
      </linearGradient>
      <linearGradient id="g${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#dfe9f3"/><stop offset="1" stop-color="#a9bccf"/>
      </linearGradient>
      <radialGradient id="s${uid}" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>`;
  }
  const gem = (uid, x, y, r) =>
    `<g transform="translate(${x} ${y})"><polygon points="0,${-r} ${r * .95},${-r * .3} ${r * .6},${r} ${-r * .6},${r} ${-r * .95},${-r * .3}" fill="url(#g${uid})" stroke="#8aa0b6" stroke-width="1.2"/>
     <polyline points="${-r * .95},${-r * .3} 0,${r * .1} ${r * .95},${-r * .3}" fill="none" stroke="#fff" stroke-width="1" opacity=".9"/>
     <line x1="0" y1="${-r}" x2="0" y2="${r * .1}" stroke="#fff" stroke-width="1" opacity=".8"/></g>`;
  const sparkle = (x, y, s) =>
    `<path d="M${x} ${y - s}L${x + s * .25} ${y - s * .25}L${x + s} ${y}L${x + s * .25} ${y + s * .25}L${x} ${y + s}L${x - s * .25} ${y + s * .25}L${x - s} ${y}L${x - s * .25} ${y - s * .25}Z" fill="#fff" opacity=".9"/>`;

  function shape(p, uid) {
    const M = `url(#m${uid})`;
    const hasGem = p.collection === "diamond";
    switch (p.type) {
      case "engagement":
      case "ring":
        return `<ellipse cx="100" cy="168" rx="52" ry="8" fill="url(#s${uid})"/>
          <ellipse cx="100" cy="118" rx="46" ry="46" fill="none" stroke="${M}" stroke-width="11"/>
          ${hasGem ? `<path d="M88 74 L100 64 L112 74" fill="none" stroke="${M}" stroke-width="4"/>` + gem(uid, 100, 58, p.type === "engagement" ? 18 : 10) : ""}
          ${hasGem && p.type === "ring" ? gem(uid, 76, 76, 7) + gem(uid, 124, 76, 7) : ""}
          ${!hasGem ? `<rect x="80" y="64" width="40" height="22" rx="6" fill="${M}"/>` : ""}
          ${sparkle(140, 52, 7)}`;
      case "earrings":
        return `<ellipse cx="100" cy="170" rx="60" ry="7" fill="url(#s${uid})"/>
          ${hasGem ? gem(uid, 70, 100, 18) + gem(uid, 130, 100, 18)
            : `<circle cx="70" cy="100" r="30" fill="none" stroke="${M}" stroke-width="7"/><circle cx="130" cy="100" r="30" fill="none" stroke="${M}" stroke-width="7"/>`}
          ${sparkle(150, 60, 6)}`;
      case "necklace":
      case "set": {
        let beads = "";
        for (let i = 0; i <= 16; i++) {
          const t = Math.PI * (0.1 + 0.8 * (i / 16));
          const x = 100 - Math.cos(t) * 70, y = 50 + Math.sin(t) * 90;
          beads += hasGem ? gem(uid, x, y, 5) : `<circle cx="${x}" cy="${y}" r="5.5" fill="${M}"/>`;
        }
        return `<path d="M30 50 Q100 190 170 50" fill="none" stroke="${M}" stroke-width="3"/>${beads}
          ${p.type === "set" ? `<circle cx="100" cy="148" r="14" fill="${M}"/><circle cx="100" cy="148" r="7" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>` : ""}
          ${sparkle(150, 40, 7)}`;
      }
      case "bracelet": {
        let links = "";
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * Math.PI * 2;
          const x = 100 + Math.cos(a) * 58, y = 105 + Math.sin(a) * 30;
          links += hasGem ? gem(uid, x, y, 6) : `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="none" stroke="${M}" stroke-width="3"/>`;
        }
        return `<ellipse cx="100" cy="160" rx="66" ry="8" fill="url(#s${uid})"/>
          <ellipse cx="100" cy="105" rx="58" ry="30" fill="none" stroke="${M}" stroke-width="${hasGem ? 4 : 9}"/>${links}${sparkle(150, 60, 6)}`;
      }
      case "pendant":
        return `<path d="M50 30 Q100 120 150 30" fill="none" stroke="${M}" stroke-width="2.5"/>
          <circle cx="100" cy="98" r="6" fill="none" stroke="${M}" stroke-width="3"/>
          ${hasGem ? gem(uid, 100, 126, 22) : `<path d="M100 104 C 70 120, 74 160, 100 172 C 126 160, 130 120, 100 104Z" fill="${M}"/>`}
          ${sparkle(140, 110, 7)}`;
      case "cross":
        return `<path d="M60 26 Q100 70 140 26" fill="none" stroke="${M}" stroke-width="2.5"/>
          <circle cx="100" cy="58" r="5" fill="none" stroke="${M}" stroke-width="3"/>
          <g transform="translate(100 112)" fill="none" stroke="${M}" stroke-width="7" stroke-linecap="round">
            <path d="M0 -46 V46 M-40 -6 H40"/>
            <circle cx="0" cy="-46" r="8"/><circle cx="0" cy="46" r="8"/><circle cx="-40" cy="-6" r="8"/><circle cx="40" cy="-6" r="8"/>
            <rect x="-14" y="-20" width="28" height="28" transform="rotate(45 0 -6)"/>
          </g>${sparkle(150, 70, 6)}`;
      default:
        return gem(uid, 100, 100, 30);
    }
  }

  let counter = 0;
  window.jewelryArt = function (p, variant = 0) {
    const uid = "a" + (counter++);
    const m = METALS[p.metal] || METALS["Yellow Gold"];
    const bg = BGS[(p.id.charCodeAt(p.id.length - 1) + variant) % BGS.length];
    const rot = [0, -12, 10, 0][variant % 4];
    const scale = [1, 1.15, 0.9, 1.3][variant % 4];
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}" style="width:100%;height:100%">
      ${defs(uid, m)}<rect width="200" height="200" fill="${bg}"/>
      <g transform="translate(100 100) rotate(${rot}) scale(${scale}) translate(-100 -100)">${shape(p, uid)}</g></svg>`;
  };

  // Returns HTML for a product image: real photo if provided, else drawing.
  window.productImage = function (p, i = 0) {
    if (p.images && p.images.length) {
      const src = p.images[Math.min(i, p.images.length - 1)];
      return `<img src="${src}" alt="${p.name}" loading="lazy">`;
    }
    return window.jewelryArt(p, i);
  };
})();
