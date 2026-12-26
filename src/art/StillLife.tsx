import { ClockFace, Fuji, Sky } from './Landmarks';

// A teru teru bozu in the window: the open day depends on the weather at Fuji.
function WeatherCharm() {
  return (
    <g transform="translate(169 60) rotate(8)">
      <path stroke="#293f40" strokeWidth="2" d="M-7-67 0-30"/>
      <path fill="#d8e1d6" d="M-14 27q-9 30-42 53 16 15 34 7 9 13 31 7 23 6 35-8Q17 59 14 28Z"/>
      <path fill="#fff8df" d="M-8 28q-4 28-26 56l11 3 20-19-4 21 18 4-2-39 12 27 22 6Q16 59 13 29Z"/>
      <path fill="#8baead" d="m-5 41-31 44 24-22-6 13 16-16Zm8 3 7 42 4-10Z"/>
      <path fill="#fff9e7" d="M-34 1q-1-31 28-36Q27-39 34-8 40 22 9 34H-8Q-34 25-34 1Z"/>
      <path fill="#c0d6d1" d="M-22-29Q-36-3-15 17L-26 9q7 13 28 14l-7 7 22-1-7 6h-22Q-54 12-22-29Z"/>
      <path fill="#eb6541" d="M-13 26q17 5 27 0l3 9q-12 6-35-1Z"/>
      <path fill="#bc3927" d="M-11 31q-26-17-26-2 2 15 23 6-12 15-43 15l13-8-6-5q25 6 39-6Z"/>
      <path fill="#f76535" d="M-11 33q-3 17-29 29l3-9-9-1q18-4 28-21Z"/>
      <circle cx="-13" cy="32" r="5" fill="#ff8752"/>
      <g fill="#233b3d">
        <ellipse cx="-8" cy="-4" rx="3" ry="4"/>
        <ellipse cx="16" cy="-4" rx="3" ry="4"/>
        <path d="M-4 6q9 8 17-1Q6 20-4 6Z"/>
      </g>
      <path stroke="#f4a18a" strokeWidth="4.5" strokeLinecap="round" d="M-17 3h5m31-1h5"/>
    </g>
  );
}

function GreenTea() {
  return (
    <g transform="translate(267 146)">
      <defs>
        <pattern id="waves" width="22" height="11" patternUnits="userSpaceOnUse">
          <path fill="none" stroke="#c1dcd0" d="M0 1a11 11 0 0 1 11 11A11 11 0 0 1 22 1M0 5a7 7 0 0 1 7 7m8 0a7 7 0 0 1 7-7"/>
        </pattern>
      </defs>
      <ellipse cx="2" cy="62" rx="63" ry="12" fill="#3a3230"/>
      <ellipse cy="59" rx="64" ry="11" fill="#b74127"/>
      <ellipse cy="58" rx="57" ry="9" fill="#6b3025"/>
      <path fill="#143f48" d="M-37 0h74Q36 46 23 53v6q-26 8-46 0v-6Q-36 49-37 0Z"/>
      <path fill="#287580" d="M-13 3h50q0 48-17 49l-27 3Z"/>
      <path fill="url(#waves)" d="M-36 12q36 9 72 0l-5 28q-21 12-62 0Z"/>
      <path fill="none" stroke="#fbd697" strokeWidth="2" d="M-23 54q23 5 46 0"/>
      <ellipse rx="37" ry="9.5" fill="#fff7d5"/>
      <ellipse rx="33" ry="7" fill="#20484b"/>
      <ellipse cy="2" rx="31" ry="5.4" fill="#aec34f"/>
      <path fill="#f9eda4" d="M-29 2q13-7 41-4L-7 1Z"/>
      <path fill="#fffdeb" opacity=".86" d="M-12-11C3-30-39-31-9-64-22-38 9-35-12-11Zm15 1C27-33-16-40 26-78-3-41 36-32 3-10Z"/>
    </g>
  );
}

