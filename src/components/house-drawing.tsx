/* The house cut open, seen from the garden. A drawing in units of 1000 × 940; the ground line is at 740.
   Sky, hills and soil run far past both sides, so it fits any screen. */

const L = -1700;
const R = 2700;
const n = (v: number) => v.toFixed(1);
const wave = (y: number, a: number, f: number, s: number) => {
  let d = `M${L} 2200`;
  for (let x = L; x <= R; x += 40) d += `L${x} ${n(y + Math.sin(x * f + s) * a + Math.sin(x * f * 2.3 + s * 2) * a * 0.4)}`;
  return `${d}L${R} 2200Z`;
};
const hash = (i: number) => Math.abs(Math.sin(i * 127.1 + 11.7) * 43758.5453) % 1;
const range = (k: number) => Array.from({ length: k }, (_, i) => i);

const SOIL: [number, string, string][] = [
  [740, "#4a3428", "#6b4d3b"],
  [772, "#d29a42", "#e8bd70"],
  [822, "#a94c2c", "#c8704c"],
  [874, "#dcc08a", "#f0dcb0"],
  [918, "#64797f", "#9db0b4"],
];

function Tree({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 0L-4 -70H4L6 0Z" fill="#6b4a30" />
      <path d="M0 -50L-26 -84M0 -62L22 -92" stroke="#6b4a30" strokeWidth="5" />
      <circle cx="-26" cy="-98" r="34" fill={c} />
      <circle cx="28" cy="-104" r="36" fill={c} />
      <circle cx="0" cy="-136" r="40" fill={c} />
      <path d="M-34 -120a34 34 0 0 1 22 -34M-8 -166a34 34 0 0 1 30 4" stroke="#fff" strokeOpacity=".25" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Roof() {
  return (
    <g>
      {/* Attic behind the cut */}
      <path d="M430 100H628L782 336H430Z" fill="#7a5638" />
      <path d="M430 118H640L650 134H430Z" fill="#5c3f28" />
      {[470, 540, 610].map((x) => <path key={x} d={`M${x} 118L${x + 46} 330h12L${x + 12} 118Z`} fill="#8f6845" />)}
      <path d="M436 330V176H664L764 330Z" fill="#e8c65c" />
      <path d="M436 196q20 14 40 0t40 0 40 0 40 0 40 0 40 0M436 236q20 14 40 0t40 0 40 0 40 0 40 0 40 0M436 276q20 14 40 0t40 0 40 0 40 0 40 0 40 0 40 0" stroke="#c9a23a" strokeWidth="3" fill="none" />
      {[436, 496, 556, 616, 676, 734].map((x) => <rect key={x} x={x} y={x < 670 ? 176 : x < 700 ? 200 : 288} width="9" height={x < 670 ? 154 : x < 700 ? 130 : 42} fill="#c5cfd3" />)}
      <path d="M436 176H664L670 186H436Z" fill="#aab7bc" />
      <rect x="436" y="176" width="124" height="154" fill="#b4dccd" />
      <path d="M498 176V330M436 254H560" stroke="#8fc0ae" strokeWidth="2.5" />
      {range(12).map((i) => <circle key={i} cx={446 + (i % 4) * 34} cy={190 + Math.floor(i / 4) * 60} r="2" fill="#5f8f7e" />)}
      <path d="M590 330V258H650V300H702" stroke="#d5542c" strokeWidth="7" fill="none" strokeLinejoin="round" />
      {/* Chimney */}
      <rect x="560" y="28" width="46" height="66" fill="#a5492f" />
      <path d="M560 44h46M560 60h46M560 76h46M576 28v16M592 44v16M574 60v16M594 76v16" stroke="#c97a5e" strokeWidth="2" />
      <rect x="553" y="20" width="60" height="11" fill="#6f7a78" />
      {/* Right slope and ridge in section */}
      <path d="M626 86L648 86 822 344H786Z" fill="#0f5340" />
      <path d="M430 86H640L632 104H430Z" fill="#0f5340" />
      {/* The front slope: painted, washed, still dirty */}
      <path d="M180 86H430V344H-4Z" fill="#b9beb5" />
      <path d="M322 86H430V344H338l-14 -40 10 -46 -16 -52 12 -50 -10 -40Z" fill="#7d7f6c" />
      <path d="M350 130q24 -12 44 4t24 34 -30 12 -38 -50M360 262q30 -10 50 10t-14 34 -36 -44" fill="#66704a" opacity=".8" />
      <path d="M180 86H262l8 34 -14 40 10 46 -16 44 12 50 -8 44H-4Z" fill="#2c9a6c" />
      {range(23).map((i) => {
        const t = i / 22;
        return <path key={i} d={`M${n(182 + 246 * t)} 86L${n(-2 + 430 * t)} 344`} stroke="#0a241b" strokeOpacity=".17" strokeWidth="3" />;
      })}
      <path d="M118 172H430M58 256H430" stroke="#0a241b" strokeOpacity=".22" strokeWidth="4" />
      <path d="M174 80H434V94H168Z" fill="#0f5340" />
      <path d="M-10 336H430V350H-14Z" fill="#dfe5e1" />
      <path d="M430 80v270" stroke="#fbfcfb" strokeWidth="9" />
      {/* Roofer with the lance */}
      <g className="hd-jet">
        <path d="M322 226L374 262 352 292Z" fill="#fff" opacity=".85" />
        <path d="M322 226L384 252M322 226L368 288M322 226L380 276" stroke="#fff" strokeWidth="3" strokeDasharray="7 7" />
      </g>
      <path d="M322 226L276 208" stroke="#33413c" strokeWidth="5" strokeLinecap="round" />
      <path d="M262 288L268 240 282 240 288 290" stroke="#35547a" strokeWidth="13" fill="none" strokeLinejoin="round" />
      <path d="M256 294h15M282 295h16" stroke="#20201e" strokeWidth="9" strokeLinecap="round" />
      <path d="M264 242L266 190Q275 180 286 190L286 242Z" fill="#e8612c" />
      <path d="M265 216H286" stroke="#ffe9a8" strokeWidth="5" />
      <path d="M279 196L300 214" stroke="#c94f20" strokeWidth="10" strokeLinecap="round" />
      <circle cx="277" cy="172" r="11" fill="#e9b48c" />
      <path d="M263 170a14 14 0 0 1 28 0l5 2h-33Z" fill="#ffc928" />
    </g>
  );
}

function Bedroom() {
  return (
    <g>
      <rect x="62" y="352" width="376" height="180" fill="#e9dcc6" />
      <rect x="62" y="516" width="376" height="16" fill="#a9774a" />
      {/* Plaster wall with a lamp shining along it */}
      <rect x="314" y="352" width="124" height="164" fill="#4a3a50" />
      <path className="hd-lamp" d="M376 356L318 470Q376 500 434 470Z" fill="#ffd98f" opacity=".5" />
      <g stroke="#d8b98a" strokeOpacity=".55" strokeWidth="3" fill="none">
        {range(6).map((i) => <path key={i} d={`M316 ${376 + i * 22}q15 -12 30 0t30 0 30 0 30 0`} />)}
      </g>
      <path d="M376 352v8" stroke="#1e1a20" strokeWidth="3" />
      <path d="M362 370q14 -18 28 0Z" fill="#ffc928" />
      {/* Bed */}
      <rect x="330" y="466" width="104" height="40" rx="5" fill="#0f5340" />
      <path d="M326 480H438V506H326Z" fill="#f6f7f4" />
      <path d="M326 490H398V512H326Z" fill="#2c9a6c" />
      <rect x="404" y="468" width="28" height="15" rx="6" fill="#fff" />
      <path d="M332 506v10M430 506v10" stroke="#5c3f28" strokeWidth="6" />
      {/* Wardrobe, two doors open */}
      <rect x="82" y="382" width="208" height="134" fill="#8b5e38" />
      <rect x="138" y="388" width="98" height="90" fill="#3d2716" />
      <path d="M138 418H236M187 388v90" stroke="#b98b5b" strokeWidth="4" />
      <path d="M146 424v34h12v-34M162 424v26h10v-26M196 424v40h12v-40M213 424v30h11v-30" fill="#e5281b" />
      <path d="M162 424h10v26h-10zM213 424h11v30h-11z" fill="#4a78a8" />
      <path d="M144 418v-18h9v18zM156 418v-24h8v24zM167 418v-14h12v14z" fill="#ffc928" />
      <path d="M196 418v-12h30v12z" fill="#dfe5e1" />
      <path d="M88 388h46v90h-46zM240 388h44v90h-44z" fill="#d0a273" />
      <path d="M138 388L112 378V488L138 478ZM236 388L262 378V488L236 478Z" fill="#e2bb8f" />
      <path d="M88 483h196v13H88zM88 499h196v13H88z" fill="#d0a273" />
      <path d="M118 428v12M256 428v12M176 489h20M176 505h20" stroke="#4b301b" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Bath() {
  return (
    <g>
      <rect x="448" y="352" width="310" height="180" fill="#cfe0e2" />
      <path d={range(12).map((i) => `M${448 + i * 28} 352V516`).join("") + range(6).map((i) => `M448 ${376 + i * 28}H758`).join("")} stroke="#b3cacd" strokeWidth="2" />
      <rect x="448" y="516" width="310" height="16" fill="#7c8f93" />
      {/* Shower corner */}
      <rect x="622" y="352" width="136" height="164" fill="#a9c3c7" />
      <path d={range(5).map((i) => `M${622 + i * 28} 352V516`).join("") + range(6).map((i) => `M622 ${376 + i * 28}H758`).join("")} stroke="#94b1b6" strokeWidth="2" />
      <path d="M622 512L700 520H758V532H622Z" fill="#5d7277" />
      <path d="M742 440V386H700" stroke="#33413c" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M680 392q20 -16 40 0Z" fill="#33413c" />
      <path className="hd-rain" d="M686 398L680 512M694 398L691 514M702 398V514M710 398L714 514M717 398L725 512" stroke="#fff" strokeWidth="3.4" strokeDasharray="12 10" />
      <ellipse cx="702" cy="517" rx="36" ry="4" fill="#dff4f8" />
      <rect x="622" y="376" width="7" height="140" fill="#eefafa" stroke="#33413c" strokeWidth="1.5" />
      {/* Basin and mirror */}
      <rect x="480" y="392" width="56" height="50" rx="4" fill="#f4fbfb" stroke="#0f5340" strokeWidth="5" />
      <path d="M490 432L516 402M504 434L526 408" stroke="#cfe6e8" strokeWidth="4" />
      <path d="M472 462H544Q540 486 508 486T472 462Z" fill="#fff" />
      <path d="M500 486H516V516H500Z" fill="#e6eeee" />
      <path d="M508 462V452H518" stroke="#33413c" strokeWidth="5" fill="none" />
      <path d="M566 432v52" stroke="#33413c" strokeWidth="3" />
      <rect x="558" y="438" width="36" height="42" fill="#ffc928" />
      <path d="M558 470h36" stroke="#e0a800" strokeWidth="4" />
    </g>
  );
}

function Hall() {
  return (
    <g>
      <rect x="62" y="548" width="188" height="188" fill="#d8ddd5" />
      <rect x="62" y="720" width="188" height="16" fill="#6f7a78" />
      <rect x="72" y="600" width="70" height="120" fill="#b9713a" />
      <path d="M82 612h50v42H82zM82 664h50v44H82z" fill="#a25f2d" />
      <circle cx="132" cy="660" r="4" fill="#ffc928" />
      {/* Fuse box with cables */}
      <path d="M176 592V548M196 592V548M216 592V548" stroke="#38668c" strokeWidth="5" />
      <path d="M186 592V548M206 592V548" stroke="#d9a92e" strokeWidth="5" />
      <rect x="160" y="590" width="74" height="80" rx="4" fill="#fbfcfb" stroke="#87918b" strokeWidth="4" />
      {range(2).map((r) => range(5).map((i) => (
        <g key={`${r}${i}`}>
          <rect x={167 + i * 12.4} y={600 + r * 34} width="10.4" height="25" fill="#dfe5e1" />
          <rect x={169.4 + i * 12.4} y={604 + r * 34 + (r && i > 2 ? 8 : 0)} width="5.6" height="9" fill="#20302a" />
          <rect x={169.4 + i * 12.4} y={620.5 + r * 34} width="5.6" height="3" fill={r && i > 2 ? "#2c9a6c" : "#e5281b"} />
        </g>
      )))}
      <path d="M176 692h52M180 692v14M224 692v14" stroke="#5c3f28" strokeWidth="6" />
      <path d="M184 720v-8q10 -8 18 0l10 8ZM210 720v-7q8 -6 14 0l8 7Z" fill="#33413c" />
    </g>
  );
}

function Living() {
  return (
    <g>
      <rect x="260" y="548" width="270" height="188" fill="#f1efe8" />
      <rect className="hd-paint" x="260" y="548" width="128" height="164" fill="#c8643c" />
      <rect x="424" y="592" width="84" height="66" fill="#a8d8ec" stroke="#fff" strokeWidth="7" />
      <path d="M466 592v66" stroke="#fff" strokeWidth="6" />
      <path d="M430 654q18 -22 34 -6t38 -8v14Z" fill="#86b795" />
      {/* Roller on its pole */}
      <rect x="380" y="574" width="19" height="52" rx="5" fill="#a84c2a" />
      <path d="M390 626v10h22v28" stroke="#87918b" strokeWidth="4" fill="none" />
      <path d="M412 664L420 706" stroke="#ffc928" strokeWidth="8" strokeLinecap="round" />
      <path d="M404 712L408 690H436L440 712Z" fill="#87918b" />
      <ellipse cx="422" cy="691" rx="14" ry="4" fill="#c8643c" />
      {/* Floor in perspective: boards on the left, bare on the right */}
      <path d="M260 712H530V736H260Z" fill="#a9aeab" />
      <path d="M260 710H398L386 736H260Z" fill="#c79a66" />
      <path d="M260 718H394M260 727H390M300 710l-6 8M350 718l-6 9M312 727l-4 9M372 727l-4 9" stroke="#8f6539" strokeWidth="2.5" />
      <path d="M420 716l50 0 -6 8 -50 0Z" fill="#d8ac78" stroke="#8f6539" strokeWidth="2" />
      {/* Sofa */}
      <path d="M276 660q0 -12 12 -12h70q12 0 12 12v24h-94Z" fill="#0f5340" />
      <path d="M268 672q9 -4 14 4v10h82v-10q5 -8 14 -4v32H268Z" fill="#1a6b53" />
      <path d="M276 704v8M370 704v8" stroke="#5c3f28" strokeWidth="6" />
    </g>
  );
}

function Kitchen() {
  return (
    <g>
      <rect x="540" y="548" width="218" height="188" fill="#f1ead9" />
      <rect x="540" y="720" width="218" height="16" fill="#8b949a" />
      {range(20).map((i) => {
        const x = 548 + (i % 10) * 20.4;
        const y = 610 + Math.floor(i / 10) * 20.4;
        const a = (i + Math.floor(i / 10)) % 2;
        return (
          <g key={i}>
            <rect x={n(x)} y={n(y)} width="19" height="19" fill={a ? "#f8fafb" : "#1f4482"} />
            <path d={`M${n(x + 9.5)} ${n(y + 2)}l7.5 7.5 -7.5 7.5 -7.5 -7.5Z`} fill={a ? "#1f4482" : "#ffc928"} />
          </g>
        );
      })}
      <path d="M548 562h82v40h-82zM636 562h32v40h-32z" fill="#2c9a6c" />
      <path d="M589 562v40M581 584v10M597 584v10M644 584v10" stroke="#0f5340" strokeWidth="3" />
      <path d="M688 566h52l10 36h-72Z" fill="#c5cfd3" />
      <rect x="544" y="651" width="210" height="10" fill="#5c3f28" />
      <path d="M548 661h128v59H548zM748 661h2v59h-2z" fill="#2c9a6c" />
      <path d="M612 661v59M548 720h204M604 672v14M620 672v14" stroke="#0f5340" strokeWidth="3" />
      <rect x="678" y="661" width="70" height="59" fill="#33413c" />
      <rect x="686" y="678" width="54" height="32" rx="3" fill="#ff9d3c" />
      <path d="M690 651v-14h34v14ZM724 640h16" fill="#e5281b" stroke="#e5281b" strokeWidth="4" />
      <path className="hd-steam" d="M698 630q-6 -8 0 -14M712 630q-6 -8 0 -14" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M578 651v-16h12v-8" stroke="#33413c" strokeWidth="5" fill="none" />
    </g>
  );
}

function Yard() {
  const x = 900;
  return (
    <g>
      {/* Shaft with rings */}
      <path d="M850 738H950V926Q900 936 850 926Z" fill="#241510" />
      {range(5).map((i) => (
        <g key={i}>
          <rect x="856" y={740 + i * 36} width="88" height="36" fill="#8d9996" />
          <rect x="856" y={740 + i * 36} width="12" height="36" fill="#eef0ec" />
          <rect x="932" y={740 + i * 36} width="12" height="36" fill="#eef0ec" />
          <path d={`M856 ${776 + i * 36}H944`} stroke="#4c5956" strokeWidth="3" />
        </g>
      ))}
      <rect x="868" y="868" width="64" height="52" fill="#1ba3d8" />
      <path className="hd-water" d="M868 869q8 -6 16 0t16 0 16 0 16 0" stroke="#e9fbff" strokeWidth="4" fill="none" />
      <path d="M900 690V846" stroke="#d8c8a0" strokeWidth="3" />
      <path d="M888 846h24l-4 24h-16Z" fill="#b9713a" stroke="#5c3f28" strokeWidth="2" />
      {/* Head of the well */}
      <path d="M852 700H948V744H852Z" fill="#c3cac6" />
      <path d="M852 714H948M852 729H948M876 700v14M912 700v14M892 714v15M930 714v15M872 729v15M914 729v15" stroke="#8d9996" strokeWidth="3" />
      <rect x="844" y="692" width="112" height="11" fill="#eef0ec" />
      <path d="M860 692V628M940 692V628" stroke="#8b5e38" strokeWidth="9" />
      <path d="M856 664H944" stroke="#5c3f28" strokeWidth="9" />
      <path d="M944 664h12v14h8" stroke="#33413c" strokeWidth="4" fill="none" />
      <path d={`M${x} 592L962 640H838Z`} fill="#b3402d" />
      <path d={`M${x} 592L962 640H948L${x} 604 852 640H838Z`} fill="#8d2e1f" />
    </g>
  );
}

export function HouseDrawing() {
  return (
    <svg className="hd" viewBox="0 0 1000 940" aria-hidden="true" focusable="false">
      <path d={wave(640, 40, 0.0042, 1)} fill="#a9cfbd" />
      <path d={wave(690, 24, 0.0075, 4)} fill="#86b795" />
      <g className="hd-cloud" fill="#fff" opacity=".85">
        <path d="M720 120h130a26 26 0 0 0 -6 -50 40 40 0 0 0 -74 -12 30 30 0 0 0 -44 20 22 22 0 0 0 -6 42Z" />
        <path d="M1240 260h150a30 30 0 0 0 -8 -58 46 46 0 0 0 -84 -14 34 34 0 0 0 -52 24 25 25 0 0 0 -6 48Z" />
      </g>
      <Tree x={-200} y={742} s={1.25} c="#4f9a5c" />
      <Tree x={-560} y={742} s={1} c="#5fa869" />
      <Tree x={1090} y={742} s={1.35} c="#4f9a5c" />
      <Tree x={1330} y={742} s={1} c="#5fa869" />
      {SOIL.map(([y, c], i) => <path key={y} d={i ? wave(y, 5, 0.013, i * 2) : `M${L} 740H${R}V2200H${L}Z`} fill={c} />)}
      {range(230).map((i) => {
        const k = Math.floor(hash(i) * 5);
        const y = SOIL[k][0] + 12 + hash(i + 500) * (k === 4 ? 420 : 28);
        const r = (k === 4 ? 4 : 2) + hash(i + 900) * (k === 4 ? 8 : 4);
        return <ellipse key={i} cx={n(L + hash(i + 77) * (R - L))} cy={n(y)} rx={n(r * 1.4)} ry={n(r)} fill={SOIL[k][2]} opacity=".7" />;
      })}
      <path d={`M${L} 734H${R}V748H${L}Z`} fill="#5f9c3b" />
      {/* Walls and floors */}
      <path d="M44 330H776V752H44Z" fill="#fbfcfb" />
      <path d="M30 742H790V790H30Z" fill="#8d9693" />
      <path d="M30 742H790V752H30Z" fill="#aeb7b3" />
      <Bedroom />
      <Bath />
      <Hall />
      <Living />
      <Kitchen />
      <Roof />
      <Yard />
    </svg>
  );
}
