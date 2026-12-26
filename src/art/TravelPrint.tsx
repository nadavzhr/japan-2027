import { memo, type ComponentType } from 'react';
import type { DayScene } from '../data/types';
import { Dotonbori } from './Dotonbori';
import { Departure, Nozomi } from './Journeys';
import { Arashiyama, Higashiyama, Inari } from './Kyoto';
import { Deer, Fuji, Pagoda, Swifts, Torii } from './Landmarks';
import { Tsukiji, WeatherWindow } from './StillLife';
import { Asakusa, Shibuya, Shinjuku } from './Tokyo';

export type Scene = DayScene | 'rail' | 'sky' | 'kyoto';

const prints: Record<Scene, ComponentType> = {
  shinjuku: Shinjuku,
  shibuya: Shibuya,
  asakusa: Asakusa,
  fuji: () => <Landscape scene="fuji" />,
  weather: WeatherWindow,
  inari: Inari,
  higashiyama: Higashiyama,
  dotonbori: Dotonbori,
  nara: () => <Landscape scene="nara" />,
  arashiyama: Arashiyama,
  nozomi: Nozomi,
  tsukiji: Tsukiji,
  departure: Departure,
  rail: () => <Landscape scene="rail" />,
  sky: () => <Landscape scene="sky" />,
  kyoto: () => <Landscape scene="kyoto" />,
};

// One print per page. Repeated blocks keep the fine detail local, even offline.
function Blocks() {
  return (
    <defs>
      <linearGradient id="haze">
        <stop offset=".64" stopColor="white"/>
        <stop offset="1" stopColor="black"/>
      </linearGradient>
      <mask id="edge"><path fill="url(#haze)" d="M0 0H800V240H0Z"/></mask>
      <linearGradient id="dawn" x2="0" y2="1">
        <stop stopColor="#afcfc8"/>
        <stop offset=".52" stopColor="#fff0d6"/>
        <stop offset=".94" stopColor="#f2bc92"/>
      </linearGradient>
      <linearGradient id="water" x2="0" y2="1">
        <stop stopColor="#9fc9bd"/>
        <stop offset="1" stopColor="#46878a"/>
      </linearGradient>
      <pattern id="glass" width="6" height="6" patternUnits="userSpaceOnUse">
        <path fill="#fef1cc" d="M0 0h4v2H0z"/>
      </pattern>
      <pattern id="lattice" width="8" height="8" patternUnits="userSpaceOnUse">
        <path fill="#172e2c" d="M0 0h6v5H0z"/>
      </pattern>
      <pattern id="ripples" width="108" height="13" patternUnits="userSpaceOnUse">
        <path stroke="#ffffde" d="M0 0h44m42 1h22M30 4h30m18 4h25M12 10h12m29 2h38"/>
      </pattern>
      <path id="town" d="M0 47h22V25h11v-8h4v8h9v39h5V38h21v14h14V33h22v20h7V12h12V6h2v6h7v30h18v16h7V28h13v-5h7v5h6v26h10V36h23v34h6V48h14V34h17v10h8v10h14V24h6v-8h3v8h9v35h11V39h24v22h4V20h18v13h9v20h16V42h8V31h27v22h11V10h9V2h2v8h5v45h4V38h16v25h9V48h23V29h15v11h11v26h10V36h8V9h15v27h9v14h18V29h13V19h2v10h5v36h15V53h12V31h29v36h12V43h18v9h28V34h32v22h72v44H0Z"/>
      <g id="pine">
        <path d="M0 0l-3 10 2-1-4 8 3-1-5 8 3-1-5 10 5-2-6 9 5-2-7 12h24L5 39l5 2-6-11 5 3-5-10 4 2-5-9 3 1-4-8 2 1Z"/>
      </g>
      <g id="woods">
        {Array.from({ length: 27 }, (_, i) => (
          <use key={i} href="#pine" transform={`translate(${i * 7} 50) scale(${.5 + (i * 7 % 10) / 20}) translate(0 -50)`}/>
        ))}
      </g>
      <g id="roof">
        <path fill="#ce9269" d="M-34 13h68v35h-68Z"/>
        <path fill="#653c2d" d="M-34 13h43v35h-43Z"/>
        <path fill="url(#lattice)" d="M-33 22h65v26h-65Z"/>
        <path stroke="#fff0cb" strokeWidth="2" d="M-34 19h67m-66 15h65"/>
        <path fill="#142f30" d="M-44 10q6 4 22-13h43Q38 14 48 9L44 15Q0 22-42 15Z"/>
        <path fill="#476462" d="M-22-3h43Q30 7 40 10q-26 3-59 0l-9-7Z"/>
        <path stroke="#9eaca0" d="M-34 13q42 4 75 0" fill="none"/>
      </g>
      <g id="flower">
        {[0, 72, 144, 216, 288].map(angle => (
          <path key={angle} transform={`rotate(${angle})`} d="M0 1Q-8-3-3-10L0-8 2-11Q8-5 0 1"/>
        ))}
        <circle r="1.8" fill="#a64e33"/>
      </g>
      <g id="sprig">
        <path fill="#d6846e" d="M0 0q-16-2-20-14l17 7q-8-11 3-14 6-12 13-3 13-10 17 4 12-2 10 12 16 1 8 12l-14-2q1 13-14 9Q8 21 0 0Z"/>
        <use href="#flower" x="-5" y="-14" fill="#f29980"/>
        <use href="#flower" x="11" y="-24" fill="#f6b7a0"/>
        <use href="#flower" x="29" y="-17" fill="#f7b69e"/>
        <use href="#flower" x="44" y="-12" fill="#fbe0c5"/>
        <use href="#flower" x="16" y="-8" fill="#ffdfce"/>
        <use href="#flower" x="3" y="2" fill="#f4b098"/>
        <use href="#flower" x="30" y="-1" fill="#ed9980"/>
        <use href="#flower" transform="translate(18 10) scale(.65)" fill="#f9c7af"/>
      </g>
    </defs>
  );
}

