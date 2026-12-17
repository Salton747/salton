"use client";
/** Ilustração vetorial de mapa (não é captura do sistema). */
export function MapArt() {
  let s = 7;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const streets: string[] = [];
  for (let i = 0; i < 22; i++) {
    const y = 20 + i * 30 + r() * 12;
    streets.push(`M-20 ${y} C 300 ${y + (r() - 0.5) * 80}, 700 ${y + (r() - 0.5) * 80}, 1020 ${y + (r() - 0.5) * 40}`);
  }
  for (let i = 0; i < 26; i++) {
    const x = 10 + i * 40 + r() * 14;
    streets.push(`M${x} -20 C ${x + (r() - 0.5) * 70} 200, ${x + (r() - 0.5) * 70} 460, ${x + (r() - 0.5) * 40} 720`);
  }
  const pins = [
    [228, 236], [402, 318], [520, 190], [640, 402], [760, 262], [338, 480], [585, 540], [842, 470],
  ];
  return (
    <svg className="mapart" viewBox="0 0 1000 690" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity=".14" fill="none" strokeWidth="1">
        {streets.map((d, i) => (
          <path key={i} d={d} className="map-street" />
        ))}
      </g>
      <path d="M-20 600 C 220 520, 300 640, 520 560 S 820 430, 1020 520" fill="none" stroke="var(--acc)" strokeOpacity=".35" strokeWidth="10" strokeLinecap="round" className="map-river" />
      <path d={`M${pins.map((p) => p.join(" ")).join(" L")}`} fill="none" stroke="var(--acc)" strokeWidth="2" strokeDasharray="4 7" className="map-route" />
      {pins.map(([x, y], i) => (
        <g key={i} className="map-pin" transform={`translate(${x} ${y})`}>
          <circle r="18" fill="var(--acc)" opacity=".14" />
          <circle r="6.5" fill="var(--acc)" />
          <circle r="2.4" fill="var(--bg)" />
        </g>
      ))}
    </svg>
  );
}
