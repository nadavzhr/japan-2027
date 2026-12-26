import { Sky, TokyoTower } from './Landmarks';

function Shinkansen() {
  return (
    <g>
      <path fill="#1b3844" d="M117 196q35-31 142-39l541-38v20l-584 81-86-5Z"/>
      <path fill="#fffae5" d="M112 189q7-18 53-33c33-12 47-55 93-65q17-4 44-2l498 21v18l-553 75q-63 16-114 6-28-5-21-20Z"/>
      <path fill="#bfd7d8" d="M113 197q44 18 97-17l66-50q14-10 24-35l500 17v16l-553 75q-63 16-114 6-17-3-20-12Z"/>
      <path fill="#f7f3db" d="M305 110q-35 39-52 49l547-36v-10Z"/>
      <path fill="#225278" d="M199 200q64-18 97-43l504-35v4l-512 49Z"/>
      <path stroke="#245474" strokeWidth="2" d="m268 187 523-60"/>
      <path fill="#4b7783" d="M125 207q46 7 84-2l588-78-557 81q-69 13-115-1Z"/>
      <path fill="#284652" d="M183 144q25-37 67-47 28-6 39 4-6 12-22 23l-33 7-16 15Z"/>
      <path fill="#397484" d="M198 139q26-28 59-35l-30 19-10 17Zm51-17 18-17 16-2-18 17Z"/>
      <path fill="#96bdba" d="m248 101-27 26-19 5q19-22 46-31Zm-19 19 23-17-16 17Z"/>
      <path fill="#152f42" d="M183 144q8-13 25-24l-13 17 23 2 16-8-15 16Z"/>
      <path fill="none" stroke="#77939a" strokeWidth="1.7" d="M118 181q43-19 60-33l17 4 25-2m3-4q32-9 48-18m32-21-3 75 24-2v-73ZM499 98v71m5-70v69m131-64v45"/>
      <path fill="#153f54" d="M148 168q-23 13-27 20l12-3Zm37 15q17-17 50-26l-19 18ZM306 117h12v21h-12Z"/>
      <path fill="#ffe59e" d="m128 182 14-10-11 11Zm67-4 25-13-7 8Z"/>
      <path fill="#fffbe6" d="M124 197q47-6 102-46l42-11-53 23-42 34Z"/>
      {[
        [343, 119, 1], [370, 119, .95], [396, 119, .91], [421, 119, .86], [445, 119, .81], [468, 119, .78],
        [519, 118, .71], [540, 118, .68], [560, 118, .65], [579, 118, .62], [597, 118, .6], [614, 118, .58],
        [648, 118, .53], [664, 118, .5], [679, 118, .48],
      ].map(([x, y, scale]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <rect width="15" height="21" rx="4" fill="#1e4455"/>
          <path fill="#648f94" d="M2 4h11L2 16Z"/>
        </g>
      ))}
    </g>
  );
}