function BlossomBranch() {
  return (
    <g>
      <path fill="#1c3935" d="M-4 35 26 23 64 21 110 34 121 32 140 36 113 41 64 29 34 31 11 48-5 51Z"/>
      <path fill="none" stroke="#253d35" strokeWidth="3" d="M0 85 28 77 57 38 86 43 108 75m0-36 25 16 21-1M5 47l36-4 18 25M92 34l34-15 40 2"/>
      <use href="#sprig" transform="translate(-7 13) scale(1.5)"/>
      <use href="#sprig" transform="translate(52 13) scale(.72)"/>
      <use href="#sprig" transform="translate(97 29) scale(.65)"/>
      <use href="#sprig" transform="translate(136 14) scale(.6)"/>
      <use href="#sprig" transform="translate(147 57) scale(.43)"/>
      <use href="#sprig" transform="translate(105 71) rotate(22) scale(.6)"/>
      <use href="#sprig" transform="translate(50 62) scale(.86)"/>
      <use href="#sprig" transform="translate(6 66) rotate(-18)"/>
      <use href="#sprig" transform="translate(1 102) scale(.8)"/>
      <path fill="#e58172" d="M135 98q5-7 10-6-3 7-10 6m34-47q2-8 8-5-4 5-8 5M95 124q-7-2-7-9 7 2 7 9m55 8q2-7 7-6-1 6-7 6m136-87q4-6 9-5-3 6-9 5"/>
    </g>
  );
}

