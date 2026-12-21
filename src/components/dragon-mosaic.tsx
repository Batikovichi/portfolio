/*
 * The site's pixel dragon, laid as a ceramic mosaic. Pure SVG rendered on the server.
 */
const DRAGON = [
  "....WW..........",
  "...WWWW.........",
  "..WWWWWW...GGG..",
  "...WWWWW..GGKGG.",
  "....WWGGGGGGGGGF",
  "D..GGGGGGGGGLL..",
  ".DGGGGGGGGGLL...",
  "..GGLLLLLGG.....",
  "...GGLLLGG......",
  "...G.G..G.G.....",
  "...D.D..D.D.....",
];
const COLORS: Record<string, string> = { G: "#6fb95a", D: "#3f8a4a", L: "#d9efae", W: "#a5d88a", K: "#06231a", F: "#ffc928" };
const GLAZE = ["#0d4a38", "#0f5340", "#0b4333", "#115a46", "#0c4d3b"];
const COLS = 24;
const ROWS = 17;
const hash = (x: number, y: number) => {
  const h = Math.imul((x * 374761393 + y * 668265263) ^ 0x5bd1e995, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

export function DragonMosaic() {
  return (
    <svg className="mosaic" viewBox={`0 0 ${COLS} ${ROWS}`} aria-hidden="true">
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const x = i % COLS;
        const y = Math.floor(i / COLS);
        const ch = DRAGON[y - 3]?.[x - 4];
        const fill = ch && ch !== "." ? COLORS[ch] : GLAZE[Math.floor(hash(x, y) * GLAZE.length)];
        const turn = ((hash(y + 9, x) - 0.5) * 5).toFixed(1);
        return <rect key={i} x={x + 0.05} y={y + 0.05} width={0.9} height={0.9} rx={0.07} fill={fill} transform={`rotate(${turn} ${x + 0.5} ${y + 0.5})`} />;
      })}
    </svg>
  );
}
