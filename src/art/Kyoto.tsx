import { Sky, Swifts } from './Landmarks';

function InariFox() {
  return (
    <g transform="translate(158 202)">
      <path fill="#203b38" d="M-53 4h99v9h-5v33h-89V13h-5Z"/>
      <path fill="#74907a" d="M-53 4-42-2h79l9 6Zm7 11h29v24h-29Z"/>
      <path fill="#3c6053" d="M-10 15h44v22h-44Z"/>
      <path fill="#354443" stroke="#ebc981" strokeWidth="1.6" strokeLinejoin="round" d="M-23 0q-24-11-21-33 5-21-1-28 29 12 24 42l2-31 16-35-2-29 13 14 12-16-1 20 7 11 17 8-4 5-23 4 6 27-3 4 4 31 9 3-1 4Z"/>
      <path fill="#92a096" d="M-36-46q13 11 11 30l7 12q-23-10-18-42ZM9-94l8-14-2 14 7 11 15 8-19 2-11 12-13-9 6-18-1-16Zm-17 47q9-11 21 1L-1-36l7 21-14 12q8-16-8-20Z"/>
      <path fill="#ecdcaf" d="M16-90l5 9 15 6-16-2-7-6Zm-10 54 7 2 4 28 8 2-12 1Zm-23 5q15 2 13 15l-7-6-8-1Z"/>
      <path fill="#152d2c" d="M10-86l10 3-5 2Zm25 10 7-2-4 6Z"/>
      <path stroke="#f6b740" strokeWidth="3" d="m27-72 12 18m-4-5 5-4m-3 7 6-4"/>
      <circle cx="26" cy="-74" r="5" fill="none" stroke="#ffce62" strokeWidth="3"/>
      <path fill="#b3291e" d="M-7-78q13 12 24 8l9 24-13 8-17-24-20 8 11-16-17-7Z"/>
      <path fill="#f9592b" d="M-7-74 17-67l5 19-10 5Zm-4-2-13 1 14 5 3-3-3 9-10 5Z"/>
    </g>
  );
}