export function WeatherWindow() {
  return (
    <>
      <Sky top="#48808d" horizon="#f3dba8"/>
      <circle cx="396" cy="69" r="40" fill="#ffedb4"/>
      <path fill="#799fa6" d="M0 0h316q-26 25-66 27 3 13-37 16 17 14-26 19l-46 20H0Zm412 0h388v77l-302-24 54-7-96-12 62-5Z"/>
      <path fill="#ced9ca" d="M0 61q90-20 175-5 53-21 108-3 34-13 57 0l75 4-162 7 33 6-109 4-28 16H0Zm382-35 136-11 34 7Z"/>
      <g transform="translate(338 77) scale(.44)" opacity=".86"><Fuji /></g>
      <path fill="#e9e3c9" d="m197 99 68-6 74 4-63 5 21 7-101 4Zm146 19 58-8 55 2 128-7-34 11-116 5Z"/>
      <use href="#town" fill="#738f90" transform="translate(717 106) scale(-1 .88)"/>
      <use href="#town" fill="#456b72" transform="translate(0 128) scale(1 .74)"/>
      <use href="#town" fill="url(#glass)" transform="translate(0 128) scale(1 .74)" opacity=".34"/>
      <defs>
        <pattern id="shower" width="93" height="83" patternUnits="userSpaceOnUse">
          <path stroke="#f4f9e6" d="M21 12 14 34m67-9-4 14M49 29l-3 8M36 63l-4 13m32-72-2 6m10 43-6 19"/>
          <path fill="#fffbe8" d="M52 50q3 13-5 9Zm-40 8q4 10-3 7Z"/>
        </pattern>
      </defs>
      <path fill="url(#shower)" opacity=".64" d="M0 0h728v197H0Z"/>
      <path fill="#3c4741" d="M0 0h85v181h398V0h30v181h287v35H0Z"/>
      <path fill="#d2b890" d="M0 0h61v173H0Z"/>
      <path stroke="#3c4741" strokeWidth="5" d="M23 0v174M0 32h63M0 81h63M0 130h63"/>
      <path fill="#b3724a" d="M0 190h800v50H0ZM77 0h4v182h-4Zm406 0h6v182h-6Z"/>
      <path fill="#eaaf71" d="M0 194h800v22L0 230Zm0 38 288-4-288 8Z"/>
      {/* An unfolded map on the sill, without committing the spare day to a destination. */}
      <path fill="#eacda1" d="m101 240 85-31 120 3 71-19 61 11 72-8 65 44Z"/>
      <path fill="#ffefd1" d="m292 240 85-47 27 47Zm143 0 75-44 65 44Zm-334 0 85-31 35 31Z"/>
      <path fill="none" stroke="#8aafa1" strokeWidth="5" d="m366 197 2 19 45 3 26-9 49 6 32 24m-188 0 35-23"/>
      <path fill="none" stroke="#c95c3e" strokeWidth="3" strokeDasharray="7 3" d="m298 226 66 6 31-22 31 2 21 27"/>
      <circle cx="395" cy="210" r="5" fill="#c54328"/>
      <WeatherCharm />
      <GreenTea />
    </>
  );
}

function GinzaClock() {
  return (
    <g transform="translate(340 61)">
      <path fill="#b57a52" d="M-92 105V38l54-10v-4h7v-38l13-16h36l15 16v36h5v6l74 14v78Z"/>
      <path fill="#ffdda0" d="M-21-22h43v49h-43ZM-36 32h72v75h-72Zm75 4 68 12v61H39Z"/>
      <path fill="#21484e" d="M-35-18q6-13 14-15h12v-5H9v5h12q12 4 14 15ZM-37 23h74v4h-74Zm-3 10h80v5h-80Z"/>
      <path stroke="#ffdc9e" strokeWidth="2" d="M-29-25h59m-61 8h64M-31-13v34m61-34v34"/>
      <path stroke="#5b4738" strokeWidth="2" d="M0-38v-16"/>
      <g transform="scale(.89)"><ClockFace hour={12.5}/></g>
      <path stroke="#3b504f" strokeWidth="59" strokeDasharray="7 6" d="M-29 74h61m10 0 63 10m-188-1 42-9"/>
      <path fill="none" stroke="#f8c486" strokeWidth="6" d="M-81 70l42-7h76l72 12M-81 95l42-7h76l72 12"/>
    </g>
  );
}

function FishCurtain() {
  return (
    <g>
      <path fill="#50372a" d="M0 0h265v12H0Zm37 0h30v192H37Z"/>
      <path fill="#1a4357" d="M0 5h82l-8 112-74 6Zm89 0h138l-3 96q-28 14-70 10l-7-34-1 35-66 5Z"/>
      <path fill="#25576b" d="M102 7h115v93l-57 5-11-74-8 80-47 4Z"/>
      <path fill="#132e40" d="m90 5 13 1-9 109-14 2Zm46 0h20l-10 91Zm57 0h18l-14 71Z"/>
      <circle cx="157" cy="54" r="38" fill="#c8432f"/>
      <g transform="translate(156 57) rotate(-10)">
        <path fill="#ffedc1" d="M-59 1q11-14 33-20L4-31l-6 11q20 1 39 15l27-17-7 21 8 21L38 5Q15 21-6 21l-9 7-5-9Q-42 16-59 1Z"/>
        <path fill="#214556" d="M-36-15q24 13 2 29 15-17-2-29Zm20 10Q-1-16 26-3L9 1 24 6Q4 16-17 7l13-5Zm-36 9 13 4-7 1Z"/>
        <circle cx="-43" cy="-3" r="4.2" fill="#163648"/>
        <path stroke="#ffedc1" strokeWidth="1.5" d="M-9-2h20m-7 5h9M2 6h6"/>
      </g>
      <path stroke="#f4cd8d" strokeWidth="4" strokeDasharray="20 9" d="M0 7h220"/>
      <path stroke="#fff3c6" strokeWidth="2" fill="none" d="M80 98q56-6 64-4m8 0q33 1 72-8M0 108l74-7"/>
    </g>
  );
}

