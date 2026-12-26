import { ClockFace, Sky, Swifts } from './Landmarks';

// The stepped clock tower above Shinjuku Gyoen, with the twin observatories to the west.
function ShinjukuSkyline() {
  return (
    <g>
      <use href="#town" fill="#b1b6a1" transform="translate(0 62) scale(1 .95)"/>
      <path fill="#547a7b" d="M209 152V91h7V76h8V59h6V45h5V32h8v13h6v14h6v17h8v15h7v61Z"/>
      <path stroke="#355c62" strokeWidth="2" d="M239 7v36m-4-16h8m-12 10h16"/>
      <circle cx="239" cy="8" r="2" fill="#df4426"/>
      <path fill="#f9dfb6" d="M239 32h4v13h6v14h6v17h8v15h7v61h-31Z"/>
      <path fill="#2e555e" d="M228 61h11v79h-11Zm-12 17h6v62h-6Z"/>
      <path stroke="#7d9890" strokeWidth="2" d="M243 48v83m5-69v69m5-52v52m6-48v49m6-37v35"/>
      <path fill="#b4b5a3" d="M226 76h26v28h-26Z"/>
      <g transform="translate(239 90) scale(.52)"><ClockFace hour={3}/></g>
      <path fill="#5e7d7e" d="M406 145V64h6V50l5-5h10l5 5v14h7v21h12V64h6V50l5-5h10l5 5v14h6v81Z"/>
      {[413, 458].map(x => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path fill="#b4b9a5" d="M0 51h18v63H0Z"/>
          <path stroke="#396065" strokeWidth="60" strokeDasharray="2 3" d="M2 85h16"/>
          <path fill="#fae4bc" d="M15 52h4v12h5v56h-9Z"/>
        </g>
      ))}
      <path fill="#5f8582" d="M330 146q-5-79 13-79t13 79Z"/>
      <path stroke="#e5dec2" fill="none" d="M333 77l23 56m-5-59-22 56m13-61 15 38m-16-34-12 33m1-6 16 37m10-36-17 38"/>
      <use href="#town" transform="translate(701 87) scale(-1 .8)" fill="#75948a"/>
      <use href="#town" transform="translate(701 87) scale(-1 .8)" fill="url(#glass)" opacity=".65"/>
    </g>
  );
}

