// Small illustrations for each week's project (static SVG markup).
const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

export const MOCKS = {
  1: `<rect class="m-s" x="24" y="14" width="192" height="112" rx="6"/><line class="m-k" x1="120" y1="22" x2="120" y2="118"/><line class="m-k" x1="32" y1="70" x2="208" y2="70"/><rect class="m-c" x="124" y="18" width="88" height="48" rx="4"/><circle class="m-a" cx="164" cy="38" r="7"/><circle class="m-a" cx="190" cy="52" r="5"/><circle class="m-n" cx="78" cy="44" r="6"/><circle class="m-n" cx="150" cy="96" r="5"/><circle class="m-l" cx="64" cy="100" r="5"/><circle class="m-l" cx="92" cy="90" r="4"/>`,
  2: `<rect class="m-s" x="24" y="16" width="192" height="108" rx="6"/>${rows(4, (i) => `<rect class="m-l" x="36" y="${30 + i * 22}" width="46" height="8" rx="4"/><rect class="m-c" x="92" y="${29 + i * 22}" width="96" height="10" rx="5"/><rect class="${i === 0 ? "m-a" : "m-n"}" x="92" y="${29 + i * 22}" width="${[86, 62, 48, 30][i]}" height="10" rx="5"/><circle class="${i === 0 ? "m-g" : "m-l"}" cx="202" cy="${34 + i * 22}" r="5"/>`)}`,
  3: `<rect class="m-s" x="84" y="8" width="72" height="124" rx="10"/><rect class="m-a" x="92" y="18" width="56" height="12" rx="3"/><rect class="m-c" x="92" y="38" width="56" height="34" rx="4"/><rect class="m-l" x="92" y="80" width="40" height="6" rx="3"/><rect class="m-l" x="92" y="92" width="52" height="6" rx="3"/><rect class="m-n" x="92" y="108" width="24" height="12" rx="6"/><rect class="m-t" x="120" y="108" width="28" height="12" rx="6"/><rect class="m-c" x="22" y="40" width="48" height="60" rx="6"/><rect class="m-c" x="170" y="40" width="48" height="60" rx="6"/>`,
  4: `<rect class="m-s" x="24" y="12" width="192" height="116" rx="6"/><rect class="m-c" x="36" y="24" width="110" height="20" rx="10"/><rect class="m-a" x="100" y="52" width="104" height="20" rx="10"/><rect class="m-c" x="36" y="80" width="130" height="20" rx="10"/><rect class="m-n" x="36" y="106" width="44" height="12" rx="3"/><rect class="m-n" x="84" y="106" width="44" height="12" rx="3"/>`,
  5: `<rect class="m-s" x="24" y="12" width="192" height="116" rx="6"/>${rows(5, (i) => `<rect class="m-l" x="36" y="${24 + i * 20}" width="92" height="8" rx="4"/><rect class="${[1, 1, 0, 1, 1][i] ? "m-g" : "m-b"}" x="140" y="${21 + i * 20}" width="30" height="14" rx="7"/><rect class="m-c" x="178" y="${21 + i * 20}" width="26" height="14" rx="3"/>`)}`,
  6: `<line class="m-ka" x1="58" y1="70" x2="96" y2="70"/><line class="m-ka" x1="144" y1="70" x2="182" y2="40"/><line class="m-ka" x1="144" y1="70" x2="182" y2="100"/><rect class="m-a" x="18" y="54" width="40" height="32" rx="8"/><rect class="m-s" x="96" y="50" width="48" height="40" rx="20"/><circle class="m-n" cx="120" cy="70" r="8"/><rect class="m-t" x="182" y="26" width="40" height="28" rx="6"/><rect class="m-t" x="182" y="86" width="40" height="28" rx="6"/>`,
  7: `<rect class="m-s" x="60" y="8" width="120" height="124" rx="4"/><rect class="m-a" x="72" y="20" width="64" height="10" rx="2"/>${rows(7, (i) => `<rect class="${i === 2 || i === 5 ? "m-n" : "m-l"}" x="72" y="${40 + i * 12}" width="${[96, 84, 40, 92, 78, 40, 66][i]}" height="6" rx="3"/>`)}`,
  8: `<rect class="m-s" x="20" y="14" width="200" height="112" rx="6"/>${rows(5, (i) => `<rect class="${i === 4 ? "m-a" : "m-c"}" x="${40 + i * 30}" y="${110 - [24, 38, 50, 64, 84][i]}" width="20" height="${[24, 38, 50, 64, 84][i]}" rx="3"/>`)}<circle class="m-n" cx="196" cy="34" r="12"/><path class="m-s" d="M192 28l10 6l-10 6z"/>`,
};

export function Mock({ week }) {
  return (
    <span className="mock" aria-hidden="true">
      <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid meet" dangerouslySetInnerHTML={{ __html: MOCKS[week] }} />
    </span>
  );
}