export function Inari() {
  return (
    <>
      <defs>
        {/* Coordinates relative to the bright opening at the end of Senbon Torii. */}
        <g id="inari-gate">
          <path fill="#8c291d" d="M-134-119h25l-6 226h-28Zm268 0h-25l6 226h28Z"/>
          <path fill="#ed5022" d="M-128-114h18l-6 215h-20Zm239 0h14l9 220h-18Z"/>
          <path fill="#ff983d" d="M-114-93h4l-6 163-6-4Zm224 4 4 1 6 151-5 1Z"/>
          <path fill="#1c302e" d="M-142 64h28v38h-31Zm256 0h28l3 38h-31Z"/>
          <path fill="#455446" d="M-148 100h37v9h-37Zm259 0h37v9h-37Z"/>
          <path fill="#83201b" d="M-157-100h314v15H-157Zm-8-30h330v20h-330ZM-9-118H9v23H-9Z"/>
          <path fill="#f35724" d="M-157-99h314v9H-157Zm-10-33q167 12 334 0v13q-167 9-334 0ZM-7-114H7v16H-7Z"/>
          <path fill="#202e2b" d="M-173-142q173 16 346 0l-3 12q-170 12-340 0Z"/>
          <path fill="none" stroke="#f69245" strokeWidth="2" d="M-154-99h308m-319-30q165 11 330 0"/>
        </g>
      </defs>
      <Sky top="#386344" horizon="#fbda80" bottom="#66884e"/>
      <path fill="#fff3b4" d="M192 0h124l-19 145H177Z"/>
      <use href="#woods" fill="#8da453" transform="translate(183 48) scale(.96 1.65)"/>
      <use href="#woods" fill="#37563b" transform="translate(-30 -110) scale(1.35 6.4)"/>
      <use href="#woods" fill="#30553f" transform="translate(411 -95) scale(2 5.8)"/>
      <path fill="#224338" d="M0 0h73l18 143L113 0h18l-12 174 66-27 76-12 86 8 78-8 55 27L521 0h25l-18 153L594 0h15l-57 156L646 0h154v240H0Z"/>
      <path fill="#7a883d" d="m0 203 53-27 48 12 15-4 42 11 20-3-31 19-55 3 12 6-104 7Zm362-33 73 4 76-19-9 11 33-1-20 8 80-6 128 59-256 7Z"/>
      <path fill="#e6b66a" d="M278 124h21L419 240H125Z"/>
      <path fill="#ffe2a1" d="M280 129h14l-4 9 13 9-25 10 4 9-20 23 58 9-32 42H166Z"/>
      <path fill="#836043" d="m263 136 46 2-2 2-45-3Zm-15 11 64 3-1 4-68-5Zm-22 18 111 9 3 5-122-11Zm-28 21 163 13 7 8-186-14Zm-36 32 201 22H125Z"/>
      <path fill="none" stroke="#484f37" d="M276 136 227 240m68-94 36 94m-144-31 174 12"/>
      <path fill="#fff1ad" d="m242 188 14-4-3 4-6 2Zm70-11 10 1-6 4Zm-93 35 17 3-8 5-12-2Zm74 12 11-12 10 6Z"/>
      {[.13, .17, .22, .28, .36, .46, .59, .76, .97, 1.25, 1.6, 2.05].map(s => (
        <use key={s} href="#inari-gate" transform={`translate(${289 - 23 * s} 126) scale(${s})`}/>
      ))}
      <path fill="#142f2b" d="M0 184q23 3 48 21l32-8 37 12 35 31H0Zm419 56 16-36 3 17 18-12 14-28 1 22 16-11 9 16 30-23 15 6 35-14 76 31 80-9 68 41Z"/>
      <path fill="#4e8549" d="m474 208 14-18-2-16 9 9q-1-24 9-34l1 22q8-16 19-17l-11 16 16-6-17 19-11 1-5 9 19-1-28 11Zm68 12q7-27 45-33l-17 15 28-3-19 11Z"/>
      <path fill="#96a64e" d="M0 192q46 5 65 28L9 201l21 30Zm456 35q3-23 20-31l-10 22 36-11-46 20Zm46-23 7-24 7 13 16-2Zm27 14 19-17-3 10 36-5Z"/>
      <InariFox />
    </>
  );
}

function YasakaPagoda() {
  return (
    <g transform="translate(269 7)">
      <path stroke="#393737" strokeWidth="2" d="M0 0v52"/>
      <path stroke="#3e3f3a" strokeWidth="5" strokeDasharray="1.5 2" d="M0 8v23"/>
      {[4, 3, 2, 1, 0].map(i => (
        <g key={i} transform={`translate(0 ${31 + i * 23}) scale(${.7 + .085 * i} 1)`}>
          <path fill="#673f2d" d="M-28 15h56v30h-56ZM-38 34h76v3h-76Z"/>
          <path stroke="#f2b574" strokeDasharray="4 5" strokeWidth="11" d="M-23 26h48"/>
          <path fill="#273437" d="M-6 0H6Q50 23 62 9l-4 8-27 4h-62l-27-4-4-8Q-50 23-6 0Z"/>
          <path fill="#4e5652" d="M6 0Q45 19 59 12L35 16H-4Z"/>
          <path d="M-56 15q56 8 112 0" fill="none" stroke="#d19863"/>
        </g>
      ))}
    </g>
  );
}