export function Shinjuku() {
  return (
    <>
      <Sky top="#87bfb9" horizon="#ffe9bb"/>
      <circle cx="298" cy="82" r="49" fill="#ec6742"/>
      <path fill="#fff2d4" d="M93 59l103-5 35 2 64 3Zm193 20 51-5 33 1 91 5Zm67-45 114-6 73 5ZM90 99l88-6 77 6Z"/>
      <Swifts x={370} y={27} fill="#355a56"/>
      <ShinjukuSkyline />
      <path fill="#3a6652" d="M0 128q44-27 84 1 24-32 61-9 28-26 58 6 24-9 51 11 16-25 44-11 29-23 48 4 18-32 44-13 26-29 60 3 45-35 61 5 57-23 84 6l205-22v61H0Z"/>
      <path fill="#75935d" d="M52 153q33-40 68-21 8-27 59-17l-20 5q51-3 69 24l-48-5 19 9Zm191-10q12-18 25-13 14-21 60-15l-21 4q30-1 43 17l-28-3 10 7Zm118-1q38-31 92-8 35-10 74 14Z"/>
      <path fill="#224a42" d="M0 156q70-26 144-13t134 4l75-6 47 3 86-10 91 11 223-12v41H0Z"/>
      <path fill="url(#water)" d="M0 162H800V240H0Z"/>
      <path fill="#4e8177" d="M0 162h588l-41 4 13 4-64 5 33 4-66-1 21 5-71-15-124 3 24 4-113 5 25 6-114 2 41 8H0Z"/>
      <path fill="#ffedc4" d="M285 173h49l-29 4 17 3-30 5 50 2-32 3-38-4 25-6-15-3 16-2Zm-16 22h59l-27 3 18 3-65 1 46-4Zm-38 17 85-5-13 5 48 2Z"/>
      <path fill="url(#ripples)" d="M0 164H800V240H0Z" opacity=".65"/>
      {/* Stone bridge and its broken reflection. */}
      <path fill="#376965" d="M108 184q123 39 247-2l-21 12-66 8 34 2-61 5-108-14Z"/>
      <path fill="#1c4442" d="M103 169q129-53 257 0v14h-36q-91-50-184 0h-37Z"/>
      <path d="M112 170q119-50 240 0" fill="none" stroke="#f5cb8f" strokeWidth="5"/>
      <path d="M112 163q120-51 241 0m-241-6q120-52 241 0" fill="none" stroke="#6c4630" strokeWidth="3"/>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
        <path key={i} fill="#74452e" d={`M${110 + 30 * i} ${127 + (i - 4) ** 2 * 1.6}h4v17h-4z`}/>
      ))}
      <path fill="#183e35" d="M0 120q85 11 112 46l31 6 25 11-57 4 29 7-71 13 91 3 12-6 24 3 20 11-25 4 64 18H0Zm320 120 85-14 50 1-65-9 84-14-47-6 179-31 194 9v64Z"/>
      <path fill="#294c40" d="m314 184 18-14 22 4 10-10 50-10 44 7 45 31-57-6 16 6-88-7-18 4Z"/>
      <path fill="#83945e" d="m327 178 10-7 12 2-9 2Zm26 2q8-19 27-17 6-10 31-12l-23 14 25 2Z"/>
      <path stroke="#cfe1be" opacity=".8" d="M311 188h29m12 4h55m-280 4h37m-21-4h48m22 11h43"/>
      <path fill="#547548" d="M0 192q64-37 101-19l-17 4 37 6Zm353-18q17-30 54-20 19-25 70-7l-27 2q50-3 63 15l-78-3 20 8Z"/>
      <path fill="#153f37" d="M500 208q-21-25-17-44l-14-7-46-10 49 4 13 4 12-16-25-25 29 16 19-12-1-28 48-22-32 32 1 26-27 15-12 25 5 18 33 15ZM381 133q-6-14 20-19l-11-4q22-20 52-8 8-12 23-7-17-7 11-16l-7-3q20-13 42-5 27-20 46-9 34-4 53 15l-18-1 23 10-54 3 7 4-44 6-16-5-26 4 9 13-24 2 4 6-31 3 10 5Z"/>
      <path fill="#d17f6d" d="M0 152V70q30-21 65 3 12-25 41-8 28-9 41 15 21-7 29 12l15-1 1 10q22 4 17 19-61-9-105 19Z"/>
      <path fill="#253d34" d="M0 240V0h107L73 9l58 17 63-12-54 20-39-3-29 11 14 43 63 9 40 27-50-21-47-1 37 31 38 17-48-7-39-28 19 52 36 48Z"/>
      <path fill="#536046" d="M4 148 36 84l9-59-1 60-16 50 24-25-23 46Zm55-52 29 67-19-16Z"/>
      {[
        [-8, 36, 2], [67, 19, 1.65], [146, 12, 1.1], [114, 43, .9], [173, 37, .52],
        [56, 83, 1.3], [130, 91, .82], [166, 106, .6], [72, 131, .92],
        [378, 142, .55], [430, 127, .76], [471, 132, .68], [9, 212, 1.8], [80, 232, 1.5], [150, 241, .93],
      ].map(([x, y, s]) => (
        <use key={x} href="#sprig" transform={`translate(${x} ${y}) scale(${s})`}/>
      ))}
      <path fill="#f79d8b" d="M158 62q8 1 8 8-9-2-8-8m45 23q5-7 11-5-5 7-11 5m8-48q6-6 12-4-5 6-12 4m56 91q-6-2-5-8 7 3 5 8m-79 55q7-4 10-1-7 4-10 1m58 38 14-2-6 4Zm93-21 12 2-3 2Z"/>
    </>
  );
}

