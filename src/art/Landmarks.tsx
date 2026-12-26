// The full print is 800 × 240. Keep the focal point between x=120 and x=320 for the phone crop.
export function Sky({ top, horizon, bottom = horizon }: { top: string; horizon: string; bottom?: string }) {
  return (
    <>
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor={top}/>
          <stop offset=".6" stopColor={horizon}/>
          <stop offset="1" stopColor={bottom}/>
        </linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0H800V240H0Z"/>
    </>
  );
}

export function ClockFace({ hour }: { hour: number }) {
  return (
    <g stroke="#243b42">
      <circle r="20" fill="#fff5cf" strokeWidth="3"/>
      <circle r="15" fill="none" strokeWidth="4" strokeDasharray="1.6 6.25"/>
      <path strokeWidth="3" transform={`rotate(${hour % 1 * 360})`} d="M0 3V-14"/>
      <path strokeWidth="4" transform={`rotate(${hour * 30})`} d="M0 0v-10"/>
    </g>
  );
}

export function Swifts({ x, y, fill }: { x: number; y: number; fill: string }) {
  return <path fill={fill} d={`M${x} ${y}q8 1 10 5 2-6 13-8-9 4-12 12-4-6-11-9m34 10q6 0 8 2 1-4 9-5-5 3-8 8-4-4-9-5m53-15q6-2 9 1 0-4 9-8-6 6-8 11-4-4-10-4`}/>;
}

// Landmark origins are at the top centre.
export function Fuji() {
  return (
    <g>
      <path fill="#65949a" d="M-366 157Q-245 133-174 101L-119 74 -81 51 -46 23 -24 2 -17 3 -11 0 4 2 12 1 18 3 25 2 47 22 75 43Q167 111 359 149L384 182H-381Z"/>
      <path fill="#346572" d="M-330 154Q-180 119-89 66L-112 86 -57 46 -91 82 -33 33 -12 7 9 9 14 18 54 67 29 49 74 91 46 74 102 123 10 101 -71 128Z"/>
      <path fill="#80a7a7" d="M19 10L75 43Q167 111 359 149L157 124 112 99 136 119 70 78 91 99 48 66 65 86 16 34Z"/>
      <path fill="#fff7e7" d="M-119 74 -81 51 -46 23 -24 2 -17 3 -11 0 4 2 12 1 18 3 25 2 47 22 75 43 115 69 72 49 89 65 52 43 64 56 31 35 46 52 25 38 39 61 14 33 16 48 8 33 6 37 -6 21 -3 36 -11 32 -20 55 -18 34 -34 52 -27 37 -72 79 -41 44 -78 66 -59 48 -94 67 -84 55Z"/>
      <path fill="#b6ccca" d="M-88 59 -46 23 -24 2 -19 6 -26 16 -15 8 -35 37 -28 18 -50 37 -40 22ZM-8 6 -7 18 -12 29 0 16 6 25 3 5ZM-145 107L-86 70 -112 93ZM-46 65 -71 98 -61 89ZM18 22 41 40 20 17Z"/>
      <path fill="none" stroke="#e4e2cd" strokeWidth="1.6" d="M-159 103l66-40m-30 31 32-21m-12 37 54-48m11-8-22 28m105-26 32 27m-26-28 57 40m-1-18 38 21"/>
    </g>
  );
}

export function TokyoTower() {
  return (
    <g strokeLinejoin="round">
      <path stroke="#983723" strokeWidth="1.7" d="M0 0v57"/>
      <path stroke="#e7522d" strokeWidth="3.5" d="M0 9v42"/>
      <path stroke="#fff9e9" strokeWidth="3.5" strokeDasharray="6 8" d="M0 12v31"/>
      <path fill="#bc3f28" d="M-3 38h6l2 31H-5Z"/>
      <path fill="#fff8e7" d="M-3 45h6v9h-6Z"/>
      <g fill="none" stroke="#d84828">
        <path strokeWidth="4" d="M-4 64C-7 125-12 166-43 213M4 64C7 125 12 166 43 213"/>
        <path strokeWidth="1.3" d="M-2 65Q-3 156-32 211M2 65Q3 156 32 211M-6 78l14 9-16 10 17 9-18 11 20 12-24 12 29 13-35 14 44 14m-20-104-14 9 16 10-17 9 18 11-20 12 24 12-29 13 35 14-44 14"/>
        <path strokeWidth="2" d="M-5 81H5m-12 13H7m-15 12H8m-18 11h20m-23 24h26m-29 13h32m-36 14h40m-46 14h52"/>
        <path stroke="#a83620" strokeWidth="2" d="M-6 69Q-9 157-44 213M-37 211Q0 151 37 211"/>
      </g>
      <path fill="#f9ebce" d="M-6 86H6l2 17H-8ZM-11 128h22l4 17h-30Z"/>
      <path fill="none" stroke="#bfab89" strokeWidth="1.2" d="M-7 86l15 15H-8L6 86M-12 128l27 17h-30l27-17"/>
      <path fill="#d74827" d="M-8 61H8v9H-8ZM-15 119h30l-2 10h-26ZM-28 181h56l1 5h-58Z"/>
      <path fill="#843921" d="M-10 60h20v2h-20ZM-17 119h34v3h-34Zm2 9h30v2h-30Zm-15 55h60v2h-60Z"/>
      <path stroke="#fff2cb" strokeWidth="2.6" d="M-8 65H8m-22 60h28"/>
      <path stroke="#273f42" strokeWidth="2.6" strokeDasharray="2 1" d="M-8 65H6m-20 60h25"/>
      <path fill="#a43823" d="M-43 211l11-19 6 5-6 14Zm86 0-11-19-6 5 6 14Z"/>
    </g>
  );
}