function City() {
  const skyline = [
    [0, 91, 38], [41, 131, 23], [64, 111, 20], [92, 147, 45], [145, 119, 26],
    [167, 144, 16], [238, 134, 23], [256, 119, 24], [285, 148, 34], [326, 168, 32],
    [366, 160, 26], [390, 179, 19], [412, 148, 18], [439, 154, 23], [470, 175, 28],
    [510, 149, 22], [538, 144, 28], [571, 164, 26], [607, 154, 21], [643, 169, 31],
  ];
  return (
    <g>
      <path fill="#809f97" d="M0 132h98V90h6V74h9v16h8v33h23v28h57v-18h56v9h44v-16h9v-5h4v5h11v21h15v-12h15v22h39v-11h13v23h20v-49h4v-6h7v6h4v39h43v-18h12v-13h4v13h10v21h62v-37h9v11h10v42h109v55H0Z"/>
      {skyline.map(([x, y, w], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path fill={['#5a827e', '#ebc898', '#395e60', '#7c9b92'][i % 4]} d={`M0 0h${w}v97H0z`}/>
          <rect x={2} y={3} width={w - 4} height={90} fill={i % 4 === 1 ? 'url(#lattice)' : 'url(#glass)'} opacity=".55"/>
          <path fill="#183b40" opacity=".85" d={`M0 0h${Math.round(w * .28)}v94H0z`}/>
          <path fill="none" stroke="#476863" d="M2-1h12M7 0v-5"/>
        </g>
      ))}
      <path fill="#214645" d="M0 166h73v19h65v-8h35v8h97v-26h24v14h22v13h36v-9h21v18h15v-9h68v9h43v-7h28v-9h28v7h62v-9h52v60H0Z"/>
      <path fill="url(#glass)" opacity=".6" d="M8 182h37v33H8zm70 8h77v26H78zm199-19h13v18h-13zm77 12h16v8h-16zm40 8h51v12h-51zm125-2h65v10h-65z"/>
    </g>
  );
}

function Railway() {
  return (
    <g transform="translate(0 -8)">
      <path fill="#173b3a" d="M0 216h697v7H0zM0 223h690v4H0z"/>
      <path stroke="#284e48" strokeWidth="23" strokeDasharray="12 66" d="M32 238h644"/>
      <path stroke="#f9cf97" d="M0 218h682"/>
      <path fill="none" stroke="#314f4a" d="M0 165q106 12 205 4 98 11 190 4 110 10 220 1M0 181l628 6M104 203v-47m-20 9h42m269 42v-47m-19 10h41"/>
      <g transform="translate(20 -17) scale(1.45 1.08)">
        <path fill="#183d3d" d="M0 209h377v7H0Z"/>
        {[0, 96, 192, 288].map(x => (
          <g key={x} transform={`translate(${x} 190)`}>
            <path fill="#e4d7b7" d="M0 22V5l4-4h86l4 5v16Z"/>
            <path fill="#fff7df" d="M0 7h94v12H0Z"/>
            <path stroke="#234946" strokeWidth="7" strokeDasharray="4 4" d="M4 11h86"/>
            <path fill="#276383" d="M0 16h94v5H0Z"/>
          </g>
        ))}
        <path fill="#fff7df" d="M377 191q16 0 26 6l37 12q7 6-3 6h-60Z"/>
        <path fill="#123e47" d="M387 193q11 0 22 6h-20ZM381 211h60v2h-60Z"/>
      </g>
    </g>
  );
}

function Coast() {
  return (
    <g>
      <path fill="url(#water)" d="M0 154H780V240H0Z"/>
      <path fill="url(#ripples)" opacity=".7" d="M0 154H727V225H0Z"/>
      <path fill="#fff3d4" d="M324 158h71l-52 3 46 4-49 4 48 7-53-2 32-5-49-3 40-4Zm-3 22h58l-51 3Z"/>
      <path fill="#163d40" d="M447 178h42l-8 6h-26Zm123-9h25l-6 4h-14Z"/>
      <path fill="#fff0d5" d="M470 176h-18l17-34Zm3 0v-28l11 28Zm110-10h-11l11-17Z"/>
    </g>
  );
}