function Hachiko() {
  return (
    <g transform="translate(169 206)">
      <path fill="#20383a" d="M-62 5-31-4h69L62 6v35H-62Z"/>
      <path fill="#bd8360" d="M-52 4-30-3h68l17 7Z"/>
      <path fill="#4c6160" d="M-60 9H9v31h-69Z"/>
      <path fill="#e2b379" d="M-37 15H-9v15h-28Z"/>
      <path fill="#866046" d="M-32 19h18v2h-18Zm1 5h10v2h-10Z"/>
      <path fill="#152f34" stroke="#ffca7f" strokeWidth="2" strokeLinejoin="round" d="M-23-8q-10-17-1-36 11-18 12-30l-3-11 6-13 1-16 14 10 10-2 8-4 2 12 7 10 13 4-2 8q-6 9-20 8l4 7-3 1q8 20 2 31l1 24q12 3 9 8H18l-4-27L11-7q8 4 6 8H-17l-8-3Q-57 9-57-17q0-14 15-15 14 1 9 13-8-9-14 0-3 14 24 11Z"/>
      <path fill="#38605a" d="M-17-30q3-12 13-23t0-29l8-5 8 13 9-1-4 9 6 12-5 20-7-15-13 13q13 9 7 22l-13 8q-16-6-9-24Zm14-69 3-8 6 9Zm14-1 9 1 6 10-12-4-8 3Z"/>
      <path fill="#7e9579" d="M20-76l20-3-6 5Zm-11 28 7 6 4 23-4-5ZM-12-9Q2-20-8-34 5-29 1-17Z"/>
      <path fill="#f7c582" d="m20-92 6-1-2 3Zm-32 17 7 6 29-2-2 4-26 2Z"/>
      <circle cx="21" cy="-62" r="3.5" fill="#df9b5c"/>
    </g>
  );
}

function Crowd() {
  const people = [
    [222, 153, .61], [305, 154, .71], [319, 157, .76], [267, 154, .63], [430, 160, .93],
    [290, 170, 1], [250, 168, .95], [350, 176, 1.13], [41, 180, 1.2], [471, 182, 1.4],
    [256, 191, 1.22], [278, 198, 1.55], [217, 199, 1.6], [313, 207, 1.52], [382, 213, 1.94],
    [340, 224, 2.1], [230, 244, 2.35], [462, 240, 2.45],
  ];
  return (
    <g fill="#1b2c3c">
      <defs>
        <g id="walker">
          <circle cx="0" cy="-20" r="2.4"/>
          <path d="M-2-18h4l2 6 3 3-1 1-4-3v3l4 8H3L0-6-3 0h-3l4-9v-3l-3 5-1-2Z"/>
        </g>
        <g id="shopper">
          <path d="M-3-18q-1-6 3-6t3 6l-1 5 4 7H2l2 6H2L0-6-2 0h-2l2-6h-3l3-8-4 4-1-1Z"/>
          <path fill="#f6c388" d="M-8-11h4v5h-5Z"/>
        </g>
      </defs>
      {people.map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path fill="#252b3a" opacity=".52" d="M-2-1 7 0l-15 19-9 2Z"/>
          <use href={i % 3 === 1 ? '#shopper' : '#walker'} transform={i % 2 ? 'scale(-1 1)' : undefined} fill={x === 313 ? '#b7332c' : undefined}/>
        </g>
      ))}
    </g>
  );
}