export function Pagoda() {
  return (
    <g>
      <path stroke="#203f3e" strokeWidth="2" d="M0 0v55"/>
      <path stroke="#273f3b" strokeWidth="6" strokeDasharray="1.6 2" d="M0 11v27"/>
      <path fill="#193b38" d="M0 0l3 7-3 2-3-2ZM0 31l5 10h-10Z"/>
      {[4, 3, 2, 1, 0].map(i => (
        <g key={i} transform={`translate(0 ${40 + i * 32}) scale(${0.78 + i * .1} 1)`}>
          <path fill="#b74d30" d="M-36 18h72v35h-72Z"/>
          <path fill="#f1c391" d="M-29 30h58v14h-58Z"/>
          <path stroke="#602f24" strokeWidth="14" strokeDasharray="4 5.7" d="M-31 37h62"/>
          <path fill="#173633" d="M-10 29h20v18h-20Z"/>
          <path fill="#893c28" d="M-47 24h94l-8 8h-78ZM-44 41h88v4h-88Z"/>
          <path stroke="#e9a464" strokeWidth="1.8" d="M-44 27h88m-84 14h80"/>
          <path fill="#173734" d="M-5 0H5Q45 26 70 14l-4 6Q27 34-66 20l-4-6Q-45 26-5 0Z"/>
          <path fill="#365957" d="M-5 0H5Q42 24 70 14 38 26-62 17-33 21-5 0Z"/>
          <path fill="none" stroke="#abc0a8" strokeWidth=".85" d="M-6 0Q-46 24-69 14M6 0Q46 24 69 14M-58 20q57 8 114 0"/>
          <path fill="#142e2c" d="M-69 15l-2-6 5 7Zm138 0 2-6-5 7Z"/>
        </g>
      ))}
    </g>
  );
}

export function Torii() {
  return (
    <g>
      <path fill="#ae3e21" d="M-55 10h13l-3 108h-16Zm110 0H42l3 108h16Z"/>
      <path fill="#dc5430" d="M-55 10h8l-5 108h-9Zm100 0h6l4 108h-9Z"/>
      <path fill="#9c3723" d="M-69 30H69v8H-69ZM-74 5H74v11H-74Z"/>
      <path fill="#e25e34" d="M-69 30H69v5H-69Zm-6-27Q0 12 75 3v9Q0 18-75 12Z"/>
      <path fill="#1f3933" d="M-81 0Q0 10 81 0l-3 7Q0 16-78 7Zm73 15H8v18H-8Zm-54 87h18v16h-18Zm106 0h18v16H44Z"/>
      <path stroke="#e5b66e" strokeWidth="2" d="M0 18v11"/>
    </g>
  );
}

export function Deer() {
  return (
    <g fill="#563c29">
      <path d="M-35 39c8-2 15-2 19-8l7-13 4 3-2 18c-1 10-9 14-17 14l-14-2-6 7-3 23h-3l1-24c-5-7-3-16 4-18l-7-6q9-1 12 5Z"/>
      <path d="M-12 20l-4-9q7 1 10 5 7-6 11-5l-4 6 9 8-3 3-11-2Zm-3 28 1 29 4 4h-6l-5-31Zm-27 1-1 10 6 20h-3l-9-21 1-8Zm18 0 8 12 6 18h-3l-9-17-7-10Z"/>
      <path d="M-5 16q-13-5-14-16m9 14-1-10m8 12 4-15m-5 14 13-9" stroke="#563c29" strokeWidth="2" fill="none"/>
      <path stroke="#f8d8ac" strokeWidth="2" strokeDasharray="2 4" d="M-46 42l22 1m-18 3 12 1"/>
    </g>
  );
}