function Parasol() {
  return (
    <g transform="translate(201 150)">
      <path fill="#6c5340" d="m-10 84 35-3-8 9h-49Z"/>
      <path fill="#23333c" d="M1 11h13l11 19 6 27-10-2 4 25H-4l5-26-13 6 2-22ZM1 79h7v5H1Zm13 0h7v4h-7Z"/>
      <path fill="#466b6c" d="m-5 36 15 9 8 34H0l4-29-10 4Z"/>
      <path fill="#b8c3a7" d="m6 53 3 4 4-2-2 6-5 1Zm4 15 3-2 4 3-3 3Zm-8 5 3-4 4 4-5 2Z"/>
      <path fill="#ffbb5d" d="M-1 34h20v16H-1Z"/>
      <path stroke="#bd5835" strokeWidth="6" d="M-1 41h20"/>
      <g transform="rotate(-16) scale(1 .84)">
        <circle r="43" fill="#a32721" stroke="#592e22" strokeWidth="2"/>
        <circle r="39" fill="#ed4928"/>
        <circle r="34" stroke="#ffaf62" strokeWidth="3" fill="none"/>
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M-6-5-1-6 0-42Z" fill="#91271e" opacity=".62" transform={`rotate(${i * 15})`}/>
        ))}
        <circle r="8" fill="#ffb65c"/>
        <circle r="5" fill="#4b3231"/>
      </g>
    </g>
  );
}

export function Higashiyama() {
  return (
    <>
      <defs>
        <g id="machiya">
          <path fill="#73422f" d="M-142-134 0-83V0l-142 44Z"/>
          <path fill="#ffd193" d="M-136-130-3-81v28l-133-35Z"/>
          <path fill="#2c3936" d="M-149-135l24-21L0-96l17 28-15 1Z"/>
          <path fill="#455653" d="M-125-156 0-96l10 17Z"/>
          <path fill="none" stroke="#bbb099" strokeWidth="2" d="M-145-138 8-72m-147-77L4-85"/>
          <path fill="#301f20" d="M-122-117-16-80v24l-106-26Z"/>
          <path stroke="#e6a05c" strokeWidth="21" strokeDasharray="2 6" d="m-116-98 98 31"/>
          <path fill="#362822" d="m-146-77 161 28-10 7-151-18Zm3 37L-4-32V-5L-143 32Z"/>
          <path fill="#e5a155" d="M-104-43-17-36v28l-87 19Z"/>
          <path fill="#2e2827" d="M-111-29-5-27v4l-106 3Zm47-23 8 2V6l-8 2Z"/>
          <path d="M-111-13-15-22" stroke="#4a2e22" strokeWidth="48" strokeDasharray="4 5"/>
          <path fill="#243639" d="m-155-70 9-16 146 29 18 12-15 1Z"/>
          <path fill="none" stroke="#a79676" strokeWidth="2" d="m-148-72 155 25m-143-34L2-55"/>
          <path stroke="#2d2924" strokeWidth="3" d="M5-45v13m-5 5h12"/>
          <path fill="#a12f1f" d="M1-34h8q12 14 0 24H1q-12-12 0-24Z"/>
          <ellipse cx="7" cy="-22" rx="6" ry="10" fill="#ff7137"/>
          <path stroke="#ffc06b" d="M0-28h11M0-17h11"/>
        </g>
      </defs>
      <Sky top="#ea967b" horizon="#ffe5ae"/>
      <circle cx="332" cy="74" r="35" fill="#fff5c8"/>
      <path fill="#ffeac3" d="M82 45l72-7 121 5Zm198 24 47-3 39 3Zm40-38 110-5 38 4Z"/>
      <path fill="#ae967a" d="m0 94 120-27 47 24 28 3 54 24 93-21 43-27 36 12 59-18 101 27 47-26 87 24 85-14v115H0Z"/>
      <path fill="#6e7e69" d="M0 121q87-37 153-20t126 32l97-30 69-6 86-24 196 32v77H0Z"/>
      <g transform="translate(181 34) scale(.62)"><Swifts x={0} y={5} fill="#674c41"/></g>
      <YasakaPagoda />
      <use href="#roof" x="215" y="124"/>
      <use href="#roof" x="317" y="137"/>
      <use href="#roof" x="248" y="138"/>
      <path fill="#cf9770" d="M0 164h800v76H0Z"/>
      <path fill="#ffdb99" d="M263 164h38l80 76H129Z"/>
      <path fill="#936148" d="m130 232 90-41 63-16-37 22 14 3-25 4-34 25 40 4-10 7H106Zm191-50 79 9 51 49h-79l-53-13 28-5-41-13 29-8Z"/>
      <path stroke="#865845" fill="none" strokeWidth="2" d="M242 174h89m-108 6h131m-161 9h173m-199 13h203m-241 19h303m-154-47-6 6m28 0 7 9m-40 0-10 13m29 0-4 19m34 0 14 19"/>
      {[
        [270, 166, .3], [303, 167, -.36], [232, 175, .58], [347, 179, -.64],
        [159, 197, 1.03], [424, 203, -1.17], [36, 228, 1.76], [565, 238, -1.84],
      ].map(([x, y, s]) => (
        <use key={x} href="#machiya" transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}/>
      ))}
      <path fill="#242e29" d="M0 204q30-28 74-5 36-35 62-18l26 59H0Zm387 36q22-36 47-28 16-36 34-17 24-27 58-9l31 54Z"/>
      <path fill="#515437" d="M3 210q19-29 52-15l-14 2 27 5-24 1 12 5-41 1Zm73-7q14-23 47-23l-14 7 20 1-9 5 20 13-38-7 4 8Zm355 24q32-45 77-43l-20 10 19 7-46 2 6 6Z"/>
      <path fill="#8c8343" d="m31 192-13 13 24-9Zm79-9-13 14 14-5 9 4-3-11Zm343 28 24-13-9 11Z"/>
      <path fill="#434430" d="M0 20 92 7l34 10 39-8-35 14 34 9-76-13-88 19Z"/>
      <use href="#sprig" transform="translate(6 26) scale(1.8)"/>
      <use href="#sprig" transform="translate(88 18) scale(1.2)"/>
      <use href="#sprig" transform="translate(138 37) scale(.66)"/>
      <use href="#sprig" transform="translate(161 13) scale(.6)"/>
      <Parasol />
    </>
  );
}

