import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import type { BizCopy } from "@/data/business";

const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

/*
 * The illustrated workspace shown on the full-screen laptop: a programmer at his desk, a site
 * assembling itself in the browser behind him, and a client who walks in for the handshake.
 * Everything that moves is driven by StoryScroll: arm and client positions through SVG attributes,
 * the browser pieces and overlays through the is-0…is-4 classes on the section.
 */
export function StoryScene({ s }: { s: BizCopy["story"] }) {
  return (
    <div className="sc">
      <svg className="sc-svg" viewBox="0 0 640 440" aria-hidden="true">
        <defs>
          <linearGradient id="sc-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dcbc92" />
            <stop offset="1" stopColor="#b98f5e" />
          </linearGradient>
          <linearGradient id="sc-alu" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1f2ee" />
            <stop offset="1" stopColor="#b7bbb3" />
          </linearGradient>
          <linearGradient id="sc-photo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#efe4d1" />
            <stop offset="1" stopColor="#cfb28b" />
          </linearGradient>
          <linearGradient id="sc-hoodie" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3f6e45" />
            <stop offset="1" stopColor="#27452c" />
          </linearGradient>
          <linearGradient id="sc-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8865a" />
            <stop offset="1" stopColor="#b5603a" />
          </linearGradient>
          <clipPath id="sc-clip">
            <rect x="236" y="8" width="394" height="206" rx="14" />
          </clipPath>
        </defs>

        {/* floor shadows */}
        <ellipse cx="200" cy="428" rx="180" ry="9" fill="#14251a" opacity=".07" />
        <ellipse className="sc-client-shadow" cx="440" cy="428" rx="46" ry="6" fill="#14251a" opacity=".08" />

        {/* browser: the site under construction */}
        <rect x="240" y="16" width="394" height="206" rx="14" fill="#14251a" opacity=".06" />
        <rect x="236" y="8" width="394" height="206" rx="14" fill="#fbf9f3" stroke="#d9d1bf" />
        <g clipPath="url(#sc-clip)">
          <rect x="236" y="8" width="394" height="22" fill="#ebe5d6" />
          <circle cx="251" cy="19" r="3.6" fill="#e0796b" />
          <circle cx="263" cy="19" r="3.6" fill="#e7b75f" />
          <circle cx="275" cy="19" r="3.6" fill="#7fb77e" />
          <rect x="352" y="12.5" width="162" height="13" rx="6.5" fill="#fbf9f3" />
          <text x="433" y="22.4" textAnchor="middle" className="sc-url">
            {s.domain}
          </text>
          <rect className="sc-caret" x="250" y="40" width="2" height="14" fill="#2f5233" />

          <g className="pc pc-wire" fill="none" stroke="#c9c1ae" strokeWidth="1.4" strokeDasharray="4 4">
            <rect x="250" y="38" width="364" height="12" rx="4" />
            <rect x="250" y="60" width="150" height="76" rx="6" />
            <rect x="424" y="56" width="190" height="90" rx="8" />
            <rect x="250" y="156" width="114" height="48" rx="6" />
            <rect x="372" y="156" width="114" height="48" rx="6" />
            <rect x="494" y="156" width="120" height="48" rx="6" />
          </g>

          <g className="pc pc-site">
            <g className="pcx" style={d("0s")}>
              <rect x="250" y="38" width="12" height="12" rx="3" fill="#2f5233" />
              <rect x="268" y="42" width="40" height="4" rx="2" fill="#1b211c" />
              <rect x="420" y="42" width="24" height="4" rx="2" fill="#b9b2a0" />
              <rect x="450" y="42" width="24" height="4" rx="2" fill="#b9b2a0" />
              <rect x="480" y="42" width="24" height="4" rx="2" fill="#b9b2a0" />
              <rect x="560" y="37" width="54" height="14" rx="7" fill="#25d366" />
              <rect x="572" y="42.5" width="30" height="3" rx="1.5" fill="#fff" />
            </g>
            <g className="pcx" style={d(".12s")}>
              <rect x="250" y="62" width="150" height="11" rx="3" fill="#1b211c" />
              <rect x="250" y="78" width="112" height="11" rx="3" fill="#2f5233" />
              <rect x="250" y="98" width="140" height="5" rx="2.5" fill="#a6aa9f" />
              <rect x="250" y="108" width="118" height="5" rx="2.5" fill="#a6aa9f" />
              <rect x="250" y="122" width="66" height="16" rx="8" fill="#1b211c" />
              <rect x="322" y="122" width="56" height="16" rx="8" fill="none" stroke="#c9c1ae" />
            </g>
            <g className="pcx" style={d(".24s")}>
              <rect x="424" y="56" width="190" height="90" rx="8" fill="url(#sc-photo)" />
              <rect x="436" y="70" width="52" height="34" rx="3" fill="#f8f3ea" opacity=".9" />
              <rect x="494" y="70" width="52" height="34" rx="3" fill="#f8f3ea" opacity=".9" />
              <rect x="552" y="70" width="50" height="62" rx="3" fill="#8d6b47" opacity=".85" />
              <rect x="436" y="110" width="110" height="5" rx="2" fill="#6f5338" />
              <rect x="436" y="117" width="110" height="18" rx="2" fill="#a88762" />
              <circle cx="462" cy="126" r="2" fill="#f8f3ea" />
              <circle cx="520" cy="126" r="2" fill="#f8f3ea" />
            </g>
            <g className="pcx" style={d(".36s")}>
              {[250, 372, 494].map((x, i) => (
                <g key={x}>
                  <rect x={x} y="156" width={i === 2 ? 120 : 114} height="48" rx="6" fill="#fff" stroke="#e2dbcb" />
                  <rect x={x + 8} y="164" width="22" height="22" rx="5" fill={["#dfe9d8", "#f1e1d3", "#e3e6f0"][i]} />
                  <rect x={x + 36} y="166" width="56" height="5" rx="2.5" fill="#1b211c" />
                  <rect x={x + 36} y="176" width="44" height="4" rx="2" fill="#a6aa9f" />
                  <rect x={x + 8} y="192" width="40" height="5" rx="2.5" fill="#2f5233" />
                </g>
              ))}
            </g>
          </g>

          <g className="pc pc-calc">
            <rect x="250" y="148" width="196" height="60" rx="9" fill="#fff" stroke="#2f5233" strokeWidth="1.4" />
            <rect x="262" y="158" width="70" height="5" rx="2.5" fill="#1b211c" />
            <rect x="262" y="176" width="150" height="4" rx="2" fill="#e2dbcb" />
            <rect className="sc-track" x="262" y="176" width="0" height="4" rx="2" fill="#2f5233" />
            <circle className="sc-knob" cx="262" cy="178" r="6" fill="#fff" stroke="#2f5233" strokeWidth="2.4" />
            <rect x="262" y="190" width="58" height="10" rx="5" fill="#2f5233" />
            <rect x="326" y="192" width="48" height="6" rx="3" fill="#a6aa9f" />
          </g>

          <g className="pc pc-bot">
            <rect x="468" y="114" width="150" height="94" rx="10" fill="#fff" stroke="#e2dbcb" />
            <rect x="468" y="114" width="150" height="20" rx="10" fill="#2f5233" />
            <rect x="468" y="124" width="150" height="10" fill="#2f5233" />
            <circle cx="481" cy="124" r="5" fill="#bfe3c4" />
            <rect x="491" y="121.5" width="42" height="4" rx="2" fill="#e9f3e6" />
            <rect className="pcx" style={d(".15s")} x="476" y="142" width="96" height="14" rx="7" fill="#efeadf" />
            <rect className="pcx" style={d(".45s")} x="520" y="162" width="90" height="14" rx="7" fill="#dcefd9" />
            <rect className="pcx" style={d(".75s")} x="476" y="182" width="78" height="14" rx="7" fill="#efeadf" />
            <g className="sc-typing-dots">
              <circle cx="566" cy="189" r="2.2" fill="#a6aa9f" />
              <circle cx="574" cy="189" r="2.2" fill="#a6aa9f" />
              <circle cx="582" cy="189" r="2.2" fill="#a6aa9f" />
            </g>
          </g>
        </g>

        {/* chair and programmer */}
        <rect x="140" y="248" width="112" height="110" rx="26" fill="#2f3530" />
        <path d="M150 358 C150 304 162 276 196 276 C230 276 242 304 242 358 Z" fill="url(#sc-hoodie)" />
        <path d="M176 279 Q196 304 216 279" fill="none" stroke="#22402a" strokeWidth="4" strokeLinecap="round" />
        <path d="M189 292 v15 M203 292 v15" stroke="#ece6d6" strokeWidth="2" strokeLinecap="round" />
        <rect x="188" y="242" width="16" height="38" rx="7" fill="#d39b77" />
        <ellipse cx="171" cy="230" rx="5" ry="7" fill="#e2a985" />
        <ellipse cx="221" cy="230" rx="5" ry="7" fill="#e2a985" />
        <ellipse cx="196" cy="226" rx="25" ry="28" fill="#ebb995" />
        <path d="M170 226 C165 197 183 189 199 191 C217 190 229 203 222 226 C219 211 207 204 193 207 C183 209 175 215 170 226 Z" fill="#2a221d" />
        <path d="M180 200 C188 194 200 194 208 199" fill="none" stroke="#3b302a" strokeWidth="3" strokeLinecap="round" />
        <path d="M180 218 l9 -1.5 M203 216.5 l9 1.5" stroke="#2a221d" strokeWidth="2" strokeLinecap="round" />
        <g fill="#ffffff" fillOpacity=".38" stroke="#1b211c" strokeWidth="2.4">
          <rect x="177" y="221" width="16" height="12" rx="4" />
          <rect x="199" y="221" width="16" height="12" rx="4" />
        </g>
        <path d="M193 226 h6 M177 225 l-6 -2 M215 225 l6 -2" stroke="#1b211c" strokeWidth="2.2" />
        <circle cx="185" cy="227.5" r="1.8" fill="#1b211c" />
        <circle cx="207" cy="227.5" r="1.8" fill="#1b211c" />
        <path className="sc-mouth" d="M188 242 q8 6 16 0" stroke="#8a4b34" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* typing arm, behind the laptop */}
        <g className="sc-typing">
          <line x1="232" y1="290" x2="252" y2="322" stroke="#356039" strokeWidth="18" strokeLinecap="round" />
          <g className="sc-typing-hand">
            <line x1="252" y1="322" x2="246" y2="334" stroke="#356039" strokeWidth="16" strokeLinecap="round" />
            <circle cx="245" cy="337" r="7" fill="#ebb995" />
          </g>
        </g>

        {/* desk */}
        <rect x="34" y="338" width="326" height="12" rx="3" fill="url(#sc-wood)" />
        <rect x="40" y="350" width="314" height="20" fill="#a77d4f" />
        <rect x="52" y="370" width="10" height="58" fill="#8d6a43" />
        <rect x="332" y="370" width="10" height="58" fill="#8d6a43" />

        {/* plant and mug */}
        <path d="M50 340 l-3 -26 h30 l-3 26 Z" fill="#c8734a" />
        <ellipse cx="54" cy="300" rx="7" ry="16" fill="#4c7d50" transform="rotate(-24 54 300)" />
        <ellipse cx="68" cy="296" rx="7" ry="18" fill="#3e6b43" transform="rotate(18 68 296)" />
        <ellipse cx="61" cy="292" rx="6" ry="17" fill="#5b9160" />
        <path d="M102 318 h22 v17 a5 5 0 0 1 -5 5 h-12 a5 5 0 0 1 -5 -5 Z" fill="#fbf9f3" stroke="#cfc6b3" />
        <path d="M124 323 a6 6 0 0 1 0 12" fill="none" stroke="#cfc6b3" strokeWidth="3" />
        <path className="sc-steam" d="M110 312 q-4 -6 0 -11 q4 -6 0 -11 M117 310 q-4 -6 0 -11 q4 -6 0 -11" fill="none" stroke="#b9b2a0" strokeWidth="1.6" strokeLinecap="round" />

        {/* programmer's laptop, seen from the back */}
        <path d="M214 282 h88 a6 6 0 0 1 6 6 v50 h-100 v-50 a6 6 0 0 1 6 -6 Z" fill="url(#sc-alu)" stroke="#a9ada5" />
        <text x="258" y="317" textAnchor="middle" className="sc-logo">
          a.
        </text>
        <rect x="200" y="336" width="116" height="5" rx="2" fill="#c9ccc4" />

        {/* phone arm: coordinates set by StoryScroll as the phone goes from the ear to the desk */}
        <line className="sc-pa1" x1="160" y1="290" x2="128" y2="301" stroke="#356039" strokeWidth="18" strokeLinecap="round" />
        <line className="sc-pa2" x1="128" y1="301" x2="170" y2="238" stroke="#356039" strokeWidth="16" strokeLinecap="round" />
        <g className="sc-phone" transform="translate(170 238) rotate(-12)">
          <rect className="sc-phone-body" x="-5" y="-10" width="10" height="20" rx="2.5" fill="#1b211c" />
        </g>
        <circle className="sc-ph" cx="170" cy="238" r="7.5" fill="#ebb995" />

        {/* handshake arm */}
        <g className="sc-shake-me">
          <line className="sc-sa1" x1="232" y1="290" x2="276" y2="314" stroke="#356039" strokeWidth="18" strokeLinecap="round" />
          <line className="sc-sa2" x1="276" y1="314" x2="330" y2="312" stroke="#356039" strokeWidth="16" strokeLinecap="round" />
          <circle className="sc-sh" cx="330" cy="312" r="8" fill="#ebb995" />
        </g>

        {/* client */}
        <g className="sc-client" transform="translate(300 0)">
          <rect x="424" y="344" width="14" height="78" rx="6" fill="#2b3138" />
          <rect x="442" y="344" width="14" height="78" rx="6" fill="#323942" />
          <rect x="418" y="416" width="24" height="9" rx="4" fill="#1b211c" />
          <rect x="440" y="416" width="24" height="9" rx="4" fill="#1b211c" />
          <path d="M408 352 C406 300 414 254 440 254 C466 254 474 300 472 352 Z" fill="url(#sc-shirt)" />
          <path d="M430 257 l10 13 l10 -13" fill="none" stroke="#9e5232" strokeWidth="3" strokeLinejoin="round" />
          <line x1="468" y1="270" x2="476" y2="336" stroke="#c46e44" strokeWidth="15" strokeLinecap="round" />
          <circle cx="476" cy="340" r="7" fill="#d9a07a" />
          <rect x="433" y="234" width="14" height="24" rx="6" fill="#c98e69" />
          <ellipse cx="440" cy="212" rx="23" ry="26" fill="#d9a07a" />
          <path d="M417 208 C414 184 432 178 442 180 C458 180 466 192 463 208 C458 196 446 192 436 195 C428 197 421 202 417 208 Z" fill="#6b4a2f" />
          <path d="M419 216 C421 238 433 244 440 244 C447 244 459 238 461 216 C455 229 447 231 440 231 C433 231 425 229 419 216 Z" fill="#6b4a2f" />
          <circle cx="431" cy="211" r="1.9" fill="#1b211c" />
          <circle cx="449" cy="211" r="1.9" fill="#1b211c" />
          <path d="M434 223 q6 4 12 0" stroke="#5a3523" strokeWidth="2" fill="none" strokeLinecap="round" />
          <g className="sc-shake-client">
            <line className="sc-ca1" x1="414" y1="270" x2="408" y2="336" stroke="#c46e44" strokeWidth="15" strokeLinecap="round" />
            <line className="sc-ca2" x1="408" y1="336" x2="408" y2="338" stroke="#c46e44" strokeWidth="14" strokeLinecap="round" />
            <circle className="sc-ch" cx="408" cy="340" r="7.5" fill="#d9a07a" />
          </g>
        </g>

        {/* confetti on launch */}
        <g className="sc-confetti">
          {[
            [-40, -46, "#25d366"],
            [-14, -62, "#e7b75f"],
            [18, -58, "#e0796b"],
            [44, -40, "#2f5233"],
            [-52, -18, "#e7b75f"],
            [56, -12, "#25d366"],
            [-26, -74, "#2f5233"],
            [30, -76, "#e0796b"],
          ].map(([x, y, c], i) => (
            <rect key={i} x="331" y="300" width="6" height="6" rx="1.5" fill={c as string} style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${i * 47}deg` } as CSSProperties} />
          ))}
        </g>
      </svg>

      <div className="sc-bubble">
        <span>{s.bubble[0]}</span>
        <span>{s.bubble[1]}</span>
      </div>
      <div className="sc-toasts">
        {s.toasts.map((text, i) => (
          <div key={text} className="sc-toast" style={d(i ? ".35s" : "0s")}>
            <i>
              <WhatsAppIcon size={14} />
            </i>
            <span>
              <b>WhatsApp</b>
              {text}
            </span>
          </div>
        ))}
      </div>
      <div className="sc-live">
        <Check size={18} strokeWidth={3} /> {s.live}
      </div>
    </div>
  );
}