export function Nozomi() {
  return (
    <>
      <Sky top="#458eab" horizon="#e8eed4"/>
      <circle cx="181" cy="83" r="50" fill="#ec633c"/>
      <path fill="#fff9df" d="M0 24q34 0 64-9l31 4 62 1-92 7Zm93 44 52-8 36 2 31-3 60 4-98 5Zm117-21 47-3 13-6 76 6Zm147-14 77-9 53 4 81-4 60 10Z"/>
      <use href="#town" transform="translate(0 63) scale(1 .84)" fill="#7ba3a2"/>
      <g transform="translate(312 6) scale(.56)"><TokyoTower /></g>
      <path fill="#3e7584" d="M17 151V50h29v53h18V76h22v52h22V93h39v13h41v61Zm352-45V32l7-5h49l10 6v71l30-1V62h43V38h60v64l85 6v31Z"/>
      <path fill="#aec4b2" d="M369 32l8-6v79h-8Zm53-4 13 5v70h-13Zm89 14h26v60h-26Z"/>
      <path fill="url(#glass)" d="M22 54h19v76H22Zm48 28h12v48H70Zm311-49h37v65h-37Zm87 34h34v37h-34Zm70-26h26v65h-26Z"/>
      <use href="#town" transform="translate(675 82) scale(-1 .9)" fill="#315868"/>
      <use href="#town" transform="translate(675 82) scale(-1 .9)" fill="url(#glass)" opacity=".66"/>
      {/* Ikebukuro's owl, in the pixels of an arcade sign. */}
      <g transform="translate(102 83)">
        <path fill="#103b4b" stroke="#f9d190" strokeWidth="3" d="M0 0h66v59H0Z"/>
        <path fill="#ff9c42" d="M12 8h7v5h8v4h12v-4h8V8h7v33h-6v6h-8v5H26v-5h-8v-6h-6Z"/>
        <path fill="#fff3c6" fillRule="evenodd" d="M16 20h34v16H16Zm6 5v6h6v-6Zm16 0v6h6v-6Z"/>
        <path fill="#cf3d28" d="M29 36h8v5h-8Z"/>
      </g>
      <path stroke="#294c54" fill="none" strokeWidth="2" d="M0 6q241 62 500 59l234 17M0 45l684 43M52 154V-4m9 0v145M4 18h121M55 43l55-25m370 86V46m4 55V46m-36 12h66m-32 12 26-12"/>
      <path fill="#234853" d="M0 163h122l678-47v124H0Z"/>
      <path fill="#8e9a85" d="M0 233 800 135v11L143 240Z"/>
      <path fill="#f8d284" d="m0 231 800-97v3L0 239Zm226 9 488-83-342 75Z"/>
      <path fill="#142f3a" d="M439 240q37-40 66-29l5 29h32l-3-34q19-31 51-23l3 57Z"/>
      <Shinkansen />
      <path fill="#365c3e" d="m0 180 70-28-24 22 59-16-35 31 56-11-51 24 44-3-5 12 36-2-19 12 95-4-17 10 84-8-73 21H0Z"/>
      <path fill="#e3ab3f" d="m0 201 106-19-56 20 60-3-37 13 77-5-41 15 87-7-59 18 125-11-60 18H0Z"/>
      <path fill="#73934a" d="m0 228 33-24-17 20 57-19-19 14 44-9-18 8 54-6-67 21 19 1-32 6H0Z"/>
      <path fill="#fbd55b" d="m0 219 37-14-9 16 75-19-19 13 4 9 39-13-9 9 48-3-32 12 55-6-53 17H0Z"/>
      {[28, 64, 116, 159, 192, 212].map((x, i) => (
        <use key={x} href="#flower" fill="#ffe48b" transform={`translate(${x} ${195 + 6 * i}) scale(${1.2 - i * .1}) rotate(${i * 14})`}/>
      ))}
    </>
  );
}

function Airliner() {
  return (
    <g transform="translate(136 139) rotate(-18) scale(.96)">
      <path fill="#532f39" d="m129-7-34-53 13 1 68 51Z"/>
      <path fill="#d88162" d="M97-60h10l63 48-16 2Z"/>
      <path fill="#aa332f" d="M12 1-4-55l14-1L51-5Z"/>
      <path fill="#e05536" d="M8-53 37-8H23L-1-53Z"/>
      <circle cx="13" cy="-34" r="7" fill="#ffe6ac"/>
      <path fill="#ffebc7" d="M0-6q32-6 77-6l118-1q19 0 28 8 19 4 20 10-5 9-49 10H90Q36 13 0-1Z"/>
      <path fill="#b17262" d="M10 0q50 5 97 4l136 1q-5 9-49 10H90Z"/>
      <path fill="#273a4d" d="M1-4q79 13 236 12l-13 4q-73 8-157 0Z"/>
      <path fill="#214355" d="m207-9 9 1 8 6h-16Zm-10 0h7l1 7h-8Z"/>
      <path stroke="#543c43" strokeLinecap="round" strokeWidth="3.5" strokeDasharray="1 6" d="M56-4h113"/>
      <path fill="none" stroke="#8f534b" strokeWidth="1.4" d="M177-8h9V6h-9ZM44-6h6V4h-6Z"/>
      <path fill="#172f42" d="M-7 15 22-4l24 4L1 17Zm138-12 33 2-31 32-63 30-15-1Z"/>
      <path fill="#53636b" d="M139 4h18l-28 30-66 32Z"/>
      <path fill="#f2aa7b" d="m56 66 75-64 10 1-74 59-4 4Z"/>
      <path fill="#263447" d="m139 15 45 2q8 7 0 18l-32-1-15-9Z"/>
      <path fill="#f9bc87" d="m139 14 44 2-6 5-38 1Z"/>
      <ellipse cx="183" cy="26" rx="5" ry="9" fill="#182c38" stroke="#ffdda0" strokeWidth="2"/>
    </g>
  );
}