function BambooGrove() {
  return (
    <g>
      <defs>
        <g id="cane">
          <path d="M-11-85H11V315H-11Z"/>
          <path stroke="#e0e994" strokeWidth="6" strokeDasharray="72 4" opacity=".55" d="M4-84v398"/>
          <path stroke="#0c3831" strokeWidth="4" strokeDasharray="70 6" opacity=".52" d="M-8-82v396"/>
          {[-10, 66, 142, 218, 294].map(y => (
            <path key={y} d={`M-13 ${y}q14 3 26 0`} stroke="#afc770" strokeWidth="2" fill="none"/>
          ))}
        </g>
        <g id="leaves">
          <path d="M0 0Q57-22 111 11 57-14 0 3ZM18-4q16-24 54-24Q51-12 18-4Zm8-2Q48 8 47 41 36 31 26-6Zm6-1Q12 4 9 32 26 20 32-7Zm20 0q21 17 48 18Q91 1 52-7Zm25 6q21-16 51-4-21 3-51 4Zm10 2q16 5 22 40Q88 28 87 1Zm17 8q35 0 43 20-25-5-43-20Z"/>
        </g>
      </defs>
      {[
        [-4, 12, -8, 2], [43, -23, 6, .9], [87, 14, 6, .72], [152, -41, 7, .65],
        [202, -18, 6, .56], [179, 28, 10, 1], [114, -6, -2, 1.35], [70, 14, -12, 1.86],
        [477, -39, -8, .78], [528, 7, 2, 1.24], [553, 28, -5, 1.75], [624, 21, 9, 1.4],
      ].map(([x, y, a, s], i) => (
        <use key={x} href="#cane" transform={`translate(${x} ${y}) rotate(${a}) scale(${s} 1)`} fill={['#174838', '#376b43', '#3f804e', '#668d43'][i % 4]}/>
      ))}
      {[
        [73, 13, 8, 1.32], [149, 23, 17, 1], [210, 2, 17, .87], [229, 0, 1, .95],
        [111, 133, -18, .69], [127, 152, 17, .65], [99, 60, 23, -.8], [172, 87, 2, .53],
        [487, 32, -19, -1.1], [520, 98, 6, -.75], [619, 44, 14, -1],
      ].map(([x, y, a, s], i) => (
        <use key={x} href="#leaves" transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${Math.abs(s)})`} fill={i % 3 ? '#164a38' : '#366b3b'}/>
      ))}
      <path fill="#103f36" d="M0 146q56 42 121 53l16-7 16 15 41 4 39 29H0Zm367 94 33-15 24 1 13-12 68-17 60 2 64-18 161 22v37Z"/>
      <use href="#leaves" fill="#88a740" transform="translate(153 244) rotate(-38) scale(.78)"/>
      <use href="#leaves" fill="#588d45" transform="translate(101 231) rotate(-18) scale(.73)"/>
      <use href="#leaves" fill="#5b843b" transform="translate(446 230) rotate(19) scale(-.87 .87)"/>
    </g>
  );
}

export function Arashiyama() {
  return (
    <>
      <Sky top="#a3cfbf" horizon="#fff0ae"/>
      <circle cx="306" cy="60" r="33" fill="#fffad0"/>
      <path fill="#89ac85" d="M78 67 164 51l39 7 47 28 57 6 58-18 48-25 26-8 91 36 93-38 72 19 105-31v131H68Z"/>
      <path fill="#f9f5cb" d="M102 74l74-5 124 7Zm136 20 162-7 68 3-82 7Zm98-32 55-5 104 3Z"/>
      <path fill="#53876b" d="M0 128 168 84l38 6 76 23 70-8 89-31 19 5 55-16 128 35 157-32v97H0Z"/>
      <use href="#woods" transform="translate(139 101) scale(.94 .83)" fill="#517a52"/>
      <use href="#woods" transform="translate(329 88) scale(1.4 1.16)" fill="#315e48"/>
      <path fill="#285e4b" d="M0 134h190l46 5 82-8 44 8 99-15 115-11 95 23 129-9v36H0Z"/>
      <path fill="url(#water)" d="M0 147H800V240H0Z"/>
      <path fill="#f9f3b3" d="m259 150 133 2-111 4 73 6-33 8-72 2 70 5-42 9 113 2-61-11 81-7-62-5 47-4 80-12Zm-66 72 84-5 82 3-37 3 58 3-92 3 32-5-110 3Z"/>
      <path fill="url(#ripples)" d="M0 149H800V240H0Z" opacity=".69"/>
      {/* Togetsukyo's low timber railing, then a punt on the Katsura. */}
      <g transform="translate(187 144) skewY(-3)">
        <path fill="#285e4b" d="M-68-9h81l12 15-18 7h-70Z"/>
        <path stroke="#423b2a" strokeWidth="6" d="M0 0h401"/>
        <path stroke="#715133" strokeWidth="2" d="M0-9h401m-401 4h401"/>
        <path stroke="#3c4332" strokeWidth="9" strokeDasharray="2 7" d="M0-6h401"/>
        {[37, 76, 120, 170, 228, 294, 366].map(x => (
          <path key={x} transform={`translate(${x} 0) scale(1 ${.68 + x / 180})`} fill="#3c4e41" d="M-11 2h22L5 5 3 16h-6L-5 5Z"/>
        ))}
      </g>
      <path fill="#306e69" d="m209 208 133 1-21 9-47-3 23 4-85-7Z"/>
      <path fill="#323c31" d="M201 193q51 9 148-2l-16 15H216Z"/>
      <path fill="#d5763e" d="m208 197 132-1-7 6-110 2Z"/>
      <path stroke="#ffdb80" strokeWidth="2" d="M235 190h65m-60 0v-8h55v8"/>
      <path fill="#193f36" d="M225 194q9-15 16 0m12 0q8-18 16 0m8 0q8-16 15 0m19-17 2-14 8-2 4 14-5-2 2 9 6 11h-5l-7-10-3 11h-4l3-15Z"/>
      <circle cx="317" cy="159" r="4" fill="#253e31"/>
      <path fill="#f5b554" d="m305 159 12-8 11 7Zm5 5h11v7h-12Z"/>
      <path stroke="#353c2b" strokeWidth="2" d="m296 144 60 67"/>
      <BambooGrove />
    </>
  );
}
