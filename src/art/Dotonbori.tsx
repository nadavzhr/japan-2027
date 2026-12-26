import { Sky } from './Landmarks';

function CrabSign() {
  return (
    <g transform="translate(178 83)">
      <defs>
        <g id="crab-side">
          <path stroke="#7f2c30" strokeWidth="12" strokeLinejoin="round" fill="none" d="m22-10 30-9-1-13M16-2l37-5 18 10m-51 3 37 1 12 12M19 12l33 7 5 13m-46-16 29 13 1 8"/>
          <path stroke="#fa602e" strokeWidth="9" strokeLinejoin="round" fill="none" d="m22-12 30-9-1-13M16-4l37-5 18 10M20 4l37 1 12 12M19 10l33 7 5 13m-46-16 29 13 1 8"/>
          <path fill="none" stroke="#ffbe61" strokeWidth="3" d="m29-15 21-6M33-8l20-3M33 2h22M29 10l21 5m-30 0 18 9"/>
          <path fill="#f8582f" stroke="#8e3129" strokeWidth="2" d="M51-24q-28-7-18-37l14 14Q47-62 64-67l-5 21q11 18-8 22Z"/>
          <path fill="#ffad51" d="M50-44q1-11 11-18l-6 21 2 10-10-6-12-17 13 11Z"/>
          <path fill="#fff0b4" d="m31-56 2-5 5 9ZM55-54l4-8 6-6-5 12Z"/>
        </g>
      </defs>
      <use href="#crab-side"/>
      <use href="#crab-side" transform="scale(-1 1)"/>
      <path fill="#af3030" d="M-35-9q5-15 35-13t35 13Q32 21 0 23T-35-9Z"/>
      <path fill="#f16a2b" d="M-37-5q12-25 37-16 25-9 37 16l-7 4 1 7Q0 26-31 6l1-7Z"/>
      <path fill="#ffad4d" d="m-28-8 12-9 13 2 16-3 13 6-12 5-11-2-17 4Z"/>
      <path fill="#ffe191" d="M-21 6q19 10 42 0L9 16h-19Z"/>
      {[-1, 1].map(s => (
        <g key={s} transform={`scale(${s} 1)`}>
          <circle cx="15" cy="-20" r="6" fill="#ffcd6a"/>
          <circle cx="15" cy="-21" r="3.8" fill="#2b3132"/>
          <circle cx="14" cy="-22" r="1.3" fill="#fff6ca"/>
          <path fill="#cf4623" d="m10 1 10-5-3 6Z"/>
        </g>
      ))}
    </g>
  );
}

function EbisuWheel() {
  return (
    <g transform="translate(321 89)">
      <rect x="-47" y="-74" width="94" height="161" rx="47" fill="none" stroke="#e48132" strokeWidth="12"/>
      <rect x="-47" y="-74" width="94" height="161" rx="47" fill="none" stroke="#ffce4e" strokeWidth="7"/>
      <rect x="-42" y="-69" width="84" height="151" rx="42" fill="none" stroke="#fff7b6" strokeWidth="2.5" strokeDasharray="3 3"/>
      <path fill="#24677a" d="M-36 68V-24h9v-13h54v13h9v92Z"/>
      <path fill="#24384f" d="M-31 66V-21h62v87Z"/>
      <path fill="url(#glass)" d="M-31 14h62v51h-62Z"/>
      <path stroke="#72dbcc" strokeWidth="3" d="M-18-30h36M-29 8h58M-29 36h58M-29 43h58"/>
      <path fill="#ffb835" d="m0-23 4 10 12 1-10 7 4 11L0-1l-10 7 4-11-10-7 12-1Z"/>
      {[
        [0, -75], [-23, -69], [23, -69], [-40, -54], [40, -54], [-47, -31], [47, -31],
        [-47, -7], [47, -7], [-47, 17], [47, 17], [-47, 41], [47, 41], [-41, 63], [41, 63],
      ].map(([x, y]) => (
        <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
          <rect x="-7" y="-7" width="14" height="14" rx="5" fill="#e4443d" stroke="#531d36"/>
          <path fill="#fff1a0" d="M-4-4h8v5h-8Z"/>
        </g>
      ))}
    </g>
  );
}