function Nigiri() {
  return (
    <g>
      <defs>
        <g id="rice">
          <path fill="#fff4d7" d="M3 22Q8 4 29 10l52-7q30-1 31 15 6 7-3 18 1 9-18 7l-56 3Q-4 52 3 22Z"/>
          <path fill="#d6b792" d="M4 19h104v14l-21 4 7-6-14-1-8 7-6-5-10 4-17-3-10 5-22-1Z"/>
          <path fill="none" stroke="#d9bd97" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" d="m14 41 17-1m12 3 12-3m9 2 25-2m8-1 10-3"/>
        </g>
      </defs>
      <g transform="translate(256 131) rotate(-3)">
        <use href="#rice"/>
        <path fill="#a72f30" d="M-8 33q3-36 59-35 49-5 72 28-14-3-27 1L7 31Z"/>
        <path fill="#dc5144" d="M-4 25Q18-7 58-4t57 25Q50 13-4 25Z"/>
        <path stroke="#f48c76" strokeWidth="2" fill="none" d="M13 18q33-22 66-15M8 25l81-16M48 21l49-6"/>
      </g>
      <g transform="translate(146 149) rotate(-6) scale(1.12)">
        <use href="#rice"/>
        <path fill="#de502b" d="M-5 31q2-22 29-30 36-15 74-3 17 6 22 30-58-8-125 3Z"/>
        <path fill="#ff8a4c" d="M-4 25Q7-3 56-6q49-7 62 28Q45 12-4 25Z"/>
        <path fill="#ffe3b4" d="M10 9 22 1q5 12 21 22l-8 1Q18 18 10 9Zm22-11 8-2q3 12 20 25l-7 1Q38 12 32-2Zm21-4h7q3 13 19 27h-6Q58 10 53-6Zm20-1 8 1q4 13 18 29l-7-1Q78 10 73-7Z"/>
      </g>
      <path fill="#173b39" d="M88 157q29-19 66-3l-1 40q-28 15-62 2Z"/>
      <path fill="#38534a" d="M112 160h16v35h-16Zm27-2h6v29h-6Z"/>
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${99 - i * 2} ${144 + i * 8})`}>
          {[0, 1, 2, 3, 4].map(j => (
            <g key={j} transform={`translate(${12 * j} ${(j - 2) ** 2 - i})`}>
              <circle r="7" fill={j % 2 ? '#f16522' : '#ed8629'} stroke="#bc3624" strokeWidth="2"/>
              <circle cx="-2" cy="-2" r="2" fill="#fff0b7"/>
            </g>
          ))}
        </g>
      ))}
      <path fill="#84a23a" d="m363 184 16-26 5 8 12 4 13 14-27 6Z"/>
      <path fill="#c2ce5e" d="m371 179 8-20 6 10 8 2 7 9-11-4-6 3Z"/>
      <path fill="#e69073" d="M311 189q17-15 30-9l-9 3q22-5 25 10l-15-3q-9 10-31-1Z"/>
      <path fill="#ffd7a7" d="M314 189q15-18 24-10l-16 8q19-10 30 0l-17-2 5 5Z"/>
    </g>
  );
}

export function Tsukiji() {
  return (
    <>
      <Sky top="#73b9bd" horizon="#ffe8bd"/>
      <circle cx="272" cy="76" r="36" fill="#ffbf5d"/>
      <path fill="#fff1d4" d="M163 49l138-4 24 4Zm73 26 46-5 34 4Zm142-51 51-6 105 3Z"/>
      <use href="#town" y="55" fill="#6f9591"/>
      <use href="#town" y="55" fill="url(#glass)" opacity=".62"/>
      <GinzaClock />
      <path fill="#384b4c" d="M0 113h130l68 10 26-17h38v47h167V94l78 7 55-24h122v113H0Z"/>
      <path fill="url(#lattice)" d="M0 127h160v64H0Zm445-15h124v64H445Z"/>
      <path stroke="#f7a259" strokeWidth="19" strokeDasharray="16 4" d="M62 131h143m223 4h170"/>
      <path fill="#b53e2a" d="M424 113h80l15 13h-95Zm97-30 70 5-14 12h-42Z"/>
      <path stroke="#fff4cb" strokeWidth="10" strokeDasharray="6 10" d="M428 119h78"/>
      <path stroke="#26464c" strokeWidth="3" d="M527 148V50m-5 6h31"/>
      <path fill="#e65831" d="M531 57h19v50l-6-4-13 4Z"/>
      <use href="#flower" transform="translate(541 74) scale(.8)" fill="#fff2c7"/>
      <FishCurtain />
      <path fill="#d79153" d="M0 173 800 142v98H0Z"/>
      <path fill="#8a472c" d="m0 224 654-48-193 21L0 231Zm499-52 205-12-99 9Zm-83 63 257-21-164 21Z"/>
      <path fill="#552e29" d="m24 217 94-48 245-19 130 43-2 10L41 240Z"/>
      <path fill="#212e2e" stroke="#e57139" strokeWidth="3" d="m26 216 92-50 245-18 127 45-436 36Z"/>
      <Nigiri />
      <path stroke="#412b22" strokeWidth="7" strokeLinecap="round" d="m201 236 286-27m-256 32 257-19"/>
      <path stroke="#ffde94" strokeWidth="2" d="m199 233 288-27m-248 32 249-19"/>
    </>
  );
}