export function Departure() {
  return (
    <>
      <Sky top="#585e7b" horizon="#f5875b" bottom="#ffd485"/>
      <circle cx="278" cy="117" r="69" fill="#ffe49a"/>
      <path fill="#ec9b7d" d="m0 18 85 4 31 9 81 7-106-2 43 7L0 39Zm138 4 90 4 42 6-67-2Zm176 38 70-15 99-6 83-17 85-2-64 13 68-3-167 17 24 5Z"/>
      <path fill="#ffc781" d="M0 71h86l79 13-88-3 50 6L0 85Zm293 54 70-7 51 2 89-10 72 2-145 14Zm-95 18 105 1 75 5-143-1Zm30-97 51-1 29 4Z"/>
      <path fill="#a45855" d="m0 110 34-5 64 10 40 14-103-11 25 8H0Zm350 23 52 1 95-9 161-2-64 10 82 2-246 7Z"/>
      <path fill="#ffe3b2" d="m0 175 157-43-9 5Zm0-12 157-35-10 4Z"/>
      <path fill="#84505a" d="m0 162 88-10 98 11 49-4 54 8 81-4 72-14 93 11 61-13 89 17 115-14v72H0Z"/>
      <path fill="#3e3849" d="M0 175q87-18 156-6t139 4q145-11 220-6t285-3v53H0Z"/>
      <Airliner />
      {/* Tower, concourse and runway lights. */}
      <g transform="translate(404 175)">
        <path fill="#202f40" d="M-8 0v-47l-12-12-4-15h8v-8H0v-4h8v4h10v8h6l-4 15L9-47V0Z"/>
        <path fill="#99544f" d="M-8 0v-44h4V0Zm-12-70h6l2 10h-5Z"/>
        <path stroke="#202f40" strokeWidth="2" d="M-8-105v24M7-94v16m-3-9h12"/>
        <path stroke="#ffd894" strokeWidth="6" strokeDasharray="7 2" d="M-19-65h37"/>
        <circle cx="-8" cy="-105" r="2.5" fill="#ff6742"/>
      </g>
      <path fill="#172d3c" d="M0 161h63l12 9h95v12h99l36-12h27l39-5 66 8 55-17 46 11h101v33H0Z"/>
      <path stroke="#ffd196" strokeWidth="5" strokeDasharray="7 4" d="M3 178h157m131 1h164m15-7h118"/>
      <path fill="#302f40" d="M0 193h800v47H0Z"/>
      <path fill="#a45846" d="M0 209h800v8H0Zm180 31 100-21h39l129 21Z"/>
      <path fill="#ffd283" d="M0 210h589v2H0Zm49 30 137-17h60l-99 17Zm197 0 36-17h45l68 17Z"/>
      <path stroke="#f79b55" strokeLinecap="round" strokeWidth="4" strokeDasharray="1 17" d="M8 196h609"/>
      <path stroke="#fbe4aa" strokeLinecap="round" strokeWidth="5" strokeDasharray="1 41" d="M17 216h692"/>
      <path fill="#142b36" d="m0 225 153-3 37-9 78 6-36 6 103-3 64 3 124-5 195 8 82 12H0Z"/>
    </>
  );
}