export function Dotonbori() {
  return (
    <>
      <Sky top="#142d4b" horizon="#795171"/>
      <path stroke="#ffd693" strokeWidth="2" d="M41 28h2m49-15h2m161 9h2m147-4h2m51 18h2m39-23h2m42 30h2"/>
      <use href="#town" y="53" fill="#253656"/>
      <use href="#town" y="53" fill="url(#glass)" opacity=".56"/>
      <path fill="#172c45" d="M0 0h66v35h34v-8h127v18h31v95h126V52h32V36h49v19h57V23h36v55h130v111H0Z"/>
      <path fill="#87294d" d="M0 4h52v107H0Zm105 43h144v91H105Zm292 22h59v74h-59Z"/>
      <path fill="#184e61" d="M109 47h135v83H109Zm365 16h43v76h-43Z"/>
      <path fill="none" stroke="#ff7150" strokeWidth="4" d="M8 0v111h37V0M103 66V38h148v91m144 16V62h65v76"/>
      <path stroke="#6ad5c8" strokeWidth="5" d="M60 47h32m-32 12h32m-32 12h32m-32 12h32m-32 12h32m355-47h-54m65 14v79m39-97v85"/>
      <path fill="#fcca66" d="M78 111h20v24H78Zm387-66h40v9h-40ZM523 21h38v37h-38Z"/>
      <path fill="url(#glass)" d="M12 8h30v95H12Zm512 56h29v63h-29Zm52 29h93v59h-93Z"/>
      <g stroke="#ffe591" fill="none" strokeWidth="4">
        <path strokeDasharray="3 5" d="M109 121V44h136v79M391 58v82m73 0V58"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M415 80h23m-12-6q0 20-13 24m14-16 12 16m-24 34v-26h8l-3 9q7 8-1 11m19-19h-11v13l-3 11m4-17h10q-1 12-10 17m2-13q4 10 10 12"/>
      </g>
      <CrabSign />
      <EbisuWheel />
      {/* The lit shopfronts, boardwalk and their broken reflections in the canal. */}
      <path fill="#102837" d="M0 134h254v8h148v-5h137v11h236v58H0Z"/>
      <path stroke="#f79a4f" strokeWidth="13" strokeDasharray="12 4 20 5" d="M0 152h233m32 4h112m24-6h196"/>
      <path stroke="#e74741" strokeWidth="11" d="M0 134h255m125 2h226"/>
      <path stroke="#ffe4aa" strokeWidth="11" strokeDasharray="9 13" d="M0 134h255m125 2h226"/>
      <path stroke="#71cfc0" strokeWidth="3" d="M0 164h220m170-5h234"/>
      <path stroke="#fddd83" strokeWidth="3" strokeDasharray="2 4" d="M0 170h613"/>
      <path fill="#24385a" d="M0 175H800V240H0Z"/>
      <defs>
        <path id="shimmer" d="M-26 1h52L9 5l14 3-29 3 21 4-9 3 10 2-15 5 21 3-31 4 17 3-8 3 14 4-19 1 28 6-30 1 18 5-9 11-9-6 7-4-17-3 8-5-13-1 7-9 12-2-28-4 20-4-17-2 16-6-12-3 8-5-11-4 24-4Z"/>
      </defs>
      {['#e85c55', '#63c7bd', '#fb9657', '#df4846', '#a4456c', '#ef9a46', '#ffda67', '#44bcb8', '#dc5950', '#ffba5c', '#76d1c1'].map((color, i) => (
        <use key={color} href="#shimmer" fill={color} transform={`translate(${i * 52 + 18} 175) scale(${i % 2 ? -.85 : 1.2} ${1 - i % 3 * .13})`}/>
      ))}
      <path fill="url(#ripples)" opacity=".45" d="M0 177h690v63H0Z"/>
      <path fill="#14263b" d="m91 218 109-10 74 6 86-4-136 13Zm53-15q15-14 34-13h122v15Z"/>
      <path stroke="#172838" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 14" d="M166 191h107"/>
      <path fill="#fcb643" d="M125 197h170l33-8-15 18H147Z"/>
      <path stroke="#fff3d2" strokeWidth="3" d="M125 196h167l36-8"/>
      <path fill="#192f3e" d="M140 180h151v5H140Zm7 4h3v14h-3Zm135 0h3v12h-3Z"/>
      <path stroke="#ff8460" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 12" d="M154 185h126"/>
      <path stroke="#fff2c4" strokeWidth="2" d="m218 218 108-9m-144 1-93-3m25-6-77-2"/>
    </>
  );
}