export function Shibuya() {
  return (
    <>
      <Sky top="#856789" horizon="#ffab6a" bottom="#d85a49"/>
      <circle cx="283" cy="79" r="44" fill="#fff3b7"/>
      <path fill="#ffcd8d" d="M63 41l124-3 72 6Zm151 46 56-4 40 3Zm50-24 89-9 86 2Z"/>
      <use href="#town" transform="translate(703 68) scale(-1 .94)" fill="#9b6871"/>
      <use href="#town" y="90" fill="#584c67"/>
      <use href="#town" y="90" fill="url(#glass)" opacity=".53"/>
      <path fill="#294458" d="M0 0h61v34h22V14l80 31v48l41-34 24 4v26l21 5v65H0Zm318 154V83l29-8V35l66-32 37 11v37h41V21l83 4v38h57v99Z"/>
      <path fill="url(#glass)" d="M15 5h35v104H15Zm69 27 70 28v72H84Zm129 39 12 4v45h-12Zm116 17 12-4v43h-12Zm90-69 24 5v100h-24Zm45 40h72v63h-72Z" opacity=".8"/>
      {/* 109 and the large video screens either side of the crossing. */}
      <path fill="#ffe4ad" d="M121 43q38-16 73 0v98h-73Z"/>
      <path fill="#be6859" d="M121 43q19-8 31-6v101h-31Z"/>
      <path fill="#eea369" d="M152 37q12-2 24 0v101h-24Z"/>
      <path stroke="#442e45" fill="none" strokeWidth="5" d="M119 47q36-14 77 0m-76 11q36-12 75 0m-75 5q36-10 75 0"/>
      <path stroke="#f15142" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" d="m132 15 5-3v21m17-23q-7 0-7 11t7 10 7-10-7-11Zm16 21q14 0 12-15-1-7-8-6-7 2-6 8 1 7 13 3"/>
      <path fill="#eb6159" d="M46 57h67v66H46Zm156 17h14v50h-14Zm150-31 58-27v71l-58 12Z"/>
      <path fill="#f9bd6c" d="M352 84l58-54v56l-58 11Zm110-18h58v43h-58Z"/>
      <use href="#flower" transform="translate(380 60) scale(2.35) rotate(18)" fill="#ffe7b6"/>
      <path fill="#7dcbb8" d="M325 97h14v39h-14Zm26 8 55-10v18l-55 4Zm189-62h40v65h-40ZM9 30h25v103H9Z"/>
      <circle cx="491" cy="87" r="17" fill="#525375"/>
      <circle cx="491" cy="87" r="7" fill="#ff8b53"/>
      <path stroke="#ffedd0" strokeWidth="3" fill="none" d="M479 86q0-10 12-11m13 12q0 10-12 11M547 52h24m-24 6h24m-24 6h24"/>
      <path stroke="#fff1af" strokeWidth="6" strokeDasharray="4 5" d="M210 79v41m122-18v31m31-21 35-8m-343-39h46m-46 50h46"/>
      <path fill="#232c41" d="M0 123h219v11h29v5h71v-9h83v-9h100v14h220v36H0Z"/>
      <path fill="#ffa35e" d="M0 130h123v7H0Zm199 9h39v4h-39Zm124-4h71v7h-71Zm95-10h83v11h-83Z"/>
      <path fill="#475063" d="M0 147h800v93H0Z"/>
      <path fill="#ab6a62" d="M223 147h117l80 93H177Z"/>
      <path fill="#f6a264" d="m264 147-20 93h93l-32-93Z" opacity=".65"/>
      <defs>
        <path id="crosswalk" d="M74-31l29 5 11-4-27-5Zm-22 7 33 5 12-5-31-5Zm-22 8 35 5 12-5-33-5Zm-23 8 37 6 13-5-36-6ZM-39 8l50 12L-4 25-55 13Zm-27 9 55 12-18 7-56-13Zm-33 10 61 13-20 7-65-13Zm-40 11 70 13-24 9-73-14Zm-47 13 75 14-30 12-79-16Z"/>
      </defs>
      <g fill="#fff0cd">
        <use href="#crosswalk" transform="translate(277 181)"/>
        <use href="#crosswalk" transform="translate(277 181) scale(-1 1)"/>
        <path d="M1 153h121l17 5H0Zm0 12h155l22 7H0Zm409-11h198v5H392Zm-31 11h282v7H356Z"/>
      </g>
      <path stroke="#222d3e" strokeWidth="5" d="M84 145V66m0 13H28m410 68V82m0 8h-42"/>
      <rect x="27" y="70" width="50" height="18" rx="5" fill="#182a38"/>
      <circle cx="39" cy="79" r="5" fill="#92e2b9"/>
      <rect x="412" y="84" width="33" height="12" rx="3" fill="#182a38"/>
      <circle cx="438" cy="90" r="4" fill="#fd6142"/>
      <Crowd />
      <Hachiko />
    </>
  );
}