function Landscape({ scene }: { scene: 'fuji' | 'nara' | 'rail' | 'sky' | 'kyoto' }) {
  const coast = scene === 'fuji' || scene === 'rail';
  return (
    <>
      <path fill="url(#dawn)" d="M0 0H800V240H0Z"/>
      <circle cx={coast ? 228 : 352} cy={coast ? 73 : 95} r={59} fill="#e75537"/>
      <path fill="#fff4dd" opacity=".85" d="M56 81l83-4 9-3 139 3-41 4Zm178 10 31-4h63l19 4ZM372 58l74-2 11-4 123 4-65 3Zm127 22 44-5 97 5ZM0 107l144-3 36 6H0Z"/>
      <path fill="#a4b7ab" d="M0 117 89 92 214 123 318 118 452 149 540 125 602 90 641 95 674 80 750 116 800 89V240H0Z"/>
      {(coast || scene === 'sky') && <g transform={coast ? 'translate(389 26) scale(.89)' : 'translate(444 76) scale(.55)'}><Fuji /></g>}
      <path fill="#6b9287" d="M0 139 74 112 165 139 225 124 258 140 293 135 402 160 481 130 505 136 578 108 630 125 675 106 715 118 800 88V240H0Z"/>
      <path fill="#f4ebd5" opacity=".77" d="M22 144l148-10 162 10-73 7Zm425-28 145-5 18 6 145 6-204-3Zm-152 9 126-4 83 9-91-1Z"/>
      <path fill="#406f62" d="M0 174q65-34 151-33t114 17q112 34 245 2t213 1l77-18v97H0Z"/>
      <use href="#woods" x="23" y="125" fill="#365f54"/>
      <use href="#woods" transform="translate(485 117) scale(1.4 .9)" fill="#386658"/>
      {coast && <Coast />}
      {scene === 'sky' && (
        <>
          <City />
          <path transform="translate(128 72) rotate(-14)" fill="#184640" d="M0 3h33L5-35h13L79 3h39q18 0 23 6-5 5-23 5H77L22 47H9l24-33H1l-17 11h-6l8-17-8-17h6Z"/>
        </>
      )}
      {(scene === 'kyoto' || scene === 'fuji') && <g transform="translate(180 2)"><Pagoda /></g>}
      {scene === 'rail' && <Railway />}
      {(scene === 'sky' || scene === 'kyoto') && (
        <g>
          <use href="#roof" transform="translate(402 161) scale(1.5)"/>
          <use href="#roof" transform="translate(271 186) scale(1.8)"/>
          <use href="#roof" transform="translate(558 191) scale(2)"/>
          <use href="#roof" transform="translate(120 206) scale(2.3)"/>
          <use href="#roof" transform="translate(392 213) scale(2)"/>
        </g>
      )}
      {scene === 'nara' && (
        <g>
          <g transform="translate(276 31) scale(1.47)"><Torii /></g>
          <path fill="#ddae65" d="M0 190Q207 176 413 190T800 169V240H0Z"/>
          <g transform="translate(180 126) scale(1.34)"><Deer /></g>
          <g transform="translate(358 150) scale(-.83 .83)"><Deer /></g>
        </g>
      )}
      <path fill="#173f37" d="M0 183q52-2 80 29l44 5 40 17 71 6H0Zm322 57 108-11 124-7 82-42 164-7v67Z"/>
      <use href="#woods" transform="translate(-65 134) scale(1.05 2.15)" fill="#193f38"/>
      <use href="#woods" transform="translate(467 183) scale(1.1 1.45)" fill="#28564a"/>
      <use href="#woods" transform="translate(589 124) scale(1.2 1.9)" fill="#345f53"/>
      <use href="#woods" transform="translate(575 176) scale(1.25 1.42)" fill="#163e37"/>
      <Swifts x={426} y={29} fill="#214848"/>
      {!coast && scene !== 'sky' && <BlossomBranch />}
      {coast && <use href="#sprig" transform="translate(18 240) scale(2.5)"/>}
    </>
  );
}

export const TravelPrint = memo(function TravelPrint({ scene }: { scene: Scene }) {
  const Print = prints[scene];
  return (
    <div className="print" aria-hidden="true">
      <svg viewBox="0 0 800 240" preserveAspectRatio="xMinYMin slice">
        <Blocks />
        <g mask="url(#edge)">
          <Print />
        </g>
      </svg>
    </div>
  );
});