function ThunderGate() {
  return (
    <g>
      <path fill="#321f24" d="M0 0h274l-12 19-27 5-7 12H100v204H0Z"/>
      <path fill="#d64529" d="M0 0h264l-5 6H0Zm0 16h233v9H0ZM29 27h55v213H29Z"/>
      <path fill="#772429" d="M29 28h24v212H29ZM77 32h10v208H77Z"/>
      <path stroke="#f9bf6f" strokeWidth="6" strokeDasharray="6 9" d="M0 11h248"/>
      <path fill="#efa352" d="M9 30h95v4H9Zm19 149h58v6H28Z"/>
      <path fill="#882727" d="M12 34h90l-9 14H23Z"/>
      <path stroke="#e9a344" strokeWidth="4" strokeDasharray="5 6" d="M26 39h63m-54 155h48"/>
      <path fill="#1c2c31" d="M25 186h65v54H25Zm-9 30h84v24H16Z"/>
      <g transform="translate(180 119)">
        <path fill="#1e2326" d="M-27-93h54v15h-54Z"/>
        <path fill="#f6bb60" d="M-29-85h58v9h-58Z"/>
        <path fill="#bb2621" d="M-29-79Q-63-75-64-6T-31 70q29 9 62 0Q64 63 64-6T29-79Z"/>
        <path fill="#f54b27" d="M-18-79Q-48-70-47-6t32 79h40Q52 58 51-9T21-79Z"/>
        <path fill="#ff8950" d="M17-77Q47-52 41 21L34 60Q56 26 49-29 45-72 17-77Z"/>
        {Array.from({ length: 24 }, (_, i) => {
          const y = i * 6 - 73;
          const w = 63 - 20 * (y / 74) ** 4;
          return <path key={y} d={`M${-w} ${y}q${w} ${y / 9} ${w * 2} 0`} stroke="#752522" opacity=".58" fill="none"/>;
        })}
        {/* The two brush characters on the Kaminarimon lantern: 雷門. */}
        <g fill="#231f22" stroke="#ffd28b" strokeWidth="2.8" paintOrder="stroke" strokeLinejoin="round">
          <path d="M-24-58l48-2-2 6-44 1Zm-4 10 56-2 4 3-6 12-5 1v-10l-17 1-1 15h-7l-1-15-17 1-2 9-8 1Zm22-6h10v7H-6Zm-12 14 11 2v3l-12-1Zm0 6 11 2v3l-12-1ZM7-40l11-2v5l-11 1Zm0 7 12-3v5L7-29Z"/>
          <path fillRule="evenodd" d="M-23-25l47-1-1 24h-7v-2h-32v3h-6Zm8 5v4h11v-4Zm19 0v4h12v-4Zm-19 9v3h11v-3Zm19 0v3h12v-3Z"/>
          <path fillRule="evenodd" d="M-29 3l26 1v26l-17 1-1 26-7 3Zm9 6v5h10V9Zm0 10v6h10v-6ZM3 4l25-2 1 51-6 8-12-9h9V30H4Zm7 5v5h10V9Zm0 10v5h10v-5Z"/>
        </g>
        <path fill="#25232a" d="M-34 66q32 10 68 0v19q-34 11-68 0Z"/>
        <path fill="#e7a548" d="M-33 70q30 9 66 0v11q-34 10-66 0Z"/>
        <path stroke="#724328" strokeWidth="6" strokeDasharray="2 5" d="M-29 76q27 7 58 0" fill="none"/>
        <path fill="#9c5928" d="M-22 89q22 21 44 0l-22 4Z"/>
      </g>
    </g>
  );
}

export function Asakusa() {
  return (
    <>
      <Sky top="#173757" horizon="#b38b9a" bottom="#f5b976"/>
      <circle cx="354" cy="62" r="33" fill="#ffe6ad"/>
      <path fill="#fbd4ae" d="M314 78l70-4 47 5Zm65-32 83-4 41 3ZM186 61l75-3 41 3Z"/>
      <path stroke="#fff0d2" strokeWidth="2" d="M277 39h2m37-18h2m78 8h2m47 35h2m68-46h2m77 34h2"/>
      <use href="#town" transform="translate(0 105) scale(1 .77)" fill="#65607a"/>
      {/* Skytree, lit above the Sumida. */}
      <g transform="translate(301 6)">
        <path stroke="#f5ebc9" strokeWidth="2" d="M0 0v68"/>
        <path stroke="#accddd" strokeWidth="5" strokeDasharray="8 2" d="M0 15v43"/>
        <path fill="#2d465e" d="M-7 52H7l2 51 16 73h-50l16-73Z"/>
        <path stroke="#b9e4e4" strokeWidth="2" fill="none" d="M-5 51 1 163 6 51M-19 163 8 102-8 79 6 61m14 102L-8 102 7 79-7 61m-14 102L-7 95M21 163 7 95"/>
        <path fill="#edddbe" d="M-11 58h22l-3 11H-8Zm-7 29h36l-7 15h-22Z"/>
        <path stroke="#434476" strokeWidth="4" strokeDasharray="2 1" d="M-10 62h20m-25 31h30"/>
        <path stroke="#fffce6" strokeWidth="2" d="M-10 57h20m-26 32h32m-29 9h26"/>
        <circle r="2" fill="#ff836a"/>
      </g>
      <use href="#town" transform="translate(710 123) scale(-1 .67)" fill="#233c52"/>
      <use href="#town" transform="translate(710 123) scale(-1 .67)" fill="url(#glass)" opacity=".74"/>
      <path fill="#194361" d="M0 177H800V240H0Z"/>
      <path fill="#ea9268" d="M234 183h132l-72 4 37 2-52 3 40 7-83-2 54-8Zm111 10 69-5-21 8 55 1-95 6 15-4Z"/>
      <path fill="#a9cecf" d="m289 184 23-1-10 14 17 9-33 4 28 5-19 4 7 9-18-10 9-4-14-5 27-3-12-9Z"/>
      <path fill="url(#ripples)" d="M0 179H800V240H0Z" opacity=".67"/>
      <path d="M100 198q66-46 132-5 62-43 125-5 57-39 115-4 59-38 114-4 57-37 111-4" fill="none" stroke="#ee6545" strokeWidth="6"/>
      <path stroke="#932f39" strokeWidth="8" d="M97 175 705 155"/>
      <path stroke="#ffb06a" strokeWidth="2" d="M97 170 705 150"/>
      <path stroke="#ffe7ab" strokeDasharray="3 10" strokeWidth="4" d="M99 166 707 146"/>
      <path fill="#272e45" d="M218 193h27v7h-27Zm126-6h27v7h-27Zm114-5h27v7h-27Zm115-4h27v7h-27Z"/>
      <path fill="#131f34" d="M321 206h101l-13 10h-76Zm12-2v-8h49v-5h13v5h13v8Z"/>
      <path stroke="#ffc279" strokeDasharray="4 3" strokeWidth="4" d="M337 200h68"/>
      <ThunderGate />
    </>
  );
}
